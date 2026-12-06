import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getProducts, getReferences } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/content/company";
import { Breadcrumbs } from "@/components/site/page-hero";
import { GrowBar, ParallaxImage, RangeStrip, ScrollSaw, ScrollText } from "@/components/about/scroll-parts";
import { Flag } from "@/components/ui/brand-icons";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { CountUp, Reveal, WordsReveal } from "@/components/ui/motion";
import { CtaBand } from "@/components/home/blocks";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "about", title: dict.about.seoTitle, description: dict.about.seoDescription });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const [products, references, settings] = await Promise.all([getProducts(locale), getReferences(), getSettings()]);
  const a = dict.about;
  const byCountry = Array.from(references.reduce((m, r) => m.set(r.country, (m.get(r.country) ?? 0) + 1), new Map<string, number>())).sort((x, y) => y[1] - x[1]);
  const line = [...products].sort((x, y) => (x.lineStep ?? 99) - (y.lineStep ?? 99));
  const feature = products.find((p) => p.drive === "hydraulic") ?? products[0];
  const crumbs = [
    { name: dict.common.home, path: href(locale) },
    { name: dict.nav.about, path: href(locale, "about") },
  ];
  const panels = ["bg-[#004b96]", "bg-[#00305f]", "bg-[#c62828]"];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--hero-bg)] pb-16 pt-28 text-white lg:pb-24 lg:pt-36 xl:pt-40">
        <div aria-hidden className="absolute -top-1/4 end-[-8%] -z-10 h-[120%] w-[62vw] rounded-full bg-[radial-gradient(closest-side,rgb(64_150_240/0.5),transparent)]" />
        <Container className="grid grid-cols-1 items-center gap-12 [&>*]:min-w-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Breadcrumbs crumbs={crumbs} label={dict.common.breadcrumb} />
            <h1 className="font-display text-display-lg mt-6 font-bold text-balance">
              <WordsReveal text={a.title} />
            </h1>
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{a.lead}</p>
            </Reveal>
            <Reveal delay={0.35} className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={href(locale, "products")} variant="white">
                {dict.home.heroPrimary}
              </ButtonLink>
              <ButtonLink href={href(locale, "contact")} variant="light">
                {dict.nav.contact}
              </ButtonLink>
            </Reveal>
          </div>
          <ScrollSaw className="mx-auto w-full max-w-[540px]" />
        </Container>
      </section>

      <section className="py-24 sm:py-36">
        <Container>
          <ScrollText text={a.body[0]} className="font-display max-w-[24em] text-[clamp(1.6rem,1rem+2.6vw,3.1rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-ink" />
        </Container>
      </section>

      <section aria-label={dict.nav.products} className="pb-24 sm:pb-32">
        <RangeStrip items={line.map((p) => ({ href: href(locale, "products", p.slug), name: p.name, modelCode: p.modelCode, cover: p.cover, alt: p.imageAlt }))} />
      </section>

      <section className="border-y border-line bg-elev py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 [&>*]:min-w-0 lg:grid-cols-2 lg:gap-20">
          {feature && <ParallaxImage src={feature.cover} alt={feature.imageAlt} />}
          <Reveal>
            <p className="text-xl leading-relaxed text-pretty text-ink sm:text-2xl">{a.body[1]}</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 [&>*]:min-w-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading title={a.valuesTitle} className="lg:sticky lg:top-32 lg:self-start" />
          <ul className="space-y-5">
            {a.values.map((v, i) => (
              <li key={v.title} className="sticky" style={{ top: `${7 + i * 1.5}rem` }}>
                <Reveal y={60}>
                  <div className={`flex min-h-[260px] flex-col justify-end rounded-[32px] p-7 text-white sm:min-h-[320px] sm:p-10 ${panels[i % panels.length]}`}>
                    <h3 className="font-display text-display-md font-bold text-balance">{v.title}</h3>
                    <p className="mt-3 max-w-lg text-lg leading-relaxed">{v.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-elev py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="font-display text-display-md max-w-2xl font-semibold text-balance text-ink">{a.body[2]}</p>
            </Reveal>
            <ButtonLink href={href(locale, "references")} variant="secondary">
              {dict.nav.references}
            </ButtonLink>
          </div>
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {byCountry.map(([code, n], i) => (
              <li key={code}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-lg font-semibold text-ink">
                    <Flag code={code} className="h-6 w-9" />
                    {dict.references.countries[code] ?? code}
                  </span>
                  <CountUp to={n} className="font-display text-4xl font-bold text-brand" />
                </div>
                <GrowBar ratio={n / references.length} delay={i * 0.12} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-8">
              <div className="flex gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand text-brand-ink">
                  <MapPin className="size-7" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink">{a.locationTitle}</h2>
                  <p className="mt-2 max-w-xl text-lg text-ink-2">
                    {settings.addressStreet}, {settings.addressLocality} / {settings.addressRegion}, {COMPANY.address.countryName}
                  </p>
                </div>
              </div>
              <ButtonLink href={COMPANY.mapsUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                {dict.contact.directions}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
      <CtaBand locale={locale} dict={dict} phone={settings.phoneOffice} email={settings.email} />
      <PageLd type="AboutPage" locale={locale} route="about" title={dict.about.seoTitle} description={dict.about.seoDescription} />
    </>
  );
}
