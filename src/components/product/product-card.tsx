import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/motion";
import { cn } from "@/lib/cn";

export function ProductCard({
  href,
  name,
  tagline,
  modelCode,
  drive,
  cover,
  alt,
  large,
  priority,
  stepLabel,
}: {
  href: string;
  name: string;
  tagline: string;
  modelCode: string;
  drive: string;
  cover: string;
  alt: string;
  large?: boolean;
  priority?: boolean;
  stepLabel?: string;
}) {
  return (
    <SpotlightCard className="h-full rounded-[28px] border border-line bg-surface shadow-[var(--shadow-sm)] transition-shadow duration-500 hover:shadow-[var(--shadow-lg)]">
      <Link href={href} className="group flex h-full flex-col p-2.5">
        <div className={cn("studio relative overflow-hidden rounded-[22px]", large ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[16/11]")}>
          <Image
            src={cover}
            alt={alt}
            fill
            priority={priority}
            sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
            className="render object-contain p-[8%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-x-3 top-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[#0b1220] px-2.5 py-1 text-[11px] font-semibold text-white">{modelCode}</span>
            <span className="rounded-full border border-black/10 bg-white/75 px-2.5 py-1 text-[11px] font-semibold text-[#0b1220] backdrop-blur">{drive}</span>
            {stepLabel && <span className="rounded-full bg-[#d32f2f] px-2.5 py-1 text-[11px] font-semibold text-white">{stepLabel}</span>}
          </div>
        </div>
        <div className="flex items-end justify-between gap-4 px-3 pb-2 pt-5">
          <div>
            <h3 className={cn("font-display font-bold leading-tight text-ink", large ? "text-2xl sm:text-3xl" : "text-xl")}>{name}</h3>
            <p className="mt-1.5 text-[15px] leading-snug text-ink-3">{tagline}</p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface-2 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-ink">
            <ArrowUpRight className="size-5 rtl:-scale-x-100" />
          </span>
        </div>
      </Link>
    </SpotlightCard>
  );
}
