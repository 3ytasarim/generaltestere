"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { saveImage } from "@/lib/uploads";
import { LOCALES } from "@/lib/i18n/config";
import { SETTING_KEYS } from "@/lib/settings";

export type ActionState = { ok?: boolean; error?: string; message?: string };

const refreshSite = () => revalidatePath("/", "layout");
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const lines = (s: string) =>
  s
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);

/* ───────── Talepler ───────── */

export async function setInquiryStatus(form: FormData) {
  await requireAdmin();
  const id = str(form, "id");
  const status = z.enum(["NEW", "IN_PROGRESS", "DONE", "SPAM"]).parse(str(form, "status"));
  await prisma.inquiry.update({ where: { id }, data: { status } });
  revalidatePath("/admin", "layout");
}

export async function saveInquiryNote(form: FormData) {
  await requireAdmin();
  await prisma.inquiry.update({ where: { id: str(form, "id") }, data: { note: str(form, "note").slice(0, 4000) || null } });
  revalidatePath("/admin/talepler");
}

export async function deleteInquiry(form: FormData) {
  await requireAdmin();
  await prisma.inquiry.delete({ where: { id: str(form, "id") } });
  revalidatePath("/admin", "layout");
  redirect("/admin/talepler");
}

/* ───────── Görsel yükleme ───────── */

export async function uploadImage(_: ActionState, form: FormData): Promise<ActionState & { url?: string }> {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Dosya seçin." };
  try {
    const url = await saveImage(file, str(form, "name") || undefined);
    return { ok: true, url };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/* ───────── Ürünler ───────── */

const specSchema = z.array(
  z.object({
    title: z.enum(["main", "powerUnit"]),
    rows: z.array(z.object({ label: z.string().min(1), value: z.union([z.string(), z.record(z.string(), z.string())]) })),
  }),
);
const accSchema = z.array(
  z.object({ image: z.string(), code: z.string().optional(), name: z.record(z.string(), z.string()), detail: z.record(z.string(), z.string()) }),
);

export async function saveProduct(_: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(form, "id");
  let specs, accessories;
  try {
    specs = specSchema.parse(JSON.parse(str(form, "specs") || "[]"));
    accessories = accSchema.parse(JSON.parse(str(form, "accessories") || "[]"));
  } catch {
    return { error: "Teknik özellik / aksesuar JSON'u geçersiz." };
  }
  const base = {
    modelCode: str(form, "modelCode"),
    drive: z.enum(["electric", "hydraulic", "pneumatic"]).parse(str(form, "drive")),
    sortOrder: Number(str(form, "sortOrder")) || 0,
    lineStep: str(form, "lineStep") ? Number(str(form, "lineStep")) : null,
    published: form.get("published") === "on",
    cover: str(form, "cover"),
    gallery: lines(str(form, "gallery")),
    specs,
    accessories,
  };
  if (!base.modelCode || !base.cover) return { error: "Model kodu ve kapak görseli zorunlu." };

  const tr: Omit<Prisma.ProductTranslationUncheckedCreateInput, "productId">[] = [];
  for (const l of LOCALES) {
    const t = {
      locale: l,
      slug: str(form, `${l}.slug`),
      name: str(form, `${l}.name`),
      tagline: str(form, `${l}.tagline`),
      summary: str(form, `${l}.summary`),
      description: str(form, `${l}.description`),
      features: lines(str(form, `${l}.features`)),
      faq: lines(str(form, `${l}.faq`))
        .map((x) => x.split("||").map((s) => s.trim()))
        .filter((x) => x.length === 2 && x[0] && x[1])
        .map(([q, a]) => ({ q, a })),
      imageAlt: str(form, `${l}.imageAlt`),
      seoTitle: str(form, `${l}.seoTitle`),
      seoDescription: str(form, `${l}.seoDescription`),
    };
    if (!t.name || !t.slug) return { error: `${l.toUpperCase()}: ad ve slug zorunlu.` };
    if (!slugRe.test(t.slug)) return { error: `${l.toUpperCase()}: slug yalnızca küçük harf, rakam ve tire içerebilir.` };
    tr.push(t);
  }

  let newId = id;
  try {
    await prisma.$transaction(async (tx) => {
      const p = id
        ? await tx.product.update({ where: { id }, data: base })
        : await tx.product.create({ data: { ...base, key: `${tr[0].slug}-${Date.now().toString(36)}` } });
      newId = p.id;
      for (const t of tr) {
        await tx.productTranslation.upsert({
          where: { productId_locale: { productId: p.id, locale: t.locale } },
          create: { productId: p.id, ...t },
          update: t,
        });
      }
    });
  } catch (e) {
    const msg = (e as Error).message;
    return { error: msg.includes("Unique") ? "Bu slug başka bir üründe kullanılıyor." : "Kaydedilemedi." };
  }
  refreshSite();
  if (!id) redirect(`/admin/urunler/${newId}`);
  return { ok: true, message: "Ürün kaydedildi, site güncellendi." };
}

/* ───────── Haberler ───────── */

export async function saveNews(_: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = str(form, "id");
  const base = {
    cover: str(form, "cover"),
    published: form.get("published") === "on",
    publishedAt: new Date(str(form, "publishedAt") || Date.now()),
  };
  if (!base.cover) return { error: "Kapak görseli zorunlu." };
  const tr: Omit<Prisma.NewsTranslationUncheckedCreateInput, "postId">[] = [];
  for (const l of LOCALES) {
    const t = {
      locale: l,
      slug: str(form, `${l}.slug`),
      title: str(form, `${l}.title`),
      excerpt: str(form, `${l}.excerpt`),
      body: str(form, `${l}.body`),
      seoTitle: str(form, `${l}.seoTitle`) || str(form, `${l}.title`),
      seoDescription: str(form, `${l}.seoDescription`) || str(form, `${l}.excerpt`),
    };
    if (!t.title || !t.slug) return { error: `${l.toUpperCase()}: başlık ve slug zorunlu.` };
    if (!slugRe.test(t.slug)) return { error: `${l.toUpperCase()}: slug geçersiz.` };
    tr.push(t);
  }
  let newId = id;
  try {
    await prisma.$transaction(async (tx) => {
      const n = id ? await tx.newsPost.update({ where: { id }, data: base }) : await tx.newsPost.create({ data: { ...base, key: `${tr[0].slug}-${Date.now().toString(36)}` } });
      newId = n.id;
      for (const t of tr) {
        await tx.newsTranslation.upsert({ where: { postId_locale: { postId: n.id, locale: t.locale } }, create: { postId: n.id, ...t }, update: t });
      }
    });
  } catch (e) {
    return { error: (e as Error).message.includes("Unique") ? "Bu slug başka bir haberde kullanılıyor." : "Kaydedilemedi." };
  }
  refreshSite();
  if (!id) redirect(`/admin/haberler/${newId}`);
  return { ok: true, message: "Haber kaydedildi." };
}

export async function deleteNews(form: FormData) {
  await requireAdmin();
  await prisma.newsPost.delete({ where: { id: str(form, "id") } });
  refreshSite();
  redirect("/admin/haberler");
}

/* ───────── Referanslar ───────── */

export async function saveReference(form: FormData) {
  await requireAdmin();
  const data = z
    .object({
      name: z.string().trim().min(2).max(160),
      city: z.string().trim().max(80),
      country: z.string().trim().length(2),
      kind: z.enum(["municipal", "public", "company"]),
      sortOrder: z.coerce.number().int(),
    })
    .parse({ name: str(form, "name"), city: str(form, "city"), country: str(form, "country").toUpperCase(), kind: str(form, "kind"), sortOrder: str(form, "sortOrder") || "0" });
  const id = str(form, "id");
  const row = { ...data, city: data.city || null, published: form.get("published") === "on" || !id };
  if (id) await prisma.reference.update({ where: { id }, data: row });
  else await prisma.reference.create({ data: row });
  refreshSite();
  revalidatePath("/admin/referanslar");
}

export async function deleteReference(form: FormData) {
  await requireAdmin();
  await prisma.reference.delete({ where: { id: str(form, "id") } });
  refreshSite();
  revalidatePath("/admin/referanslar");
}

/* ───────── Ayarlar ───────── */

export async function saveSettings(_: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const email = str(form, "email");
  if (email && !z.string().email().safeParse(email).success) return { error: "E-posta geçersiz." };
  const phoneLabels = { phoneOffice: "Ana telefon", phoneFactory: "Fabrika telefonu", phoneProduction: "Üretim telefonu", whatsapp: "WhatsApp numarası" } as const;
  for (const [k, label] of Object.entries(phoneLabels)) {
    const v = str(form, k);
    if (v && (!/^\+?[\d\s()-]+$/.test(v) || v.replace(/\D/g, "").length < 10 || v.replace(/\D/g, "").length > 15)) {
      return { error: `${label} geçersiz: yalnızca rakam, boşluk ve başta + kullanın (ör. +90 262 502 18 94).` };
    }
  }
  const gtm = str(form, "gtmId");
  if (gtm && !/^GTM-[A-Z0-9]{4,10}$/.test(gtm)) return { error: "GTM kimliği GTM-XXXXXXX biçiminde olmalı." };
  await prisma.$transaction(
    SETTING_KEYS.map((k) => prisma.siteSetting.upsert({ where: { key: k }, create: { key: k, value: str(form, k).slice(0, 300) }, update: { value: str(form, k).slice(0, 300) } })),
  );
  refreshSite();
  return { ok: true, message: "Ayarlar kaydedildi." };
}
