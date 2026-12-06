"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SawDisc } from "@/components/ui/saw-disc";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;
const NAV = "grid size-11 shrink-0 place-items-center rounded-full transition";
const NAV_WHITE = `${NAV} bg-white text-[#00305f] hover:bg-[#d7e8fa]`;
const NAV_BLUE = `${NAV} bg-[#004b96] text-white hover:bg-[#00305f]`;
const VARIANTS = {
  in: (d: number) => ({ opacity: 0, x: `${d * 36}%`, rotate: d * 10 }),
  on: { opacity: 1, x: "0%", rotate: 0 },
  out: (d: number) => ({ opacity: 0, x: `${d * -36}%`, rotate: d * -10 }),
};

const isCutout = (src: string) => src.includes("/cutout/");

/** Ürün sahnesi: testere diski üzerinde galeri — sürükleme, küçük görseller, tam ekran. */
export function ProductGallery({ images, alt, label, closeLabel }: { images: string[]; alt: string; label: string; closeLabel: string }) {
  const reduce = useReducedMotion();
  const [[i, dir], setState] = useState<[number, number]>([0, 1]);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => setState(([v]) => [(v + d + images.length) % images.length, d]), [images.length]);
  const many = images.length > 1;

  useEffect(() => {
    if (!open) return;
    const trigger = openRef.current;
    closeRef.current?.focus();
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", on);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open, go]);

  return (
    <div>
      <motion.div
        className="relative mx-auto w-full max-w-[560px]"
        initial={reduce ? false : { scale: 0.8, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <SawDisc>
          <div aria-hidden className="absolute inset-x-[22%] bottom-[24%] h-6 rounded-[50%] bg-black/15 blur-xl" />
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={images[i]}
              custom={dir}
              variants={VARIANTS}
              initial={reduce ? false : "in"}
              animate="on"
              exit="out"
              transition={{ duration: 0.75, ease: EASE }}
              drag={many ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1);
              }}
              className={cn("absolute inset-0 touch-pan-y", !isCutout(images[i]) && "mix-blend-multiply", many && "cursor-grab active:cursor-grabbing")}
            >
              <Image
                src={images[i]}
                alt={i === 0 ? alt : `${alt} — ${i + 1}`}
                fill
                priority={i === 0}
                draggable={false}
                sizes="(min-width: 1024px) 560px, 92vw"
                className={cn("object-contain p-[9%]", isCutout(images[i]) && "drop-shadow-[0_18px_16px_rgb(0_20_48/0.22)]")}
              />
            </motion.div>
          </AnimatePresence>
        </SawDisc>
        <button ref={openRef} type="button" onClick={() => setOpen(true)} aria-label={label} className={cn(NAV_WHITE, "absolute end-[5%] top-[5%]")}>
          <Expand className="size-4" />
        </button>
      </motion.div>

      {many && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label={`${label} −`} className={NAV_WHITE}>
            <ChevronLeft className="size-5 rtl:-scale-x-100" />
          </button>
          <div className="relative flex min-w-0 gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setState([idx, idx >= i ? 1 : -1])}
                aria-label={`${label} ${idx + 1}`}
                aria-current={idx === i}
                className={cn("relative isolate h-12 w-16 shrink-0 overflow-hidden rounded-xl transition duration-300", isCutout(src) ? "bg-white/10" : "studio", idx === i ? "ring-2 ring-white" : "opacity-60 hover:opacity-100")}
              >
                <Image src={src} alt={`${alt} — ${idx + 1}`} fill sizes="64px" className="render object-contain p-1" />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label={`${label} +`} className={NAV_WHITE}>
            <ChevronRight className="size-5 rtl:-scale-x-100" />
          </button>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-[80] grid place-items-center bg-[#001a35]/90 p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              className="relative h-[82svh] w-full max-w-6xl overflow-hidden rounded-3xl bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={images[i]} alt={alt} fill sizes="100vw" className="object-contain p-4 sm:p-8" />
              {many && (
                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3">
                  <button type="button" onClick={() => go(-1)} aria-label={`${label} −`} className={NAV_BLUE}>
                    <ChevronLeft className="size-5 rtl:-scale-x-100" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label={`${label} +`} className={NAV_BLUE}>
                    <ChevronRight className="size-5 rtl:-scale-x-100" />
                  </button>
                </div>
              )}
            </motion.div>
            <button ref={closeRef} type="button" aria-label={closeLabel} onClick={() => setOpen(false)} className={cn(NAV_WHITE, "absolute end-5 top-5")}>
              <X className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
