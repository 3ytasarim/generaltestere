import { Plus } from "lucide-react";

/** Erişilebilir, JS gerektirmeyen SSS akordeonu (içerik HTML'de → arama/AI motorları okur). */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-surface">
      {items.map((f, i) => (
        <details key={f.q} className="group" open={i === 0}>
          <summary className="flex min-h-16 items-center justify-between gap-6 px-6 py-5 text-start text-lg font-semibold text-ink transition hover:bg-surface-2 sm:px-8">
            <h3 className="text-pretty">{f.q}</h3>
            <span className="acc-icon grid size-9 shrink-0 place-items-center rounded-full border border-line text-ink-2 transition-transform duration-300">
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="px-6 pb-6 text-[16px] leading-relaxed text-ink-2 sm:px-8">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
