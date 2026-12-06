"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/cn";

type Card = { href: string; name: string; tagline: string; modelCode: string; drive: string; driveKey: string; cover: string; alt: string; stepLabel?: string };

export function ProductGrid({ cards, allLabel }: { cards: Card[]; allLabel: string }) {
  const drives = Array.from(new Map(cards.map((c) => [c.driveKey, c.drive])).entries());
  const [f, setF] = useState<string>("all");
  const shown = f === "all" ? cards : cards.filter((c) => c.driveKey === f);
  return (
    <div>
      <div role="group" className="flex flex-wrap gap-2">
        {[["all", allLabel] as const, ...drives].map(([k, l]) => (
          <button
            key={k}
            type="button"
            aria-pressed={f === k}
            onClick={() => setF(k)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-sm font-semibold transition",
              f === k ? "border-brand bg-brand text-brand-ink" : "border-line-strong bg-surface text-ink-2 hover:text-ink",
            )}
          >
            {l}
          </button>
        ))}
      </div>
      <motion.ul layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((c, i) => (
            <motion.li
              key={c.href}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
            >
              <ProductCard {...c} priority={i < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
