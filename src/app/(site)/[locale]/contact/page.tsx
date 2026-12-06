import type { Metadata } from "next";
import { Factory, Mail, MapPin, Phone, Wrench } from "lucide-react";
import { href } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getSettings } from "@/lib/settings";
import { PageLd } from "@/components/site/page-ld";
import { buildMetadata } from "@/lib/seo";
import { formLabels } from "@/lib/form-labels";
import { COMPANY, telHref } from "@/content/company";
import { PageHero } from "@/components/site/page-hero";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { InquiryForm } from "@/components/forms/inquiry-form";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return buildMetadata({ locale, route: "contact", title: dict.contact.seoTitle, description: dict.contact.seoDescription });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const s = await getSettings();
  const c = dict.contact;
  const phones = [
    { icon: Phone, label: c.office, v: s.phoneOffice },
    { icon: Factory, label: c.factory, v: s.phoneFactory },
    { icon: Wrench, label: c.production, v: s.phoneProduction },
  ];
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        breadcrumbLabel={dict.common.breadcrumb}
        crumbs={[
          { name: dict.common.home, path: href(locale) },
          { name: dict.nav.contact, path: href(locale, "contact") },
        ]}
      />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal className="space-y-4">
            <div className="rounded-[28px] border border-line bg-surface p-7">
              <h2 className="font-display text-xl font-bold text-ink">{c.headOffice}</h2>
              <address className="mt-4 flex gap-3 not-italic text-ink-2">
                <MapPin className="mt-1 size-5 shrink-0 text-brand" />
                <span>
                  {s.addressStreet}
                  <br />
                  {s.addressLocality} / {s.addressRegion}, {COMPANY.address.countryName}
                </span>
              </address>
              <div className="mt-5">
                <ButtonLink href={COMPANY.mapsUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                  {c.directions}
                </ButtonLink>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {phones.map((p) => (
                <a key={p.v} href={telHref(p.v)} className="group flex items-center gap-4 rounded-[22px] border border-line bg-surface p-5 transition hover:border-brand/40 hover:shadow-[var(--shadow-md)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-brand-ink">
                    <p.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-ink-3">{p.label}</span>
                    <span className="block font-semibold text-ink" dir="ltr">
                      {p.v}
                    </span>
                  </span>
                </a>
              ))}
              <a href={`mailto:${s.email}`} className="group flex items-center gap-4 rounded-[22px] border border-line bg-surface p-5 transition hover:border-brand/40 hover:shadow-[var(--shadow-md)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-brand-ink">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-ink-3">{c.email}</span>
                  <span className="block font-semibold text-ink">{s.email}</span>
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[32px] border border-line bg-surface p-6 shadow-[var(--shadow-md)] sm:p-10">
              <h2 className="font-display text-2xl font-bold text-ink">{c.formTitle}</h2>
              <div className="mt-6">
                <InquiryForm type="CONTACT" locale={locale} labels={formLabels(dict)} privacyHref={href(locale, "privacy")} />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
      <PageLd type="ContactPage" locale={locale} route="contact" title={dict.contact.seoTitle} description={dict.contact.seoDescription} />
    </>
  );
}
