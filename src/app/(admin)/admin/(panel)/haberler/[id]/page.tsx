import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { Field, Glass, PageHeader, inputCls } from "@/components/admin/ui";
import { ActionForm, ConfirmButton, ImageField, SubmitButton } from "@/components/admin/client";
import { LocalePanels } from "@/components/admin/locale-panels";
import { deleteNews, saveNews, uploadImage } from "../../actions";

export const metadata = { title: "Haber düzenle" };

export default async function NewsEdit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "yeni";
  const n = isNew ? null : await prisma.newsPost.findUnique({ where: { id }, include: { translations: true } });
  if (!isNew && !n) notFound();
  const trOf = (l: string) => n?.translations.find((t) => t.locale === l);

  const panels = LOCALES.map((l) => {
    const t = trOf(l);
    return {
      id: l,
      label: `${l.toUpperCase()} · ${LOCALE_META[l].native}`,
      warn: !t,
      dir: LOCALE_META[l].dir,
      fields: [
        { name: "title", label: "Başlık", value: t?.title, required: true },
        { name: "slug", label: "URL (slug)", value: t?.slug, required: true, ltr: true },
        { name: "excerpt", label: "Özet", value: t?.excerpt, rows: 3 },
        { name: "body", label: "Metin (paragrafları boş satırla ayırın)", value: t?.body, rows: 12 },
        { name: "seoTitle", label: "SEO başlığı", value: t?.seoTitle, hint: "Boş bırakılırsa başlık kullanılır", counter: 60 },
        { name: "seoDescription", label: "Meta açıklama", value: t?.seoDescription, rows: 2, hint: "Boş bırakılırsa özet kullanılır", counter: 160 },
      ],
    };
  });

  return (
    <>
      <Link href="/admin/haberler" className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/55 hover:text-white">
        <ArrowLeft className="size-4" /> Haberler
      </Link>
      <PageHeader title={trOf("tr")?.title ?? (isNew ? "Yeni haber" : "Haber")} />
      <ActionForm action={saveNews} className="space-y-4">
        <input type="hidden" name="id" value={n?.id ?? ""} />
        <Glass className="grid gap-6 p-6 lg:grid-cols-[1.4fr_1fr]">
          <ImageField name="cover" label="Kapak görseli (1200×630 önerilir)" defaultValue={n?.cover} upload={uploadImage} nameHint={trOf("en")?.slug} />
          <div className="space-y-4">
            <Field label="Yayın tarihi">
              <input type="date" name="publishedAt" defaultValue={(n?.publishedAt ?? new Date()).toISOString().slice(0, 10)} className={inputCls} />
            </Field>
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm">
              <input type="checkbox" name="published" defaultChecked={n?.published ?? true} className="size-4 accent-blue-500" /> Sitede yayında
            </label>
          </div>
        </Glass>
        <Glass className="p-6">
          <LocalePanels panels={panels} />
        </Glass>
        <div className="sticky bottom-4 z-10 flex justify-end">
          <div className="rounded-2xl border border-white/10 bg-[#0a0e16]/80 p-2 backdrop-blur-xl">
            <SubmitButton>Kaydet</SubmitButton>
          </div>
        </div>
      </ActionForm>
      {n && (
        <form action={deleteNews} className="mt-8">
          <input type="hidden" name="id" value={n.id} />
          <ConfirmButton message="Bu haber 4 dildeki tüm çevirileriyle kalıcı olarak silinecek. Emin misiniz?">
            <Trash2 className="size-4" /> Haberi sil
          </ConfirmButton>
        </form>
      )}
    </>
  );
}
