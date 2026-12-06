import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/cn";

type Step = { href: string; name: string; cover: string; alt: string; current: boolean };

/** Kesim hattındaki yer: tüm makineler sırayla, bu ürün vurgulu. */
export function LinePosition({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.href} delay={i * 0.07}>
          <Link href={s.href} aria-current={s.current ? "page" : undefined} className="group block">
            <span className={cn("studio relative isolate block aspect-square overflow-hidden rounded-full transition duration-500", s.current ? "ring-4 ring-brand" : "group-hover:ring-4 group-hover:ring-brand/30")}>
              <Image src={s.cover} alt={s.alt} fill sizes="(min-width: 1024px) 15vw, 45vw" className="render object-contain p-[13%] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-6 group-hover:scale-110" />
            </span>
            <span className="mt-4 flex gap-2 px-1">
              <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold", s.current ? "bg-[#c62828] text-white" : "bg-brand text-brand-ink")}>{i + 1}</span>
              <span className="text-[15px] font-semibold leading-snug text-ink group-hover:text-brand">{s.name}</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ol>
  );
}
