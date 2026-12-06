"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Factory, Landmark } from "lucide-react";
import type { ReferenceView } from "@/content/types";
import { Flag } from "@/components/ui/brand-icons";
import { cn } from "@/lib/cn";

const ICON: Record<string, typeof Building2> = { municipal: Landmark, public: Building2, company: Factory };

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={cn("min-h-11 rounded-full border px-4 text-sm font-semibold transition", active ? "border-brand bg-brand text-brand-ink" : "border-line-strong bg-surface text-ink-2 hover:text-ink")}
  >
    {children}
  </button>
);
}

export function ReferenceExplorer({ refs, kinds, countries }: { refs: ReferenceView[]; kinds: Record<string, string>; countries: Record<string, string> }) {
  const [kind, setKind] = useState("all");
  const [country, setCountry] = useState("all");
  const countryList = useMemo(() => Array.from(new Set(refs.map((r) => r.country))), [refs]);
  const shown = refs.filter((r) => (kind === "all" || r.kind === kind) && (country === "all" || r.country === country));


  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" className="flex flex-wrap gap-2">
          {["all", "municipal", "public", "company"].map((k) => (
            <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
              {kinds[k]} <span className="opacity-60">{k === "all" ? refs.length : refs.filter((r) => r.kind === k).length}</span>
            </Chip>
          ))}
        </div>
        <div role="group" className="flex flex-wrap gap-2">
          <Chip active={country === "all"} onClick={() => setCountry("all")}>
            {kinds.all}
          </Chip>
          {countryList.map((c) => (
            <Chip key={c} active={country === c} onClick={() => setCountry(c)}>
              <span className="inline-flex items-center gap-2">
                <Flag code={c} />
                {countries[c] ?? c}
              </span>
            </Chip>
          ))}
        </div>
      </div>
      <motion.ul layout className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((r) => {
            const Icon = ICON[r.kind] ?? Factory;
            return (
              <motion.li
                key={r.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-4 rounded-[22px] border border-line bg-surface p-4 transition hover:border-brand/40 hover:shadow-[var(--shadow-md)]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug text-ink">{r.name}</span>
                  <span className="mt-1 flex items-center gap-2 text-sm text-ink-3">
                    <Flag code={r.country} className="h-3 w-[18px]" />
                    {[r.city, countries[r.country] ?? r.country].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
