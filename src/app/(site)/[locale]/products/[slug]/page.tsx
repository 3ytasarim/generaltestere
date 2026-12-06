import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Printer } from "lucide-react";
import { LOCALES, href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getProductBySlug, getProducts } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata, localizedPaths } from "@/lib/seo";
import { faqLd, productLd, videoLd } from "@/lib/json-ld";
import { waHref } from "@/content/company";
import { VIDEOS } from "@/content/videos";
import { Breadcrumbs } from "@/components/site/page-hero";
import { RegisterAlternates } from "@/components/site/alternates";
import { ButtonLink, Container, JsonLd, WhatsAppButton } from "@/components/ui/primitives";
import { SpecValue } from "@/components/ui/spec-value";
import { Reveal, WordsReveal } from "@/components/ui/motion";
import { ProductGallery } from "@/components/product/gallery";
import { Accessories, SpecTables } from "@/components/product/specs";
import { LinePosition } from "@/components/product/line-position";
import { SectionNav } from "@/components/product/section-nav";
import { ScrollText } from "@/components/about/scroll-parts";
import { CtaBand } from "@/components/home/blocks";
import { cutoutFor } from "@/lib/cutout";
import { specHighlights } from "@/lib/spec-highlights";
import { Faq } from "@/components/home/faq";
import { LiteYouTube } from "@/components/ui/lite-youtube";
import { PrintButton } from "@/components/product/print-button";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) for (const p of await getProducts(locale)) out.push({ locale, slug: p.slug });
  return out;
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const { slug } = await params;
  const p = await getProductBySlug(locale, decodeURIComponent(slug));
  if (!p) return {};
  return buildMetadata({
    locale,
    route: "products",
    slugs: p.slugs,
    title: p.seoTitle,
    absoluteTitle: true,
    description: p.seoDescription,
    image: p.cover,
    imageAlt: p.imageAlt,
    modifiedTime: p.updatedAt,
  });
}

export default async function ProductPage({ params }: Props) {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const [p, all, settings] = await Promise.all([getProductBySlug(locale, decodeURIComponent(slug)), getProducts(locale), getSettings()]);
  if (!p) notFound();
  const line = [...all].sort((a, b) => (a.lineStep ?? 99) - (b.lineStep ?? 99));
  const video = VIDEOS.find((v) => v.productKey === p.key);
  // Aynı karenin tekrarları (kapak + galeri) dekupe dosyası üzerinden teke iner.
  const images = Array.from(new Set([p.cover, ...p.gallery].map((src) => cutoutFor(src) ?? src)));
  const waText = `${dict.common.requestQuote}: ${p.name} (${p.modelCode})`;
  const quoteHref = `${href(locale, "quote")}?product=${encodeURIComponent(p.key)}`;
  const highlights = specHighlights(p, locale, dict, 4);
  const crumbs = [
    { name: dict.common.home, path: href(locale) },
    { name: dict.nav.products, path: href(locale, "products") },
    { name: p.name, path: href(locale, "products", p.slug) },
  ];
  const sections = [
    { id: "overview", label: dict.products.features, on: true },
    { id: "specs", label: dict.specs.main, on: p.specs.length > 0 },
    { id: "accessories", label: dict.products.accessories, on: p.accessories.length > 0 },
    { id: "video", label: dict.nav.videos, on: Boolean(video) },
    { id: "faq", label: dict.home.faqEyebrow, on: p.faq.length > 0 },
  ]
    .filter((x) => x.on)
    .map(({ id, label }) => ({ id, label }));

  return (
    <>
      <RegisterAlternates paths={localizedPaths("products", p.slugs)} />

      <section className="relative isolate overflow-hidden bg-[var(--hero-bg)] pb-20 pt-28 text-white lg:pt-32 xl:pt-38">
        <div aria-hidden className="absolute -top-1/4 end-[-8%] -z-10 h-[120%] w-[62vw] rounded-full bg-[radial-gradient(closest-side,rgb(64_150_240/0.5),transparent)]" />
        <Container className="grid grid-cols-1 items-center gap-10 [&>*]:min-w-0 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
          <div>
            <Breadcrumbs crumbs={crumbs} label={dict.common.breadcrumb} />
            <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] font-semibold">
              <span className="rounded-full bg-[#c62828] px-3.5 py-1.5">{p.modelCode}</span>
              <span className="text-white/80">{dict.drive[p.drive]}</span>
            </p>
            <h1 className="font-display text-display-lg mt-5 font-bold text-balance">
              <WordsReveal text={p.name} />
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{p.tagline}</p>
            </Reveal>
            {highlights.length > 0 && (
              <Reveal delay={0.3}>
                <dl className="mt-8 grid max-w-xl grid-cols-2 gap-x-8 border-t border-white/20">
                  {highlights.map((h) => (
                    <div key={h.label} className="border-b border-white/20 py-3.5">
                      <dt className="text-sm text-white/75">{h.label}</dt>
                      <dd className="font-display text-xl font-bold sm:text-2xl">
                        <SpecValue value={h.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
            <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={quoteHref} variant="white">
                {dict.common.requestQuote}
              </ButtonLink>
              <WhatsAppButton href={waHref(settings.whatsapp, waText)}>{dict.common.whatsapp}</WhatsAppButton>
            </Reveal>
          </div>
          <ProductGallery images={images} alt={p.imageAlt} label={dict.products.gallery} closeLabel={dict.nav.close} />
        </Container>
      </section>

      {/* Yapışkan menü yalnızca bu bölümler boyunca görünür */}
      <div>
      <SectionNav items={sections} quoteHref={quoteHref} quoteLabel={dict.common.requestQuote} label={p.name} />

      <section id="overview" className="scroll-mt-32 py-20 sm:py-28">
        <Container>
          <ScrollText text={p.description} className="font-display max-w-[30em] text-[clamp(1.35rem,1rem+1.5vw,2.2rem)] font-semibold leading-[1.32] tracking-[-0.015em] text-ink" />
          <h2 className="sr-only">{dict.products.features}</h2>
          <ul className="mt-16 grid gap-x-10 sm:grid-cols-2">
            {p.features.map((f, i) => (
              <Reveal as="li" key={f} delay={(i % 2) * 0.08} className="group flex items-start gap-4 border-t border-line py-6">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-brand-ink transition-transform duration-700 group-hover:rotate-[360deg]">
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <span className="pt-1 text-lg leading-snug text-ink">{f}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {p.specs.length > 0 && (
        <section id="specs" className="scroll-mt-20 border-y border-line bg-elev py-20 sm:py-28">
          <Container className="grid grid-cols-1 gap-12 [&>*]:min-w-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-44 lg:self-start">
              <h2 className="font-display text-display-md font-bold text-ink">{p.modelCode}</h2>
              <p className="mt-3 text-lg text-ink-2">{dict.specs.main}</p>
              <div className="mt-6">
                <PrintButton label={dict.products.downloadSpec} icon={<Printer className="size-4" />} />
              </div>
            </div>
            <SpecTables groups={p.specs} locale={locale} dict={dict} />
          </Container>
        </section>
      )}

      {p.accessories.length > 0 && (
        <section id="accessories" className="scroll-mt-20 py-20 sm:py-28">
          <Container>
            <h2 className="font-display text-display-md font-bold text-ink">{dict.products.accessories}</h2>
            <p className="mt-3 text-lg text-ink-2">{dict.products.accessoriesText}</p>
            <div className="mt-12">
              <Accessories items={p.accessories} locale={locale} />
            </div>
          </Container>
        </section>
      )}

      {video && (
        <section id="video" className="scroll-mt-40 pb-20 sm:pb-28">
          <Container>
            <h2 className="font-display text-display-md font-bold text-ink">{video.title[locale]}</h2>
            <Reveal className="mt-10" y={50}>
              <LiteYouTube id={video.youtubeId} title={video.title[locale]} playLabel={dict.videos.play} />
            </Reveal>
            <JsonLd data={videoLd({ youtubeId: video.youtubeId, title: video.title[locale], uploadDate: video.uploadDate, description: p.summary })} />
          </Container>
        </section>
      )}

      {p.faq.length > 0 && (
        <section id="faq" className="scroll-mt-40 pb-20 sm:pb-28">
          <Container className="grid grid-cols-1 gap-10 [&>*]:min-w-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 className="font-display text-display-md font-bold text-ink">{dict.products.faq}</h2>
            <Reveal>
              <Faq items={p.faq} />
            </Reveal>
          </Container>
          <JsonLd data={faqLd(p.faq)} />
        </section>
      )}

      </div>

      <section className="no-print border-y border-line bg-elev py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-display-md max-w-xl font-bold text-balance text-ink">{dict.home.lineTitle}</h2>
            <ButtonLink href={href(locale, "products")} variant="secondary">
              {dict.nav.allProducts}
            </ButtonLink>
          </div>
          <div className="mt-12">
            <LinePosition steps={line.map((x) => ({ href: href(locale, "products", x.slug), name: x.name, cover: x.cover, alt: x.imageAlt, current: x.slug === p.slug }))} />
          </div>
        </Container>
      </section>

      <div className="no-print pt-20 sm:pt-28">
        <CtaBand locale={locale} dict={dict} phone={settings.phoneOffice} email={settings.email} quoteHref={quoteHref} title={`${dict.products.quoteTitle} ${p.name}`} text={dict.products.quoteText} />
      </div>

      <JsonLd data={productLd(p, locale, dict)} />
      <PageLd type="ItemPage" locale={locale} route="products" slug={p.slug} title={p.seoTitle} description={p.seoDescription} image={p.cover} />
    </>
  );
}
