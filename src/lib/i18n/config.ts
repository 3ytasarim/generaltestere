/**
 * Dil yapılandırması.
 * - DEFAULT_LOCALE ("en") URL öneki ALMAZ: /products/carcass-splitting-saw
 * - Diğer diller önekli: /tr/urunler/karkas-bolme-testeresi, /ru/produktsiya/..., /ar/products/...
 * - Uygulama içinde tüm sayfalar src/app/[locale]/<iç-segment> altında yaşar; proxy.ts
 *   herkese açık (yerelleştirilmiş) yolu iç yola yeniden yazar.
 */
export const LOCALES = ["en", "tr", "ru", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<Locale, { label: string; native: string; hreflang: string; dir: "ltr" | "rtl"; ogLocale: string }> = {
  en: { label: "English", native: "English", hreflang: "en", dir: "ltr", ogLocale: "en_US" },
  tr: { label: "Turkish", native: "Türkçe", hreflang: "tr", dir: "ltr", ogLocale: "tr_TR" },
  ru: { label: "Russian", native: "Русский", hreflang: "ru", dir: "ltr", ogLocale: "ru_RU" },
  ar: { label: "Arabic", native: "العربية", hreflang: "ar", dir: "rtl", ogLocale: "ar_AR" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** İç (dosya sistemi) segmentleri. */
export type RouteKey = "products" | "about" | "references" | "videos" | "price-list" | "news" | "contact" | "quote" | "privacy";
export const ROUTE_KEYS: RouteKey[] = ["products", "about", "references", "videos", "price-list", "news", "contact", "quote", "privacy"];

/** Herkese açık (yerelleştirilmiş) segmentler. AR, EN segmentlerini kullanır. */
export const SEGMENTS: Record<Locale, Record<RouteKey, string>> = {
  en: {
    products: "products",
    about: "about",
    references: "references",
    videos: "videos",
    "price-list": "price-list",
    news: "news",
    contact: "contact",
    quote: "request-a-quote",
    privacy: "privacy-policy",
  },
  tr: {
    products: "urunler",
    about: "hakkimizda",
    references: "referanslar",
    videos: "videolar",
    "price-list": "fiyat-listesi",
    news: "haberler",
    contact: "iletisim",
    quote: "teklif-al",
    privacy: "gizlilik-politikasi",
  },
  ru: {
    products: "produktsiya",
    about: "o-kompanii",
    references: "referensy",
    videos: "video",
    "price-list": "prays-list",
    news: "novosti",
    contact: "kontakty",
    quote: "zapros-ceny",
    privacy: "politika-konfidentsialnosti",
  },
  ar: {
    products: "products",
    about: "about",
    references: "references",
    videos: "videos",
    "price-list": "price-list",
    news: "news",
    contact: "contact",
    quote: "request-a-quote",
    privacy: "privacy-policy",
  },
};

export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

/** Herkese açık yol üretir: href("tr", "products", "karkas-bolme-testeresi") → /tr/urunler/karkas-bolme-testeresi */
export function href(locale: Locale, route?: RouteKey, slug?: string): string {
  const base = localePrefix(locale);
  if (!route) return base || "/";
  const seg = SEGMENTS[locale][route];
  return `${base}/${seg}${slug ? `/${slug}` : ""}`;
}

/** Herkese açık yolu çözer → { locale, internalPath } (iç yol "/{locale}/{routeKey}/..." biçimindedir). */
export function resolvePublicPath(pathname: string): { locale: Locale; internalPath: string; known: boolean } {
  const parts = pathname.split("/").filter(Boolean);
  let locale: Locale = DEFAULT_LOCALE;
  if (parts[0] && isLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) {
    locale = parts.shift() as Locale;
  }
  if (parts.length === 0) return { locale, internalPath: `/${locale}`, known: true };
  const seg = parts[0];
  const routeKey = (Object.keys(SEGMENTS[locale]) as RouteKey[]).find((k) => SEGMENTS[locale][k] === seg);
  if (!routeKey) return { locale, internalPath: `/${locale}/${parts.join("/")}`, known: false };
  return { locale, internalPath: `/${locale}/${[routeKey, ...parts.slice(1)].join("/")}`, known: true };
}
