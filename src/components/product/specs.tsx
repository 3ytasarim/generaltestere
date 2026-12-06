import Image from "next/image";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Accessory, SpecGroup } from "@/content/types";
import { SpecValue } from "@/components/ui/spec-value";
import { Reveal } from "@/components/ui/motion";

export function SpecTables({ groups, locale, dict }: { groups: SpecGroup[]; locale: Locale; dict: Dictionary }) {
  return (
    <div className="space-y-14">
      {groups.map((g) => (
        <Reveal key={g.title}>
          <table className="w-full">
            <caption className="font-display pb-4 text-start text-xl font-bold text-ink">{dict.specs[g.title]}</caption>
            <tbody>
              {g.rows.map((r) => (
                <tr key={r.label} className="group border-t border-line last:border-b">
                  <th scope="row" className="w-1/2 py-4 pe-4 text-start font-medium text-ink-2 transition-[padding] duration-500 ease-[var(--ease-out-expo)] group-hover:ps-3 sm:py-5">
                    {dict.specs[r.label] ?? r.label}
                  </th>
                  <td className="font-display py-4 text-end text-lg font-bold text-ink transition-colors group-hover:text-brand sm:py-5 sm:text-xl">
                    <SpecValue value={typeof r.value === "string" ? r.value : r.value[locale]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      ))}
    </div>
  );
}

export function Accessories({ items, locale }: { items: Accessory[]; locale: Locale }) {
  return (
    <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a, i) => (
        <Reveal as="li" key={a.image + i} delay={(i % 3) * 0.1} className="group">
          <span className="studio relative isolate block aspect-[4/3] overflow-hidden rounded-[26px]">
            <Image src={a.image} alt={a.name[locale]} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="render object-contain p-[12%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-3 group-hover:scale-110" />
          </span>
          <span className="mt-4 block text-lg font-bold text-ink">
            {a.name[locale]} {a.code && <span className="text-accent">{a.code}</span>}
          </span>
          <span className="mt-1 block text-ink-2">{a.detail[locale]}</span>
        </Reveal>
      ))}
    </ul>
  );
}
