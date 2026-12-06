import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { Glass, PageHeader, StatusPill, inputCls } from "@/components/admin/ui";
import { cn } from "@/lib/cn";

export const metadata = { title: "Talepler" };

const FILTERS = [
  { id: "", label: "Tümü" },
  { id: "acik", label: "Açık" },
  { id: "NEW", label: "Yeni" },
  { id: "IN_PROGRESS", label: "İşlemde" },
  { id: "DONE", label: "Tamamlandı" },
  { id: "SPAM", label: "Spam" },
];

export default async function Inquiries({ searchParams }: { searchParams: Promise<{ durum?: string; tur?: string; q?: string; sayfa?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.sayfa) || 1);
  const where: Prisma.InquiryWhereInput = {};
  if (sp.durum === "acik") where.status = { in: ["NEW", "IN_PROGRESS"] };
  else if (sp.durum && ["NEW", "IN_PROGRESS", "DONE", "SPAM"].includes(sp.durum)) where.status = sp.durum as Prisma.InquiryWhereInput["status"];
  else where.status = { not: "SPAM" };
  if (sp.tur === "QUOTE" || sp.tur === "CONTACT") where.type = sp.tur;
  if (sp.q?.trim()) {
    const q = sp.q.trim();
    where.OR = [{ name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { company: { contains: q, mode: "insensitive" } }, { message: { contains: q, mode: "insensitive" } }];
  }
  const take = 25;
  const [rows, count] = await Promise.all([prisma.inquiry.findMany({ where, orderBy: { createdAt: "desc" }, take, skip: (page - 1) * take }), prisma.inquiry.count({ where })]);
  const pages = Math.max(1, Math.ceil(count / take));
  const qs = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { durum: sp.durum, tur: sp.tur, q: sp.q, ...patch };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    const s = p.toString();
    return s ? `?${s}` : "";
  };

  return (
    <>
      <PageHeader title="Talepler" text={`${count} kayıt — sitedeki iletişim ve teklif formlarından gelenler.`} />
      <Glass className="mb-4 flex flex-wrap items-center gap-3 p-3">
        <div className="flex flex-wrap gap-1">
          {FILTERS.map((f) => (
            <Link
              key={f.id}
              href={`/admin/talepler${qs({ durum: f.id || undefined, sayfa: undefined })}`}
              className={cn("rounded-lg px-3 py-2 text-sm", (sp.durum ?? "") === f.id ? "bg-white/12 font-semibold text-white" : "text-white/55 hover:text-white")}
            >
              {f.label}
            </Link>
          ))}
        </div>
        <div className="flex gap-1 text-sm">
          {[
            ["", "Her tür"],
            ["QUOTE", "Teklif"],
            ["CONTACT", "İletişim"],
          ].map(([id, label]) => (
            <Link key={id} href={`/admin/talepler${qs({ tur: id || undefined })}`} className={cn("rounded-lg px-3 py-2", (sp.tur ?? "") === id ? "bg-blue-500/20 text-blue-100" : "text-white/55 hover:text-white")}>
              {label}
            </Link>
          ))}
        </div>
        <form className="ms-auto w-full sm:w-64">
          {sp.durum && <input type="hidden" name="durum" value={sp.durum} />}
          {sp.tur && <input type="hidden" name="tur" value={sp.tur} />}
          <input name="q" defaultValue={sp.q} placeholder="Ad, e-posta, firma ara…" className={inputCls} aria-label="Talep ara" />
        </form>
      </Glass>

      <Glass className="overflow-hidden">
        {rows.length === 0 ? (
          <p className="p-10 text-center text-sm text-white/50">Bu filtreye uyan talep yok.</p>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="text-start text-xs uppercase tracking-wider text-white/45">
                <tr className="border-b border-white/10">
                  <th className="px-5 py-3 text-start font-semibold">Kişi</th>
                  <th className="px-3 py-3 text-start font-semibold">Tür</th>
                  <th className="px-3 py-3 text-start font-semibold">Ürün</th>
                  <th className="px-3 py-3 text-start font-semibold">Dil</th>
                  <th className="px-3 py-3 text-start font-semibold">Durum</th>
                  <th className="px-5 py-3 text-end font-semibold">Tarih</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.03]">
                    <td className="px-5 py-3">
                      <Link href={`/admin/talepler/${r.id}`} className="block font-medium hover:text-blue-200">
                        {r.name}
                        <span className="block text-xs font-normal text-white/45">{[r.company, r.email].filter(Boolean).join(" · ")}</span>
                      </Link>
                    </td>
                    <td className="px-3 py-3 text-white/70">{r.type === "QUOTE" ? "Teklif" : "İletişim"}</td>
                    <td className="max-w-48 truncate px-3 py-3 text-white/70">{r.product || "—"}</td>
                    <td className="px-3 py-3 font-mono text-xs text-white/55">{r.locale.toUpperCase()}</td>
                    <td className="px-3 py-3">
                      <StatusPill status={r.status} />
                    </td>
                    <td className="px-5 py-3 text-end text-xs tabular-nums text-white/50">{r.createdAt.toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Glass>

      {pages > 1 && (
        <nav className="mt-4 flex justify-center gap-1" aria-label="Sayfalama">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} href={`/admin/talepler${qs({ sayfa: n > 1 ? String(n) : undefined })}`} className={cn("grid size-10 place-items-center rounded-lg text-sm", n === page ? "bg-white/12 font-semibold" : "text-white/55 hover:bg-white/[0.06]")}>
              {n}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
