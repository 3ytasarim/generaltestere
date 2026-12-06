"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const LABEL = "Design by 3Y Tasarım & Yazılım Hizmetleri";
const WORDS: { text: string; accent?: boolean }[] = [
  { text: "3Y Tasarım", accent: true },
  { text: "&" },
  { text: "Yazılım" },
  { text: "Hizmetleri", accent: true },
];

const TOTAL = WORDS.reduce((a, w) => a + w.text.length, 0);
/** Son harfin görünme anı (ms): gecikme + süre. */
const REVEAL_MS = (0.25 + TOTAL * 0.028 + 0.7) * 1000;

/** Alt bilgi imzası: harfler sırayla belirir, ardından vurgulu kelimelerde ışık geçer. */
export function DesignCredit() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const shown = done || reduce;
  let n = 0;

  return (
    <a
      href="https://www.3ytasarim.com"
      target="_blank"
      rel="noopener"
      aria-label={LABEL}
      dir="ltr"
      className="group relative inline-flex min-h-12 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-sm"
    >
      <motion.span
        aria-hidden
        className="text-ink-3"
        initial={reduce ? false : { opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -40px" }}
        transition={{ duration: 0.6, ease: EASE }}
        onViewportEnter={() => window.setTimeout(() => setDone(true), REVEAL_MS)}
      >
        Design by
      </motion.span>
      <span aria-hidden className="relative inline-flex gap-[0.3em] font-semibold">
        {WORDS.map((w) => (
          <span key={w.text} className={w.accent ? (shown ? "credit-shine" : "inline-flex text-[var(--credit)]") : "inline-flex text-ink"}>
            {shown ? w.text : Array.from(w.text).map((ch, i) => {
              const d = 0.25 + n++ * 0.028;
              return (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={reduce ? false : { opacity: 0, y: "0.6em", filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "0px 0px -40px" }}
                  transition={{ duration: 0.7, delay: d, ease: EASE }}
                >
                  {ch === " " ? "\u00a0" : ch}
                </motion.span>
              );
            })}
          </span>
        ))}
        <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--credit)] transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      </span>
    </a>
  );
}
