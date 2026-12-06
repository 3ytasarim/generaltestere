import type { Metadata } from "next";
import Link from "next/link";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getProducts } from "@/lib/data";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { videoLd } from "@/lib/json-ld";
import { VIDEOS } from "@/content/videos";
import { PageHero } from "@/components/site/page-hero";
import { Container, JsonLd } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { LiteYouTube } from "@/components/ui/lite-youtube";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "videos", title: dict.videos.seoTitle, description: dict.videos.seoDescription });
}

export default async function VideosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const products = await getProducts(locale);
  return (
    <>
      <PageHero
        title={dict.videos.title}
        lead={dict.videos.lead}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.videos, path: href(locale, "videos") },
        ]}
      />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 md:grid-cols-2">
          {VIDEOS.map((v, i) => {
            const p = products.find((x) => x.key === v.productKey);
            return (
              <Reveal key={v.youtubeId} delay={(i % 2) * 0.08} className={i === 0 ? "md:col-span-2" : ""}>
                <LiteYouTube id={v.youtubeId} title={v.title[locale]} playLabel={dict.videos.play} />
                {p && (
                  <Link href={href(locale, "products", p.slug)} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
                    {p.name} · {p.modelCode} <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
                  </Link>
                )}
                <JsonLd data={videoLd({ youtubeId: v.youtubeId, title: v.title[locale], uploadDate: v.uploadDate, description: p?.summary ?? v.title[locale] })} />
              </Reveal>
            );
          })}
        </Container>
      </section>
      <PageLd type="CollectionPage" locale={locale} route="videos" title={dict.videos.seoTitle} description={dict.videos.seoDescription} />
    </>
  );
}
