"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { SawTeeth } from "@/components/ui/saw-disc";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Kaydırdıkça dönen testere diski, ortasında logo. */
export function ScrollSaw({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const rotate = useSpring(useTransform(scrollY, [0, 1200], [0, 160]), { stiffness: 60, damping: 20 });
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -40 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.6, ease: EASE }}
    >
      <div className="relative aspect-square">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { rotate }}>
          <SawTeeth />
        </motion.div>
        <div className="studio absolute inset-[4.5%] grid place-items-center rounded-full">
          {/* Disk her temada açık renk: logo hep mavi */}
          <Image src="/brand/logo.svg" alt="General Testere" width={271} height={54} unoptimized className="h-auto w-[66%]" />
        </div>
      </div>
    </motion.div>
  );
}

function Word({ p, range, children }: { p: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(p, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Kaydırmayla kelime kelime aydınlanan büyük metin. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {reduce
        ? text
        : words.map((w, i) => (
            <Word key={i} p={scrollYProgress} range={[i / (words.length + 3), (i + 3) / (words.length + 3)]}>
              {w}
            </Word>
          ))}
    </p>
  );
}

type Tile = { href: string; name: string; modelCode: string; cover: string; alt: string };

/** Kaydırmayla yatay kayan ürün şeridi (dar ekranda parmakla kaydırılır). */
export function RangeStrip({ items }: { items: Tile[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], ["4%", "-46%"]), { stiffness: 80, damping: 24 });
  return (
    <div ref={ref} className="relative overflow-x-auto overflow-y-hidden [scrollbar-width:none]" dir="ltr">
      <motion.ul style={reduce ? undefined : { x }} className="flex w-max gap-4 px-4 max-lg:!transform-none sm:px-6">
        {items.map((p) => (
          <li key={p.href} className="w-[76vw] max-w-[400px] shrink-0">
            <Link href={p.href} className="group block">
              <span className="studio relative isolate block aspect-[5/4] overflow-hidden rounded-[28px]">
                <Image
                  src={p.cover}
                  alt={p.alt}
                  fill
                  sizes="400px"
                  className="render object-contain p-[8%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-rotate-3 group-hover:scale-110"
                />
              </span>
              <span className="mt-4 flex items-baseline justify-between gap-4 px-1">
                <span className="font-display text-lg font-bold text-ink group-hover:text-brand">{p.name}</span>
                <span className="shrink-0 text-sm font-semibold text-accent">{p.modelCode}</span>
              </span>
            </Link>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

/** Görünüme girince dolan oran çubuğu. */
export function GrowBar({ ratio, delay = 0 }: { ratio: number; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden className="mt-4 block h-2 overflow-hidden rounded-full bg-surface-2">
      <motion.span
        className="block h-full origin-left rounded-full bg-brand rtl:origin-right"
        style={{ width: `${Math.max(3, ratio * 100)}%` }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE, delay }}
      />
    </span>
  );
}

/** Kaydırmada hafifçe kayıp dönen ürün görseli. */
export function ParallaxImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-7, 5]);
  return (
    <div ref={ref} className="studio relative isolate aspect-[5/4] overflow-hidden rounded-[32px]">
      <motion.div className="absolute inset-0 mix-blend-multiply" style={reduce ? undefined : { y, rotate }}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-contain p-[9%]" />
      </motion.div>
    </div>
  );
}
