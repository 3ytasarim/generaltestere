import type { Metadata } from "next";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getNews, getProducts, getReferences } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { faqLd, itemListLd } from "@/lib/json-ld";
import { ButtonLink, Container, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { Hero } from "@/components/home/hero";
import { ProcessLine } from "@/components/home/process-line";
import { Faq } from "@/components/home/faq";
import { CompareTable, CtaBand, Engineering, NewsCard, ReferenceMarquee } from "@/components/home/blocks";
import { ProductCard } from "@/components/product/product-card";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, title: dict.meta.siteTitle, description: dict.meta.siteDescription, absoluteTitle: true });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const [products, references, news, settings] = await Promise.all([getProducts(locale), getReferences(), getNews(locale), getSettings()]);
  const countries = Array.from(new Set(references.map((r) => r.country)));
  const line = [...products].filter((p) => p.lineStep).sort((a, b) => (a.lineStep ?? 0) - (b.lineStep ?? 0));
  const h = dict.home;

  return (
    <>
      <Hero locale={locale} dict={dict} products={products} referenceCount={references.length} countryCodes={countries} />

      {/* Ürün gamı — bento */}
      <section className="py-24 sm:py-32" aria-labelledby="range">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={h.rangeEyebrow} title={<span id="range">{h.rangeTitle}</span>} text={h.rangeText} />
            <Reveal>
              <ButtonLink href={href(locale, "products")} variant="secondary">
                {dict.common.viewAll}
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08} className={i === 0 ? "md:col-span-2 lg:row-span-2" : ""}>
                <ProductCard
                  href={href(locale, "products", p.slug)}
                  name={p.name}
                  tagline={p.tagline}
                  modelCode={p.modelCode}
                  drive={dict.drive[p.drive]}
                  cover={p.cover}
                  alt={p.imageAlt}
                  large={i === 0}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Kesim hattı */}
      <section className="relative overflow-hidden border-y border-line bg-elev py-24 sm:py-32" aria-labelledby="line">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow={h.lineEyebrow} title={<span id="line">{h.lineTitle}</span>} text={h.lineText} />
          </div>
          <ProcessLine
            stepLabel={h.step}
            steps={line.map((p, i) => ({
              n: i + 1,
              href: href(locale, "products", p.slug),
              name: p.name,
              summary: p.summary,
              modelCode: p.modelCode,
              cover: p.cover,
              alt: p.imageAlt,
            }))}
          />
        </Container>
      </section>

      {/* Mühendislik */}
      <section className="py-24 sm:py-32" aria-labelledby="why">
        <Container>
          <SectionHeading eyebrow={h.whyEyebrow} title={<span id="why">{h.whyTitle}</span>} />
          <Engineering dict={dict} />
          <div className="mt-24">
            <SectionHeading eyebrow={h.compareEyebrow} title={h.compareTitle} />
            <Reveal>
              <CompareTable products={products} locale={locale} dict={dict} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Referanslar */}
      <section className="overflow-hidden border-y border-line bg-elev py-24 sm:py-28" aria-labelledby="refs">
        <Container className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={h.referencesEyebrow} title={<span id="refs">{h.referencesTitle}</span>} />
          <ButtonLink href={href(locale, "references")} variant="secondary">
            {dict.common.viewAll}
          </ButtonLink>
        </Container>
        <ReferenceMarquee references={references} dict={dict} />
      </section>

      {/* Haberler */}
      {news.length > 0 && (
        <section className="py-24 sm:py-32" aria-labelledby="news">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow={h.newsEyebrow} title={<span id="news">{h.newsTitle}</span>} />
              <ButtonLink href={href(locale, "news")} variant="secondary">
                {dict.common.viewAll}
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {news.slice(0, 3).map((n, i) => (
                <Reveal key={n.slug} delay={i * 0.08}>
                  <NewsCard n={n} locale={locale} dict={dict} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* SSS */}
      <section className="pb-24 sm:pb-32" aria-labelledby="faq">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow={h.faqEyebrow} title={<span id="faq">{h.faqTitle}</span>} />
          <Reveal>
            <Faq items={h.faq} />
          </Reveal>
        </Container>
      </section>

      <CtaBand locale={locale} dict={dict} phone={settings.phoneOffice} email={settings.email} />

      <JsonLd data={faqLd(h.faq)} />
      <JsonLd data={itemListLd(products, locale)} />
      <PageLd type="WebPage" locale={locale} title={dict.meta.siteTitle} description={dict.meta.siteDescription} />
    </>
  );
}
