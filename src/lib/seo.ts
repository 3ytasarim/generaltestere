import type { Metadata } from "next";
import ogManifest from "@/content/og-manifest.json";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, href, type Locale, type RouteKey } from "@/lib/i18n/config";

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://www.generaltestere.com").replace(/\/$/, "");
}

export const abs = (path: string) => (path.startsWith("http") ? path : `${siteUrl()}${path.startsWith("/") ? "" : "/"}${path}`);

export const ogFile = (path: string) => `/og/${path === "/" ? "home" : path.slice(1).replace(/\//g, "-")}.jpg`;

/** Sayfanın paylaşım görseli: `npm run og` ile alınan ekran görüntüsü; yoksa kapak, o da yoksa genel görsel. */
export function shareImage(path: string, fallback?: string): { url: string; width?: number; height?: number; type?: string } {
  const hash = (ogManifest as Record<string, string>)[path];
  if (hash) return { url: `${ogFile(path)}?v=${hash}`, width: 1200, height: 630, type: "image/jpeg" };
  return { url: fallback ?? "/og.jpg" };
}

/** Her dil için yolu üretir. slugs verilirse (ürün/haber) dile özgü slug kullanılır; o dilde yoksa o dil atlanır. */
export function localizedPaths(route?: RouteKey, slugs?: Partial<Record<Locale, string>>): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const l of LOCALES) {
    if (slugs && !slugs[l]) continue;
    out[l] = href(l, route, slugs?.[l]);
  }
  return out;
}

type BuildArgs = {
  locale: Locale;
  title: string;
  description: string;
  route?: RouteKey;
  slugs?: Partial<Record<Locale, string>>;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  absoluteTitle?: boolean;
};

export function buildMetadata(a: BuildArgs): Metadata {
  const paths = localizedPaths(a.route, a.slugs);
  const self = paths[a.locale] ?? href(a.locale, a.route);
  const languages: Record<string, string> = {};
  for (const [l, p] of Object.entries(paths)) languages[LOCALE_META[l as Locale].hreflang] = abs(p!);
  if (paths[DEFAULT_LOCALE]) languages["x-default"] = abs(paths[DEFAULT_LOCALE]!);
  const image = shareImage(self, a.image);
  return {
    title: a.absoluteTitle ? { absolute: a.title } : a.title,
    description: a.description,
    alternates: { canonical: abs(self), languages },
    openGraph: {
      type: a.type ?? "website",
      url: abs(self),
      siteName: "General Testere",
      title: a.title,
      description: a.description,
      locale: LOCALE_META[a.locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== a.locale && paths[l]).map((l) => LOCALE_META[l].ogLocale),
      images: [{ ...image, url: abs(image.url), alt: a.imageAlt ?? a.title }],
      ...(a.publishedTime ? { publishedTime: a.publishedTime } : {}),
      ...(a.modifiedTime ? { modifiedTime: a.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: [{ url: abs(image.url), alt: a.imageAlt ?? a.title }] },
  };
}
