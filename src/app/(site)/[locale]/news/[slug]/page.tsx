import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getNews, getNewsBySlug, getProducts } from "@/lib/data";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata, localizedPaths } from "@/lib/seo";
import { articleLd } from "@/lib/json-ld";
import { formatDate } from "@/lib/format";
import { PageHero } from "@/components/site/page-hero";
import { RegisterAlternates } from "@/components/site/alternates";
import { ButtonLink, Container, JsonLd } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

export const revalidate = 3600;

export async function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) for (const n of await getNews(locale)) out.push({ locale, slug: n.slug });
  return out;
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await resolveLocale(params);
  const { slug } = await params;
  const n = await getNewsBySlug(locale, decodeURIComponent(slug));
  if (!n) return {};
  return buildMetadata({
    locale,
    route: "news",
    slugs: n.slugs,
    title: n.seoTitle,
    absoluteTitle: true,
    description: n.seoDescription,
    image: n.cover,
    type: "article",
    publishedTime: n.publishedAt,
    modifiedTime: n.updatedAt,
  });
}

export default async function NewsPostPage({ params }: Props) {
  const { locale, dict } = await resolveLocale(params);
  const { slug } = await params;
  const [n, all, products] = await Promise.all([getNewsBySlug(locale, decodeURIComponent(slug)), getNews(locale), getProducts(locale)]);
  if (!n) notFound();
  const others = all.filter((x) => x.slug !== n.slug);
  return (
    <>
      <RegisterAlternates paths={localizedPaths("news", n.slugs)} />
      <PageHero
        title={n.title}
        lead={n.excerpt}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.news, path: href(locale, "news") },
          { name: n.title, path: href(locale, "news", n.slug) },
        ]}
      >
        <p className="mt-6 text-sm text-white/60">
          {dict.common.published}: <time dateTime={n.publishedAt}>{formatDate(n.publishedAt, locale)}</time>
        </p>
      </PageHero>
      <section className="py-14 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <article>
            <Reveal>
              <div className="relative aspect-[9/4] overflow-hidden rounded-[28px] border border-line bg-surface-2">
                <Image src={n.cover} alt={n.title} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <div className="mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-ink-2">
              {n.body.split(/\n{2,}/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href={href(locale, "products")} variant="secondary">
                {dict.nav.allProducts}
              </ButtonLink>
            </div>
          </article>
          <aside className="space-y-8">
            {others.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-3">{dict.news.recent}</h2>
                <ul className="mt-4 space-y-3">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={href(locale, "news", o.slug)} className="group flex gap-3 rounded-2xl p-2 transition hover:bg-surface">
                        <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                          <Image src={o.cover} alt={o.title} fill sizes="96px" className="object-cover" />
                        </span>
                        <span className="text-sm font-semibold leading-snug text-ink group-hover:text-brand">{o.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-3">{dict.nav.products}</h2>
              <ul className="mt-4 space-y-1">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link href={href(locale, "products", p.slug)} className="flex min-h-10 items-center justify-between gap-3 rounded-xl px-3 text-sm text-ink-2 hover:bg-surface hover:text-brand">
                      {p.name}
                      <span className="text-xs text-accent">{p.modelCode}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
      <JsonLd data={articleLd(n, locale)} />
      <PageLd type="WebPage" locale={locale} route="news" slug={n.slug} title={n.seoTitle} description={n.seoDescription} image={n.cover} />
    </>
  );
}
