import type { Metadata } from "next";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getReferences } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/primitives";
import { CtaBand } from "@/components/home/blocks";
import { ReferenceExplorer } from "@/components/site/reference-explorer";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "references", title: dict.references.seoTitle, description: dict.references.seoDescription });
}

export default async function ReferencesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const [refs, settings] = await Promise.all([getReferences(), getSettings()]);
  return (
    <>
      <PageHero
        title={dict.references.title}
        lead={dict.references.lead}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.references, path: href(locale, "references") },
        ]}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <ReferenceExplorer refs={refs} kinds={dict.references.kinds} countries={dict.references.countries} />
        </Container>
      </section>
      <CtaBand locale={locale} dict={dict} phone={settings.phoneOffice} email={settings.email} />
      <PageLd type="CollectionPage" locale={locale} route="references" title={dict.references.seoTitle} description={dict.references.seoDescription} itemList={refs.map((x) => ({ name: x.name }))} />
    </>
  );
}
