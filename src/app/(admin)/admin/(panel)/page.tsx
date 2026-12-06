import Link from "next/link";
import { ArrowUpRight, FileText, Inbox, Package, Users2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { Glass, PageHeader, StatusPill } from "@/components/admin/ui";

export const metadata = { title: "Genel bakış" };

const DAY = 86_400_000;
const daysAgo = (n: number) => new Date(Date.now() - n * DAY);

export default async function Dashboard() {
  const since = daysAgo(13);
  since.setHours(0, 0, 0, 0);
  const [total, open, quotes30, products, news, refs, recent, last14, prodTr, newsTr] = await Promise.all([
    prisma.inquiry.count({ where: { status: { not: "SPAM" } } }),
    prisma.inquiry.count({ where: { status: { in: ["NEW", "IN_PROGRESS"] } } }),
    prisma.inquiry.count({ where: { type: "QUOTE", createdAt: { gte: daysAgo(30) }, status: { not: "SPAM" } } }),
    prisma.product.count(),
    prisma.newsPost.count(),
    prisma.reference.count({ where: { published: true } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.inquiry.findMany({ where: { createdAt: { gte: since }, status: { not: "SPAM" } }, select: { createdAt: true, type: true } }),
    prisma.productTranslation.groupBy({ by: ["locale"], _count: true }),
    prisma.newsTranslation.groupBy({ by: ["locale"], _count: true }),
  ]);

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(since.getTime() + i * DAY);
    const key = d.toDateString();
    const items = last14.filter((x) => x.createdAt.toDateString() === key);
    return { d, quote: items.filter((x) => x.type === "QUOTE").length, contact: items.filter((x) => x.type === "CONTACT").length };
  });
  const max = Math.max(1, ...days.map((d) => d.quote + d.contact));

  const kpis = [
    { label: "Açık talep", value: open, icon: Inbox, href: "/admin/talepler?durum=acik", tone: "from-blue-500/30" },
    { label: "Teklif isteği (30 gün)", value: quotes30, icon: FileText, href: "/admin/talepler?tur=QUOTE", tone: "from-violet-500/30" },
    { label: "Ürün", value: products, icon: Package, href: "/admin/urunler", tone: "from-cyan-500/30" },
    { label: "Yayındaki referans", value: refs, icon: Users2, href: "/admin/referanslar", tone: "from-emerald-500/30" },
  ];

  return (
    <>
      <PageHeader title="Genel bakış" text={`Toplam ${total} talep · ${news} haber · ${products} ürün, 4 dilde yayında.`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <Link key={k.label} href={k.href} className="group">
            <Glass className="overflow-hidden p-5 transition group-hover:-translate-y-0.5 group-hover:border-white/20">
              <div className={`pointer-events-none absolute -end-10 -top-10 size-36 rounded-full bg-gradient-to-br ${k.tone} to-transparent blur-2xl`} />
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06]">
                  <k.icon className="size-5 text-white/80" />
                </span>
                <ArrowUpRight className="size-4 text-white/30 transition group-hover:text-white/80" />
              </div>
              <p className="mt-5 font-display text-4xl font-bold tabular-nums">{k.value}</p>
              <p className="mt-1 text-sm text-white/55">{k.label}</p>
            </Glass>
          </Link>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Glass className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Son 14 gün</h2>
            <div className="flex gap-4 text-xs text-white/55">
              <span className="flex items-center gap-1.5">
                <i className="size-2.5 rounded-sm bg-blue-400" /> Teklif
              </span>
              <span className="flex items-center gap-1.5">
                <i className="size-2.5 rounded-sm bg-white/35" /> İletişim
              </span>
            </div>
          </div>
          <div className="mt-6 flex h-48 items-end gap-1.5 sm:gap-2" role="img" aria-label="Son 14 günün günlük talep sayıları">
            {days.map((d) => (
              <div key={d.d.toISOString()} className="group flex h-full flex-1 flex-col justify-end">
                <div className="relative flex flex-col justify-end overflow-hidden rounded-t-md" style={{ height: `${((d.quote + d.contact) / max) * 100}%`, minHeight: 3 }}>
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-white opacity-0 transition group-hover:opacity-100">{d.quote + d.contact}</span>
                  <div className="bg-white/35" style={{ flexGrow: d.contact || 0 }} />
                  <div className="bg-gradient-to-t from-blue-600 to-blue-400" style={{ flexGrow: d.quote || 0 }} />
                  {d.quote + d.contact === 0 && <div className="h-[3px] bg-white/10" />}
                </div>
                <span className="mt-2 text-center text-[10px] text-white/40 tabular-nums">{d.d.getDate()}</span>
              </div>
            ))}
          </div>
        </Glass>

        <Glass className="p-6">
          <h2 className="font-semibold">Çeviri durumu</h2>
          <p className="mt-1 text-xs text-white/50">Her dilde yayındaki ürün ve haber sayısı</p>
          <ul className="mt-5 space-y-4">
            {LOCALES.map((l) => {
              const p = prodTr.find((x) => x.locale === l)?._count ?? 0;
              const n = newsTr.find((x) => x.locale === l)?._count ?? 0;
              const pct = Math.round(((p + n) / Math.max(1, products + news)) * 100);
              return (
                <li key={l}>
                  <div className="flex justify-between text-sm">
                    <span>
                      <b className="me-2 font-mono text-xs text-white/50">{l.toUpperCase()}</b>
                      {LOCALE_META[l].native}
                    </span>
                    <span className="tabular-nums text-white/60">{pct}%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-400" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Glass>
      </div>

      <Glass className="mt-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Son talepler</h2>
          <Link href="/admin/talepler" className="text-sm text-blue-300 hover:text-blue-200">
            Tümü →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-white/50">Henüz talep yok. Sitedeki iletişim ve teklif formlarından gelenler burada listelenir.</p>
        ) : (
          <ul className="mt-4 divide-y divide-white/[0.06]">
            {recent.map((r) => (
              <li key={r.id}>
                <Link href={`/admin/talepler/${r.id}`} className="-mx-3 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl px-3 py-3 hover:bg-white/[0.04]">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{r.name}</span>
                    <span className="block truncate text-xs text-white/50">
                      {r.company ? `${r.company} · ` : ""}
                      {r.email}
                    </span>
                  </span>
                  <span className="text-xs text-white/50">{r.type === "QUOTE" ? "Teklif" : "İletişim"}</span>
                  <StatusPill status={r.status} />
                  <time className="w-24 text-end text-xs text-white/40 tabular-nums">{r.createdAt.toLocaleDateString("tr-TR")}</time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Glass>
    </>
  );
}
