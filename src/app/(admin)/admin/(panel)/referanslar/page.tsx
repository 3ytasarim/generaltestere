import { Plus, Trash2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { Glass, PageHeader, inputCls } from "@/components/admin/ui";
import { ConfirmButton, SubmitButton } from "@/components/admin/client";
import { deleteReference, saveReference } from "../actions";
import { cn } from "@/lib/cn";

export const metadata = { title: "Referanslar" };

const KINDS = [
  ["municipal", "Belediye"],
  ["public", "Kamu"],
  ["company", "Firma"],
] as const;

function RefFields({ r }: { r?: { name: string; city: string | null; country: string; kind: string; sortOrder: number } }) {
  return (
    <>
      <input name="name" defaultValue={r?.name} required placeholder="Kurum / firma adı" aria-label="Ad" className={cn(inputCls, "sm:col-span-2")} />
      <input name="city" defaultValue={r?.city ?? ""} placeholder="Şehir" aria-label="Şehir" className={inputCls} />
      <input name="country" defaultValue={r?.country ?? "TR"} maxLength={2} aria-label="Ülke kodu" className={cn(inputCls, "uppercase")} />
      <select name="kind" defaultValue={r?.kind ?? "company"} aria-label="Tür" className={inputCls}>
        {KINDS.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <input name="sortOrder" type="number" defaultValue={r?.sortOrder ?? 0} aria-label="Sıra" className={inputCls} />
    </>
  );
}

export default async function References() {
  const refs = await prisma.reference.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
  return (
    <>
      <PageHeader title="Referanslar" text={`${refs.length} kayıt — sitedeki referans listesi ve ana sayfa kayan bandı.`} />
      <Glass className="mb-4 p-5">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Plus className="size-4" /> Yeni referans
        </h2>
        <form action={saveReference} className="grid gap-2 sm:grid-cols-[2fr_1fr_5rem_8rem_5rem_auto]">
          <RefFields />
          <SubmitButton>Ekle</SubmitButton>
        </form>
      </Glass>
      <Glass className="divide-y divide-white/[0.06]">
        {refs.map((r) => (
          // Anahtar değerleri içerir: kayıttan sonra satır yeni değerlerle kurulur (React, select'i eski seçime sıfırlıyor)
          <div key={[r.id, r.name, r.city, r.country, r.kind, r.sortOrder, r.published].join("|")} className="flex flex-wrap items-center gap-2 p-3">
            <form action={saveReference} className="grid flex-1 gap-2 sm:grid-cols-[2fr_1fr_5rem_8rem_5rem_auto_auto] sm:items-center">
              <input type="hidden" name="id" value={r.id} />
              <RefFields r={r} />
              <label className="flex min-h-11 items-center gap-2 px-1 text-xs text-white/60">
                <input type="checkbox" name="published" defaultChecked={r.published} className="size-4 accent-blue-500" /> Yayında
              </label>
              <SubmitButton variant="ghost">Kaydet</SubmitButton>
            </form>
            <form action={deleteReference}>
              <input type="hidden" name="id" value={r.id} />
              <ConfirmButton className="px-3" message={`"${r.name}" silinsin mi?`}>
                <Trash2 className="size-4" />
                <span className="sr-only">Sil</span>
              </ConfirmButton>
            </form>
          </div>
        ))}
      </Glass>
    </>
  );
}
