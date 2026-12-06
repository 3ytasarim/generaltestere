import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { BtnLink, Glass, PageHeader } from "@/components/admin/ui";

export const metadata = { title: "Haberler" };

export default async function NewsList() {
  const posts = await prisma.newsPost.findMany({ orderBy: { publishedAt: "desc" }, include: { translations: { select: { locale: true, title: true } } } });
  return (
    <>
      <PageHeader
        title="Haberler"
        text="Haber ve duyurular — NewsArticle şemasıyla 4 dilde yayınlanır."
        actions={
          <BtnLink href="/admin/haberler/yeni">
            <Plus className="size-4" /> Yeni haber
          </BtnLink>
        }
      />
      <Glass className="divide-y divide-white/[0.06]">
        {posts.length === 0 && <p className="p-10 text-center text-sm text-white/50">Henüz haber yok.</p>}
        {posts.map((p) => {
          const t = p.translations.find((x) => x.locale === "tr") ?? p.translations[0];
          return (
            <Link key={p.id} href={`/admin/haberler/${p.id}`} className="flex items-center gap-4 p-4 hover:bg-white/[0.03]">
              <span className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-white/10">
                <Image src={p.cover} alt="" fill sizes="96px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{t?.title ?? p.key}</span>
                <span className="block text-xs text-white/45">
                  {p.publishedAt.toLocaleDateString("tr-TR", { dateStyle: "long" })} · {p.translations.length}/4 dil
                </span>
              </span>
              {!p.published && <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs">Taslak</span>}
            </Link>
          );
        })}
      </Glass>
    </>
  );
}
