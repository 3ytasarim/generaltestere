import { cutoutFor } from "@/lib/cutout";
import type { Metadata, Viewport } from "next";
import { Inter, Manrope, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../../globals.css";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { getProducts } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { siteUrl } from "@/lib/seo";
import { organizationLd, websiteLd } from "@/lib/json-ld";
import { waHref } from "@/content/company";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { AlternatesProvider } from "@/components/site/alternates";
import { ScrollProgress, SmoothScroll, WhatsAppFab } from "@/components/site/chrome";
import { JsonLd } from "@/components/ui/primitives";
import { Analytics } from "@/components/site/analytics";

const body = Inter({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body", display: "swap" });
const display = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-display-face", display: "swap", weight: ["500", "600", "700", "800"] });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic", display: "swap", weight: ["400", "500", "600", "700"], preload: false });

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { dict } = await resolveLocale(params);
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: dict.meta.siteTitle, template: "%s | General Testere" },
    description: dict.meta.siteDescription,
    applicationName: "General Testere",
    authors: [{ name: "General Testere" }],
    creator: "General Testere",
    publisher: "General Testere",
    formatDetection: { telephone: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/brand/apple-icon.png" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#06080c" },
  ],
  width: "device-width",
  initialScale: 1,
};

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('gt-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const [products, settings] = await Promise.all([getProducts(locale), getSettings()]);
  const meta = LOCALE_META[locale];

  return (
    <html lang={meta.hreflang} dir={meta.dir} className={`${body.variable} ${display.variable} ${locale === "ar" ? arabic.variable : ""}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM summary" />
      </head>
      <body className="min-h-dvh">
        <a href="#main" className="skip-link">
          {dict.nav.skip}
        </a>
        <AlternatesProvider>
          <ScrollProgress />
          <SmoothScroll />
          <Header
            locale={locale}
            phone={settings.phoneOffice}
            email={settings.email}
            location={`${settings.addressLocality} / ${settings.addressRegion}`}
            whatsapp={{ href: waHref(settings.whatsapp), label: dict.common.whatsapp }}
            labels={{
              products: dict.nav.products,
              about: dict.nav.about,
              references: dict.nav.references,
              videos: dict.nav.videos,
              priceList: dict.nav.priceList,
              news: dict.nav.news,
              contact: dict.nav.contact,
              quote: dict.nav.quote,
              allProducts: dict.nav.allProducts,
              menu: dict.nav.menu,
              close: dict.nav.close,
              language: dict.nav.language,
              theme: dict.nav.theme,
            }}
            products={products.map((p) => ({ slug: p.slug, name: p.name, modelCode: p.modelCode, cover: p.cover, cutout: cutoutFor(p.cover), tagline: p.tagline }))}
          />
          <main id="main">{children}</main>
          <Footer locale={locale} dict={dict} settings={settings} products={products.map((p) => ({ slug: p.slug, name: p.name }))} />
          <WhatsAppFab href={waHref(settings.whatsapp)} label={dict.common.whatsapp} />
        </AlternatesProvider>
        <JsonLd data={organizationLd(settings, locale, dict)} />
        <JsonLd data={websiteLd()} />
        {/^GTM-[A-Z0-9]{4,10}$/.test(settings.gtmId) && <Analytics gtmId={settings.gtmId} locale={locale} />}
      </body>
    </html>
  );
}
