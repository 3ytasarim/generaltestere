import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { href, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { SiteSettings } from "@/lib/settings";
import { telHref } from "@/content/company";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./logo";
import { DesignCredit } from "./design-credit";

export function Footer({
  locale,
  dict,
  settings,
  products,
}: {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
  products: { slug: string; name: string }[];
}) {
  const year = new Date().getFullYear();
  const company = [
    { k: "about", l: dict.nav.about },
    { k: "references", l: dict.nav.references },
    { k: "videos", l: dict.nav.videos },
    { k: "price-list", l: dict.nav.priceList },
    { k: "news", l: dict.nav.news },
    { k: "contact", l: dict.nav.contact },
  ] as const;
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-elev">
      <div aria-hidden className="pointer-events-none absolute -top-40 start-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl rtl:translate-x-1/2" />
      <Container className="relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo className="h-10" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-2">{dict.footer.about}</p>
          <p className="mt-3 text-sm font-semibold text-brand">{dict.meta.tagline}</p>
        </div>
        <nav aria-label={dict.footer.products}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-3">{dict.footer.products}</h2>
          <ul className="mt-4 space-y-2.5">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={href(locale, "products", p.slug)} className="text-[15px] text-ink-2 transition hover:text-brand">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={dict.footer.links}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-3">{dict.footer.links}</h2>
          <ul className="mt-4 space-y-2.5">
            {company.map((c) => (
              <li key={c.k}>
                <Link href={href(locale, c.k)} className="text-[15px] text-ink-2 transition hover:text-brand">
                  {c.l}
                </Link>
              </li>
            ))}
            <li>
              <Link href={href(locale, "quote")} className="text-[15px] font-semibold text-brand">
                {dict.nav.quote}
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-3">{dict.footer.contact}</h2>
          <address className="mt-4 space-y-3 text-[15px] not-italic text-ink-2">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
              <span>
                {settings.addressStreet}
                <br />
                {settings.addressLocality} / {settings.addressRegion}
              </span>
            </p>
            {[
              [dict.contact.office, settings.phoneOffice],
              [dict.contact.factory, settings.phoneFactory],
              [dict.contact.production, settings.phoneProduction],
            ].map(([label, phone]) => (
              <p key={phone} className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-brand" />
                <a href={telHref(phone)} className="hover:text-brand" dir="ltr">
                  {phone}
                </a>
                <span className="text-xs text-ink-3">{label}</span>
              </p>
            ))}
            <p className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-brand" />
              <a href={`mailto:${settings.email}`} className="hover:text-brand">
                {settings.email}
              </a>
            </p>
          </address>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="grid grid-cols-1 items-center justify-items-center gap-3 py-5 text-sm text-ink-3 lg:grid-cols-[1fr_auto_1fr]">
          <p className="text-center lg:justify-self-start lg:text-start">
            © {year} General Testere. {dict.footer.rights}
          </p>
          <DesignCredit />
          <Link href={href(locale, "privacy")} className="hover:text-ink lg:justify-self-end">
            {dict.footer.privacy}
          </Link>
        </Container>
      </div>
    </footer>
  );
}
