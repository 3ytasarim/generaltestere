import type { Metadata } from "next";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getNews } from "@/lib/data";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { NewsCard } from "@/components/home/blocks";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "news", title: dict.news.seoTitle, description: dict.news.seoDescription });
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const news = await getNews(locale);
  return (
    <>
      <PageHero
        title={dict.news.title}
        lead={dict.news.lead}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.news, path: href(locale, "news") },
        ]}
      />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {news.map((n, i) => (
            <Reveal key={n.slug} delay={(i % 3) * 0.08}>
              <NewsCard n={n} locale={locale} dict={dict} />
            </Reveal>
          ))}
        </Container>
      </section>
      <PageLd type="CollectionPage" locale={locale} route="news" title={dict.news.seoTitle} description={dict.news.seoDescription} itemList={news.map((n) => ({ name: n.title, path: href(locale, "news", n.slug) }))} />
    </>
  );
}
