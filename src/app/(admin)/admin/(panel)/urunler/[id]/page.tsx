import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db";
import { LOCALES, LOCALE_META, href } from "@/lib/i18n/config";
import { Field, Glass, PageHeader, inputCls } from "@/components/admin/ui";
import { ActionForm, GalleryField, ImageField, SubmitButton } from "@/components/admin/client";
import { LocalePanels } from "@/components/admin/locale-panels";
import { saveProduct, uploadImage } from "../../actions";

export const metadata = { title: "Ürün düzenle" };

export default async function ProductEdit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "yeni";
  const p = isNew ? null : await prisma.product.findUnique({ where: { id }, include: { translations: true } });
  if (!isNew && !p) notFound();
  const trOf = (l: string) => p?.translations.find((t) => t.locale === l);
  const title = trOf("tr")?.name ?? trOf("en")?.name ?? "Yeni ürün";

  const panels = LOCALES.map((l) => {
    const t = trOf(l);
    return {
      id: l,
      label: `${l.toUpperCase()} · ${LOCALE_META[l].native}`,
      warn: !t,
      dir: LOCALE_META[l].dir,
      fields: [
        { name: "name", label: "Ürün adı", value: t?.name, required: true },
        { name: "slug", label: "URL (slug)", value: t?.slug, hint: "küçük harf, rakam ve tire — değiştirirseniz eski adrese yönlendirme eklenmez", required: true, ltr: true },
        { name: "tagline", label: "Kısa slogan", value: t?.tagline },
        { name: "summary", label: "Özet (kartlarda ve meta açıklamada)", value: t?.summary, rows: 3 },
        { name: "description", label: "Açıklama (paragrafları boş satırla ayırın)", value: t?.description, rows: 8 },
        { name: "features", label: "Öne çıkan özellikler (satır başına bir)", value: ((t?.features as string[]) ?? []).join("\n"), rows: 5 },
        { name: "faq", label: "SSS (satır başına: Soru || Cevap)", value: ((t?.faq as { q: string; a: string }[]) ?? []).map((f) => `${f.q} || ${f.a}`).join("\n"), rows: 5 },
        { name: "imageAlt", label: "Görsel alt metni (Image SEO)", value: t?.imageAlt },
        { name: "seoTitle", label: "SEO başlığı", value: t?.seoTitle, hint: "≈ 50–60 karakter", counter: 60 },
        { name: "seoDescription", label: "Meta açıklama", value: t?.seoDescription, rows: 2, hint: "≈ 140–160 karakter", counter: 160 },
      ],
    };
  });

  return (
    <>
      <Link href="/admin/urunler" className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/55 hover:text-white">
        <ArrowLeft className="size-4" /> Ürünler
      </Link>
      <PageHeader
        title={title}
        text={p ? `${p.modelCode} · son güncelleme ${p.updatedAt.toLocaleString("tr-TR", { dateStyle: "medium", timeStyle: "short" })}` : "Tüm diller doldurulmadan kaydedilmez."}
        actions={
          p && trOf("en") ? (
            <a href={href("en", "products", trOf("en")!.slug)} target="_blank" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-sm text-white/80 hover:bg-white/10">
              <ExternalLink className="size-4" /> Sitede gör
            </a>
          ) : null
        }
      />
      <ActionForm action={saveProduct} className="space-y-4">
        <input type="hidden" name="id" value={p?.id ?? ""} />
        <Glass className="p-6">
          <h2 className="mb-5 font-semibold">Genel</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Model kodu">
              <input name="modelCode" defaultValue={p?.modelCode} required className={inputCls} />
            </Field>
            <Field label="Tahrik">
              <select name="drive" defaultValue={p?.drive ?? "electric"} className={inputCls}>
                <option value="electric">Elektrikli</option>
                <option value="hydraulic">Hidrolik</option>
                <option value="pneumatic">Pnömatik</option>
              </select>
            </Field>
            <Field label="Sıra">
              <input name="sortOrder" type="number" defaultValue={p?.sortOrder ?? 99} className={inputCls} />
            </Field>
            <Field label="Kesim hattı adımı" hint="Ana sayfa süreç bölümü (1–6)">
              <input name="lineStep" type="number" min={1} max={12} defaultValue={p?.lineStep ?? ""} className={inputCls} />
            </Field>
          </div>
          <label className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm">
            <input type="checkbox" name="published" defaultChecked={p?.published ?? true} className="size-4 accent-blue-500" /> Sitede yayında
          </label>
        </Glass>

        <Glass className="space-y-6 p-6">
          <h2 className="font-semibold">Görseller</h2>
          <ImageField name="cover" label="Kapak (beyaz arka planlı ürün görseli)" defaultValue={p?.cover} upload={uploadImage} nameHint={trOf("en")?.slug} />
          <GalleryField name="gallery" defaultValue={(p?.gallery as string[]) ?? []} upload={uploadImage} nameHint={trOf("en")?.slug} />
        </Glass>

        <Glass className="p-6">
          <h2 className="mb-5 font-semibold">Dil içerikleri</h2>
          <LocalePanels panels={panels} />
        </Glass>

        <Glass className="p-6">
          <h2 className="font-semibold">Teknik özellikler ve aksesuarlar</h2>
          <p className="mt-1 text-xs text-white/50">
            JSON biçiminde. <code>label</code> sözlük anahtarıdır (ör. <code>weight</code>, <code>motorPower</code>); <code>value</code> düz metin ya da {"{ en, tr, ru, ar }"} nesnesi olabilir.
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Field label="Teknik özellikler">
              <textarea name="specs" rows={16} spellCheck={false} defaultValue={JSON.stringify(p?.specs ?? [{ title: "main", rows: [] }], null, 2)} className={`${inputCls} font-mono text-xs`} dir="ltr" />
            </Field>
            <Field label="Aksesuarlar">
              <textarea name="accessories" rows={16} spellCheck={false} defaultValue={JSON.stringify(p?.accessories ?? [], null, 2)} className={`${inputCls} font-mono text-xs`} dir="ltr" />
            </Field>
          </div>
        </Glass>

        <div className="sticky bottom-4 z-10 flex justify-end">
          <div className="rounded-2xl border border-white/10 bg-[#0a0e16]/80 p-2 backdrop-blur-xl">
            <SubmitButton>Kaydet ve yayınla</SubmitButton>
          </div>
        </div>
      </ActionForm>
    </>
  );
}
