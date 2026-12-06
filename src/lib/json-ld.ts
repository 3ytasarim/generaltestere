import { abs, siteUrl } from "@/lib/seo";
import { LOCALE_META, href, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { NewsView, ProductView } from "@/content/types";
import type { SiteSettings } from "@/lib/settings";
import { COMPANY } from "@/content/company";

export const ORG_ID = () => `${siteUrl()}/#organization`;
export const SITE_ID = () => `${siteUrl()}/#website`;

const specText = (v: string | Record<string, string>, l: Locale) => (typeof v === "string" ? v : v[l]);

export function organizationLd(s: SiteSettings, locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID(),
    name: COMPANY.name,
    alternateName: "General",
    url: siteUrl(),
    logo: abs("/brand/logo.png"),
    image: abs("/og.jpg"),
    description: dict.meta.siteDescription,
    slogan: dict.meta.tagline,
    email: s.email,
    telephone: s.phoneOffice,
    address: {
      "@type": "PostalAddress",
      streetAddress: s.addressStreet,
      addressLocality: s.addressLocality,
      addressRegion: s.addressRegion,
      addressCountry: COMPANY.address.country,
    },
    contactPoint: [
      { "@type": "ContactPoint", telephone: s.phoneOffice, contactType: "sales", availableLanguage: ["Turkish", "English"] },
      { "@type": "ContactPoint", telephone: s.phoneFactory, contactType: "customer service" },
      { "@type": "ContactPoint", telephone: s.phoneProduction, contactType: "technical support" },
    ],
    areaServed: ["TR", "GE", "IQ"],
    knowsAbout: [
      "slaughterhouse equipment",
      "carcass splitting saw",
      "brisket saw",
      "hydraulic leg cutter",
      "hydraulic horn cutter",
      "pneumatic cattle stunner",
      "quartering cutter",
    ],
    brand: { "@type": "Brand", name: "General" },
    inLanguage: LOCALE_META[locale].hreflang,
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID(),
    url: siteUrl(),
    name: "General Testere",
    publisher: { "@id": ORG_ID() },
    inLanguage: ["en", "tr", "ru", "ar"],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function productLd(p: ProductView, locale: Locale, dict: Dictionary) {
  const url = abs(href(locale, "products", p.slug));
  const props = p.specs.flatMap((g) =>
    g.rows.map((r) => ({
      "@type": "PropertyValue",
      name: `${g.title === "powerUnit" ? `${dict.specs.powerUnit} — ` : ""}${dict.specs[r.label] ?? r.label}`,
      value: specText(r.value, locale),
    })),
  );
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${p.name} ${p.modelCode}`,
    model: p.modelCode,
    sku: p.modelCode.replace(/\s+/g, "-").toUpperCase(),
    description: p.description,
    url,
    image: [p.cover, ...p.gallery].map((i) => abs(i)),
    brand: { "@type": "Brand", name: "General" },
    manufacturer: { "@id": ORG_ID() },
    category: "Slaughterhouse equipment",
    additionalProperty: props,
    inLanguage: LOCALE_META[locale].hreflang,
  };
}

export function itemListLd(products: ProductView[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(href(locale, "products", p.slug)),
      name: `${p.name} ${p.modelCode}`,
    })),
  };
}

export function articleLd(n: NewsView, locale: Locale) {
  const url = abs(href(locale, "news", n.slug));
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${url}#article`,
    headline: n.title,
    description: n.excerpt,
    image: [abs(n.cover)],
    datePublished: n.publishedAt,
    dateModified: n.updatedAt,
    inLanguage: LOCALE_META[locale].hreflang,
    mainEntityOfPage: url,
    author: { "@id": ORG_ID() },
    publisher: { "@id": ORG_ID() },
  };
}

export function videoLd(v: { youtubeId: string; title: string; uploadDate: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`,
    uploadDate: v.uploadDate,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
    publisher: { "@id": ORG_ID() },
  };
}
