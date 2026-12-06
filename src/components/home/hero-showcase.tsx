"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { SawDisc } from "@/components/ui/saw-disc";
import { SpecValue } from "@/components/ui/spec-value";
import { Tilt } from "@/components/ui/motion";
import type { Highlight } from "@/lib/spec-highlights";
import { cn } from "@/lib/cn";

type Item = { slug: string; href: string; name: string; modelCode: string; cover: string; cutout: string | null; alt: string; specs: Highlight[] };

const EASE = [0.16, 1, 0.3, 1] as const;
const STEP_MS = 5200;
const CHIP_POS = ["start-0 top-[10%]", "end-0 top-[13%]", "start-0 bottom-[5%]"];

export function HeroShowcase({ items, children }: { items: Item[]; children: ReactNode }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setI((v) => (v + 1) % items.length), STEP_MS);
    return () => clearTimeout(t);
  }, [i, reduce, items.length]);
  const cur = items[i];
  if (!cur) return <Container>{children}</Container>;

  return (
    <div>
      <Container className="grid grid-cols-1 items-center gap-8 [&>*]:min-w-0 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        <div>{children}</div>

        <motion.div
          className="relative mx-auto w-full max-w-[min(100%,620px)] lg:max-w-[min(100%,calc(100svh-20.5rem),640px)] lg:min-w-[420px]"
          initial={reduce ? false : { scale: 0.82, rotate: -24 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: EASE }}
        >
          <Tilt max={5}>
            <SawDisc>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={cur.slug}
                  className="absolute inset-0"
                  initial={reduce ? false : { opacity: 0, x: "40%", rotate: 12, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, x: "-40%", rotate: -12, scale: 0.9 }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  <div className="absolute inset-0 animate-[bob_6s_ease-in-out_infinite]">
                    <Image
                      src={cur.cutout ?? cur.cover}
                      alt={cur.alt}
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1024px) 560px, 92vw"
                      className={cn("object-contain p-[8%]", cur.cutout ? "drop-shadow-[0_22px_18px_rgb(0_20_48/0.28)]" : "mix-blend-multiply")}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </SawDisc>
          </Tilt>

          <AnimatePresence mode="popLayout" initial={false}>
            {cur.specs.map((s, k) => (
              <motion.div
                key={`${cur.slug}-${s.label}`}
                className={cn("absolute rounded-2xl bg-[#00305f] px-4 py-2.5 text-white shadow-[0_16px_40px_-16px_rgb(0_0_0/0.6)]", CHIP_POS[k], k === 2 && "max-sm:hidden")}
                initial={reduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.25 + k * 0.09 }}
              >
                <span className="block text-xs text-white/70">{s.label}</span>
                <span className="font-display block text-lg font-bold leading-tight sm:text-xl">
                  <SpecValue value={s.value} />
                </span>
              </motion.div>
            ))}
          </AnimatePresence>

          <Link
            href={cur.href}
            className="group absolute bottom-[4%] end-[2%] flex items-center gap-3 rounded-full bg-white py-1.5 pe-1.5 ps-5 text-[#00305f] shadow-[0_16px_40px_-16px_rgb(0_0_0/0.6)]"
          >
            <span className="whitespace-nowrap text-sm font-bold">{cur.modelCode}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d32f2f] text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </span>
          </Link>
        </motion.div>
      </Container>

      {/* Makine seçici */}
      <Container className="mt-8 lg:mt-6">
        <div className="relative -mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <div className="grid min-w-[860px] grid-cols-6 border-t border-white/20 lg:min-w-0">
            {items.map((it, idx) => (
              <button key={it.slug} type="button" aria-pressed={idx === i} onClick={() => setI(idx)} className="group relative min-h-16 px-1 pb-3 pt-4 text-start">
                <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 overflow-hidden">
                  {idx === i && (
                    <span
                      key={i}
                      className="block h-full origin-left bg-white rtl:origin-right"
                      style={reduce ? undefined : { animation: `fillbar ${STEP_MS}ms linear both` }}
                    />
                  )}
                </span>
                <span className={cn("block pe-3 text-sm font-semibold leading-snug transition-colors", idx === i ? "text-white" : "text-white/65 group-hover:text-white")}>{it.name}</span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
