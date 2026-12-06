import type { Metadata } from "next";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getProducts } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { itemListLd } from "@/lib/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { Container, JsonLd } from "@/components/ui/primitives";
import { ProductGrid } from "@/components/product/product-grid";
import { CompareTable, CtaBand } from "@/components/home/blocks";
import { Reveal } from "@/components/ui/motion";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "products", title: dict.products.seoTitle, description: dict.products.seoDescription });
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const [products, settings] = await Promise.all([getProducts(locale), getSettings()]);
  return (
    <>
      <PageHero
        title={dict.products.title}
        lead={dict.products.intro}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.products, path: href(locale, "products") },
        ]}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <ProductGrid
            allLabel={dict.products.filterAll}
            cards={products.map((p) => ({
              href: href(locale, "products", p.slug),
              name: p.name,
              tagline: p.tagline,
              modelCode: p.modelCode,
              drive: dict.drive[p.drive],
              driveKey: p.drive,
              cover: p.cover,
              alt: p.imageAlt,
            }))}
          />
          <div className="mt-24">
            <h2 className="font-display text-display-md font-bold text-ink">{dict.home.compareTitle}</h2>
            <Reveal>
              <CompareTable products={products} locale={locale} dict={dict} />
            </Reveal>
          </div>
        </Container>
      </section>
      <CtaBand locale={locale} dict={dict} phone={settings.phoneOffice} email={settings.email} />
      <JsonLd data={itemListLd(products, locale)} />
      <PageLd type="CollectionPage" locale={locale} route="products" title={dict.products.seoTitle} description={dict.products.seoDescription} />
    </>
  );
}
