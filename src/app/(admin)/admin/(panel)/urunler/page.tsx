import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { LOCALES } from "@/lib/i18n/config";
import { BtnLink, Glass, PageHeader } from "@/components/admin/ui";

export const metadata = { title: "Ürünler" };

const DRIVE: Record<string, string> = { electric: "Elektrikli", hydraulic: "Hidrolik", pneumatic: "Pnömatik" };

export default async function Products() {
  const products = await prisma.product.findMany({ orderBy: { sortOrder: "asc" }, include: { translations: { select: { locale: true, name: true } } } });
  return (
    <>
      <PageHeader
        title="Ürünler"
        text="Ürün bilgileri, teknik özellikler, görseller ve 4 dilli içerik."
        actions={
          <BtnLink href="/admin/urunler/yeni">
            <Plus className="size-4" /> Yeni ürün
          </BtnLink>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((p) => {
          const tr = p.translations.find((t) => t.locale === "tr") ?? p.translations[0];
          const missing = LOCALES.filter((l) => !p.translations.some((t) => t.locale === l));
          return (
            <Link key={p.id} href={`/admin/urunler/${p.id}`} className="group">
              <Glass className="overflow-hidden transition group-hover:-translate-y-0.5 group-hover:border-white/20">
                <div className="relative m-2 aspect-[16/10] overflow-hidden rounded-[18px] bg-white">
                  <Image src={p.cover} alt="" fill sizes="(min-width:1280px) 360px, 50vw" className="object-contain p-4 transition duration-500 group-hover:scale-105" />
                  {!p.published && <span className="absolute start-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">Taslak</span>}
                </div>
                <div className="p-4 pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">{p.modelCode}</p>
                  <h2 className="mt-1 font-semibold">{tr?.name ?? p.key}</h2>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/50">
                    <span className="rounded-full border border-white/10 px-2 py-0.5">{DRIVE[p.drive] ?? p.drive}</span>
                    <span className="rounded-full border border-white/10 px-2 py-0.5">Sıra {p.sortOrder}</span>
                    {missing.length > 0 ? (
                      <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-amber-200">Eksik: {missing.join(", ").toUpperCase()}</span>
                    ) : (
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-200">4 dil tam</span>
                    )}
                  </div>
                </div>
              </Glass>
            </Link>
          );
        })}
      </div>
    </>
  );
}
