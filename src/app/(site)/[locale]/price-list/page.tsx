import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getProducts } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { waHref } from "@/content/company";
import { PageHero } from "@/components/site/page-hero";
import { ButtonLink, Container, WhatsAppButton } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "price-list", title: dict.price.seoTitle, description: dict.price.seoDescription });
}

export default async function PriceListPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const [products, settings] = await Promise.all([getProducts(locale), getSettings()]);
  return (
    <>
      <PageHero
        title={dict.price.title}
        lead={dict.price.lead}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.priceList, path: href(locale, "price-list") },
        ]}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="relative overflow-x-auto rounded-[28px] border border-line bg-surface">
              <table className="w-full min-w-[860px] text-[15px]">
                <caption className="sr-only">{dict.price.title}</caption>
                <thead>
                  <tr className="border-b border-line bg-surface-2/60 text-xs uppercase tracking-wider text-ink-3">
                    <th scope="col" className="px-6 py-4 text-start font-semibold">{dict.price.product}</th>
                    <th scope="col" className="px-6 py-4 text-start font-semibold">{dict.price.code}</th>
                    <th scope="col" className="px-6 py-4 text-start font-semibold">{dict.price.price}</th>
                    <th scope="col" className="px-6 py-4"><span className="sr-only">{dict.common.requestQuote}</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {products.map((p) => (
                    <tr key={p.slug} className="transition hover:bg-surface-2/50">
                      <th scope="row" className="px-6 py-4 text-start">
                        <Link href={href(locale, "products", p.slug)} className="group flex items-center gap-4">
                          <span className="studio relative h-14 w-20 shrink-0 overflow-hidden rounded-xl">
                            <Image src={p.cover} alt={p.imageAlt} fill sizes="80px" className="render object-contain p-1" />
                          </span>
                          <span className="font-semibold text-ink group-hover:text-brand">{p.name}</span>
                        </Link>
                      </th>
                      <td className="px-6 py-4 font-semibold text-accent">{p.modelCode}</td>
                      <td className="px-6 py-4 text-ink-3">{dict.price.onRequest}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <ButtonLink size="sm" href={`${href(locale, "quote")}?product=${encodeURIComponent(p.key)}`}>
                            {dict.price.ask}
                          </ButtonLink>
                          <WhatsAppButton size="sm" href={waHref(settings.whatsapp, `${dict.price.ask}: ${p.name} (${p.modelCode})`)} label={`${dict.common.whatsapp}: ${p.name}`}>
                            {dict.common.whatsapp}
                          </WhatsAppButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </section>
      <PageLd type="CollectionPage" locale={locale} route="price-list" title={dict.price.seoTitle} description={dict.price.seoDescription} itemList={products.map((p) => ({ name: `${p.name} ${p.modelCode}`, path: href(locale, "products", p.slug) }))} />
    </>
  );
}
