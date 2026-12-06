import type { Metadata } from "next";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/primitives";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "privacy", title: dict.privacy.title, description: dict.privacy.seoDescription });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  return (
    <>
      <PageHero
        title={dict.privacy.title}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.privacy.title, path: href(locale, "privacy") },
        ]}
      />
      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink-2">
          {dict.privacy.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Container>
      </section>
      <PageLd type="WebPage" locale={locale} route="privacy" title={dict.privacy.title} description={dict.privacy.seoDescription} />
    </>
  );
}
