"use server";

import { createHash } from "crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { prisma, hasDatabase } from "@/lib/db";
import { isLocale } from "@/lib/i18n/config";
import { sendInquiryMail } from "@/lib/mail";

export type InquiryState = { ok?: boolean; error?: "invalid" | "server" | "rate"; fields?: string[] };

const schema = z.object({
  type: z.enum(["CONTACT", "QUOTE"]),
  locale: z.string().refine(isLocale),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  product: z.string().trim().max(400).optional().or(z.literal("")),
  quantity: z.string().trim().max(40).optional().or(z.literal("")),
  subject: z.string().trim().max(160).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(5000),
  consent: z.literal("on"),
  sourceUrl: z.string().max(500).optional(),
});

// Basit bellek içi hız sınırı (tek sunucu). Ek olarak DB'de IP özeti başına 10 dk'da 5 kayıt sınırı.
const hits = new Map<string, number[]>();

export async function submitInquiry(_prev: InquiryState, form: FormData): Promise<InquiryState> {
  // Honeypot: botlar doldurur, insanlar görmez.
  if (String(form.get("website") ?? "").length > 0) return { ok: true };

  const raw = Object.fromEntries(["type", "locale", "name", "email", "phone", "company", "country", "quantity", "subject", "message", "consent", "sourceUrl"].map((k) => [k, form.get(k) ?? undefined]));
  const products = form.getAll("product").map(String).filter(Boolean).join(", ");
  const parsed = schema.safeParse({ ...raw, product: products });
  if (!parsed.success) {
    return { error: "invalid", fields: [...new Set(parsed.error.issues.map((i) => String(i.path[0])))] };
  }
  const d = parsed.data;

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  const ipHash = createHash("sha256").update(`gt:${ip}`).digest("hex").slice(0, 32);
  const now = Date.now();
  const recent = (hits.get(ipHash) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return { error: "rate" };
  hits.set(ipHash, [...recent, now]);

  const message = d.subject ? `[${d.subject}]\n${d.message}` : d.message;

  try {
    if (hasDatabase) {
      const count = await prisma.inquiry.count({ where: { ipHash, createdAt: { gte: new Date(now - 10 * 60_000) } } });
      if (count >= 5) return { error: "rate" };
      await prisma.inquiry.create({
        data: {
          type: d.type,
          name: d.name,
          email: d.email,
          phone: d.phone || null,
          company: d.company || null,
          country: d.country || null,
          product: d.product || null,
          quantity: d.quantity || null,
          message,
          locale: d.locale,
          sourceUrl: d.sourceUrl || null,
          ipHash,
        },
      });
    }
    await sendInquiryMail({ ...d, message }).catch((e) => console.error("[inquiry] e-posta gönderilemedi", e));
    if (!hasDatabase && !process.env.SMTP_HOST) {
      console.warn("[inquiry] DB ve SMTP yok — talep yalnızca loglandı", { type: d.type, email: d.email });
    }
    return { ok: true };
  } catch (err) {
    console.error("[inquiry] kaydedilemedi", err);
    return { error: "server" };
  }
}
