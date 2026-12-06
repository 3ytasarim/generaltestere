import { href, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ProductView } from "@/content/types";
import { specHighlights } from "@/lib/spec-highlights";
import { ButtonLink } from "@/components/ui/primitives";
import { Reveal, WordsReveal } from "@/components/ui/motion";
import { cutoutFor } from "@/lib/cutout";
import { HeroShowcase } from "./hero-showcase";
import { StatsBand } from "./stats-band";

export function Hero({
  locale,
  dict,
  products,
  referenceCount,
  countryCodes,
}: {
  locale: Locale;
  dict: Dictionary;
  products: ProductView[];
  referenceCount: number;
  countryCodes: string[];
}) {
  const h = dict.home;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--hero-bg)] pb-4 pt-28 text-white xl:pt-34">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-1/4 end-[-8%] h-[110%] w-[62vw] rounded-full bg-[radial-gradient(closest-side,rgb(64_150_240/0.55),transparent)]" />
          <div className="absolute bottom-[-40%] start-[-15%] h-[80%] w-[60vw] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(0_20_48/0.6),transparent)]" />
        </div>
        <HeroShowcase
          items={products.map((p) => ({
            slug: p.slug,
            href: href(locale, "products", p.slug),
            name: p.name,
            modelCode: p.modelCode,
            cover: p.cover,
            cutout: cutoutFor(p.cover),
            alt: p.imageAlt,
            specs: specHighlights(p, locale, dict),
          }))}
        >
          <p className="text-[15px] font-medium text-white/80">{h.eyebrow}</p>
          <h1 className="font-display text-hero mt-5 max-w-[15em] font-bold text-balance">
            <WordsReveal text={h.heroTitleA} /> <WordsReveal text={h.heroTitleB} delay={0.12} /> <WordsReveal text={h.heroTitleC} delay={0.3} />
          </h1>
          <Reveal delay={0.35}>
            <p className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-pretty text-white/80">{h.heroText}</p>
          </Reveal>
          <Reveal delay={0.45} className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={href(locale, "products")} variant="white">
              {h.heroPrimary}
            </ButtonLink>
            <ButtonLink href={href(locale, "quote")} variant="light">
              {h.heroSecondary}
            </ButtonLink>
          </Reveal>
        </HeroShowcase>
      </section>

      <StatsBand
        machines={{ n: products.length, label: h.statProducts, images: products.flatMap((p) => cutoutFor(p.cover) ?? []) }}
        references={{ n: referenceCount, label: h.statReferences }}
        countries={{ n: countryCodes.length, label: h.statCountries, codes: countryCodes }}
        capacity={{ n: 180, label: h.statCapacity }}
      />
    </>
  );
}
