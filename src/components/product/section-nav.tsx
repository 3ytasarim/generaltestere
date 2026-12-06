"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/** Yapışkan bölüm menüsü + mobilde altta sabit teklif butonu. */
export function SectionNav({ items, quoteHref, quoteLabel, label }: { items: { id: string; label: string }[]; quoteHref: string; quoteLabel: string; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const [bar, setBar] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const ids = items.map((i) => i.id).join(",");
  useEffect(() => {
    const list = ids.split(",");
    const on = () => {
      let cur = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      }
      setActive(cur);
      // Mobil buton yalnızca hero ile hat bölümü arasında görünür (footer örtülmesin)
      const wrap = navRef.current?.parentElement?.getBoundingClientRect();
      if (wrap) setBar(wrap.top < window.innerHeight * 0.7 && wrap.bottom > window.innerHeight);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [ids]);
  return (
    <>
      <nav ref={navRef} aria-label={label} className="no-print sticky top-[5.5rem] z-30 mx-auto -mt-7 w-fit max-w-[calc(100%-2rem)]">
        <ul className="flex overflow-x-auto rounded-full border border-line bg-surface p-1 shadow-[var(--shadow-md)] [scrollbar-width:none]">
          {items.map((it) => (
            <li key={it.id} className="shrink-0">
              <a
                href={`#${it.id}`}
                aria-current={active === it.id ? "true" : undefined}
                className={cn("relative flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors sm:px-5", active === it.id ? "text-brand-ink" : "text-ink-2 hover:text-ink")}
              >
                {active === it.id && <motion.span layoutId="section-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                <span className="relative">{it.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div inert={!bar} className={cn("no-print fixed bottom-5 end-[5.5rem] start-4 z-40 transition duration-500 ease-[var(--ease-out-expo)] lg:hidden", !bar && "translate-y-24 opacity-0")}>
        <ButtonLink href={quoteHref} className="w-full shadow-[var(--shadow-lg)]">
          {quoteLabel}
        </ButtonLink>
      </div>
    </>
  );
}
