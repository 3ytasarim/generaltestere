"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

type Step = { n: number; href: string; name: string; summary: string; modelCode: string; cover: string; alt: string };

/** Kesim hattı: kaydırmaya bağlı ilerleme çizgisi + adım kartları. */
export function ProcessLine({ steps, stepLabel }: { steps: Step[]; stepLabel: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <ol ref={ref} className="relative mt-14 space-y-6 ps-12 sm:ps-16">
      <div aria-hidden className="absolute bottom-4 start-[18px] top-4 w-px bg-line-strong sm:start-[26px]" />
      <motion.div
        aria-hidden
        style={reduce ? undefined : { scaleY }}
        className="absolute bottom-4 start-[18px] top-4 w-px origin-top bg-gradient-to-b from-brand via-brand to-accent sm:start-[26px]"
      />
      {steps.map((s, idx) => (
        <motion.li
          key={s.href}
          initial={reduce ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="relative"
        >
          <span
            aria-hidden
            className={cn(
              "absolute -start-12 top-6 grid size-9 place-items-center rounded-full border-4 border-bg font-display text-sm font-bold sm:-start-16 sm:size-[52px] sm:text-base",
              idx === steps.length - 1 ? "bg-accent text-white" : "bg-brand text-brand-ink",
            )}
          >
            {s.n}
          </span>
          <Link
            href={s.href}
            className="group grid items-center gap-5 rounded-[26px] border border-line bg-surface p-3 shadow-[var(--shadow-sm)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] sm:grid-cols-[220px_1fr] sm:gap-7"
          >
            <span className="studio relative block aspect-[16/10] overflow-hidden rounded-[20px]">
              <Image src={s.cover} alt={s.alt} fill sizes="(min-width: 640px) 220px, 90vw" className="render object-contain p-3 transition-transform duration-700 group-hover:scale-105" />
            </span>
            <span className="block px-2 pb-2 sm:p-0">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                {stepLabel} {s.n} · <span className="text-accent">{s.modelCode}</span>
              </span>
              <span className="font-display mt-1.5 block text-2xl font-bold text-ink">{s.name}</span>
              <span className="mt-2 block max-w-2xl text-[15px] leading-relaxed text-ink-2">{s.summary}</span>
            </span>
          </Link>
        </motion.li>
      ))}
    </ol>
  );
}
