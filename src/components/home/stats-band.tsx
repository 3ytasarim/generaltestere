"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/primitives";
import { CountUp } from "@/components/ui/motion";
import { SawTeeth } from "@/components/ui/saw-disc";
import { Flag } from "@/components/ui/brand-icons";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  machines: { n: number; label: string; images: string[] };
  references: { n: number; label: string };
  countries: { n: number; label: string; codes: string[] };
  capacity: { n: number; label: string };
};

function Card({ n, label, i, className, muted, children }: { n: number; label: string; i: number; className: string; muted: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("group relative isolate flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[28px] p-5 sm:min-h-[310px] sm:p-7", className)}
      initial={reduce ? false : { opacity: 0, y: 70, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
    >
      {children}
      <div className="flex flex-col-reverse">
        <dt className={cn("mt-2 text-sm leading-snug sm:text-base", muted)}>{label}</dt>
        <dd>
          <CountUp to={n} className="font-display block text-5xl font-bold leading-none tracking-tight tabular-nums sm:text-6xl xl:text-7xl" />
        </dd>
      </div>
    </motion.div>
  );
}

/** Makineler sırayla sahneye girer. */
function MachineReel({ images, play }: { images: string[]; play: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!play || images.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % images.length), 2200);
    return () => clearInterval(t);
  }, [play, images.length]);
  if (!images.length) return null;
  return (
    <div aria-hidden className="absolute inset-x-4 top-4 -z-10 h-[42%] sm:inset-x-6 sm:top-6 sm:h-[45%]">
      <AnimatePresence initial={false}>
        <motion.div
          key={images[i]}
          className="absolute inset-0"
          initial={{ opacity: 0, x: "60%", rotate: 14 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          exit={{ opacity: 0, x: "-60%", rotate: -14 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Image src={images[i]} alt="" fill sizes="(min-width: 1024px) 280px, 45vw" className="object-contain drop-shadow-[0_14px_14px_rgb(0_0_0/0.35)]" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Her referans için bir diş: halka sırayla dolar. */
function ReferenceRing({ n, play }: { n: number; play: boolean }) {
  const ticks = Math.min(n, 90);
  return (
    <svg aria-hidden viewBox="0 0 200 200" className="absolute end-3 top-3 -z-10 size-24 sm:end-4 sm:top-4 sm:size-32 xl:size-40">
      <g className="origin-center animate-[saw_40s_linear_infinite] [transform-box:view-box]">
        {Array.from({ length: ticks }, (_, k) => (
          <g key={k} transform={`rotate(${((k * 360) / ticks).toFixed(2)} 100 100)`}>
            <path
              d="M97 34 L100 8 L104 34 Z"
              className={cn("transition-[fill] duration-500", play ? "fill-brand" : "fill-line-strong")}
              style={{ transitionDelay: play ? `${300 + k * 35}ms` : undefined }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

function FlagFan({ codes, play }: { codes: string[]; play: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="absolute inset-x-5 top-5 -z-10 flex sm:inset-x-7 sm:top-8">
      {codes.slice(0, 4).map((c, k) => (
        <motion.span
          key={c}
          className={cn("block", k > 0 && "max-sm:-ms-2")}
          initial={reduce ? false : { opacity: 0, y: -50, rotate: -25 }}
          animate={play ? { opacity: 1, y: 0, rotate: (k - 1) * 7 } : undefined}
          transition={{ type: "spring", stiffness: 170, damping: 13, delay: 0.5 + k * 0.16 }}
        >
          <span className="block animate-[bob_4s_ease-in-out_infinite]" style={{ animationDelay: `${k * -1.1}s` }}>
            <Flag code={c} className="h-8 w-11 rounded-md shadow-lg sm:h-12 sm:w-[72px] sm:rounded-lg lg:h-9 lg:w-[52px] xl:h-12 xl:w-[72px]" />
          </span>
        </motion.span>
      ))}
    </div>
  );
}

/** Hero altı sayılar: her kart kendi sayısını canlandırır. */
export function StatsBand({ machines, references, countries, capacity }: Props) {
  const ref = useRef<HTMLDListElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const visible = useInView(ref);
  const reduce = useReducedMotion();
  return (
    <section className="border-b border-line bg-elev py-8 sm:py-12">
      <Container>
        <dl ref={ref} className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          <Card i={0} n={machines.n} label={machines.label} className="bg-[#004b96] text-white" muted="text-white/85">
            <MachineReel images={machines.images} play={visible && !reduce} />
          </Card>
          <Card i={1} n={references.n} label={references.label} className="border border-line bg-surface text-brand" muted="text-ink-2">
            <ReferenceRing n={references.n} play={seen} />
          </Card>
          <Card i={2} n={countries.n} label={countries.label} className="border border-line bg-surface text-brand" muted="text-ink-2">
            <FlagFan codes={countries.codes} play={seen} />
          </Card>
          <Card i={3} n={capacity.n} label={capacity.label} className="bg-[#c62828] text-white" muted="text-white">
            <div aria-hidden className="absolute end-4 top-4 -z-10 size-24 sm:end-5 sm:top-5 sm:size-32 xl:size-36 transition-transform duration-700 group-hover:scale-110">
              <SawTeeth className="animate-[saw_7s_linear_infinite] !fill-white" />
              <span className="absolute inset-[32%] rounded-full bg-[#c62828]" />
              <span className="absolute inset-[44%] rounded-full bg-white" />
            </div>
          </Card>
        </dl>
      </Container>
    </section>
  );
}
