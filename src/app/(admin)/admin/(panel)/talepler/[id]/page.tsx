import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { Glass, PageHeader, StatusPill, STATUS_LABEL, inputCls } from "@/components/admin/ui";
import { ConfirmButton, SubmitButton } from "@/components/admin/client";
import { deleteInquiry, saveInquiryNote, setInquiryStatus } from "../../actions";
import { cn } from "@/lib/cn";

export const metadata = { title: "Talep" };

export default async function InquiryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await prisma.inquiry.findUnique({ where: { id } });
  if (!r) notFound();
  const digits = r.phone?.replace(/[^\d]/g, "");
  const rows: [string, string | null][] = [
    ["E-posta", r.email],
    ["Telefon", r.phone],
    ["Firma", r.company],
    ["Ülke", r.country],
    ["Ürün", r.product],
    ["Adet", r.quantity],
    ["Dil", r.locale.toUpperCase()],
    ["Kaynak sayfa", r.sourceUrl],
  ];

  return (
    <>
      <Link href="/admin/talepler" className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/55 hover:text-white">
        <ArrowLeft className="size-4" /> Talepler
      </Link>
      <PageHeader
        title={r.name}
        text={`${r.type === "QUOTE" ? "Teklif isteği" : "İletişim mesajı"} · ${r.createdAt.toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short" })}`}
        actions={<StatusPill status={r.status} />}
      />
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          <Glass className="p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">Mesaj</h2>
            <p className="mt-3 whitespace-pre-wrap leading-relaxed text-white/90">{r.message}</p>
          </Glass>
          <Glass className="p-6">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {rows.map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-xs text-white/45">{k}</dt>
                  <dd className="mt-0.5 break-words text-sm">{v || "—"}</dd>
                </div>
              ))}
            </dl>
          </Glass>
        </div>

        <div className="space-y-4">
          <Glass className="p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">Hızlı yanıt</h2>
            <div className="mt-3 grid gap-2">
              <a href={`mailto:${r.email}?subject=${encodeURIComponent("General Testere — " + (r.product || "talebiniz"))}`} className="flex min-h-11 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-sm hover:bg-white/10">
                <Mail className="size-4 text-blue-300" /> E-posta gönder
              </a>
              {digits && (
                <>
                  <a href={`tel:+${digits}`} className="flex min-h-11 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-sm hover:bg-white/10">
                    <Phone className="size-4 text-blue-300" /> Ara
                  </a>
                  <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-sm hover:bg-white/10">
                    <MessageCircle className="size-4 text-emerald-300" /> WhatsApp
                  </a>
                </>
              )}
            </div>
          </Glass>

          <Glass className="p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">Durum</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(["NEW", "IN_PROGRESS", "DONE", "SPAM"] as const).map((s) => (
                <form key={s} action={setInquiryStatus}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="status" value={s} />
                  <button
                    disabled={r.status === s}
                    className={cn("min-h-10 w-full rounded-xl border text-sm transition", r.status === s ? "border-blue-400/40 bg-blue-500/20 font-semibold" : "border-white/10 bg-white/[0.04] text-white/70 hover:bg-white/10")}
                  >
                    {STATUS_LABEL[s]}
                  </button>
                </form>
              ))}
            </div>
          </Glass>

          <Glass className="p-5">
            <form action={saveInquiryNote}>
              <input type="hidden" name="id" value={r.id} />
              <label htmlFor="note" className="text-xs font-semibold uppercase tracking-wider text-white/50">
                İç not
              </label>
              <textarea id="note" name="note" rows={4} defaultValue={r.note ?? ""} className={cn(inputCls, "mt-3 resize-y")} placeholder="Yalnızca panelde görünür" />
              <SubmitButton variant="ghost" className="mt-3 w-full">
                Notu kaydet
              </SubmitButton>
            </form>
          </Glass>

          <form action={deleteInquiry}>
            <input type="hidden" name="id" value={r.id} />
            <ConfirmButton className="w-full">
              <Trash2 className="size-4" /> Talebi sil
            </ConfirmButton>
          </form>
        </div>
      </div>
    </>
  );
}
