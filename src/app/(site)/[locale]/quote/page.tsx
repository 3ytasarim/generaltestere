import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getProducts } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { formLabels } from "@/lib/form-labels";
import { telHref } from "@/content/company";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { InquiryForm } from "@/components/forms/inquiry-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "quote", title: dict.quote.seoTitle, description: dict.quote.seoDescription });
}

export default async function QuotePage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ product?: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const [{ product }, products, s] = await Promise.all([searchParams, getProducts(locale), getSettings()]);
  return (
    <>
      <PageHero
        title={dict.quote.title}
        lead={dict.quote.lead}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.quote, path: href(locale, "quote") },
        ]}
      >
        <ol className="mt-8 flex flex-wrap gap-2">
          {dict.quote.steps.map((st, i) => (
            <li key={st} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
              <span className="grid size-6 place-items-center rounded-full bg-white text-xs font-bold text-[#0b1220]">{i + 1}</span>
              {st}
            </li>
          ))}
        </ol>
      </PageHero>
      <section className="py-16 sm:py-24">
        <Container className="max-w-4xl">
          <Reveal>
            <div className="rounded-[32px] border border-line bg-surface p-6 shadow-[var(--shadow-md)] sm:p-10">
              <InquiryForm
                type="QUOTE"
                locale={locale}
                labels={formLabels(dict)}
                privacyHref={href(locale, "privacy")}
                products={products.map((p) => ({ key: p.key, name: p.name, modelCode: p.modelCode }))}
                defaultProducts={product ? [product] : []}
              />
            </div>
          </Reveal>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-3">
            <Phone className="size-4" />
            <a href={telHref(s.phoneOffice)} className="font-semibold text-ink hover:text-brand" dir="ltr">
              {s.phoneOffice}
            </a>
          </p>
        </Container>
      </section>
      <PageLd type="WebPage" locale={locale} route="quote" title={dict.quote.seoTitle} description={dict.quote.seoDescription} />
    </>
  );
}
