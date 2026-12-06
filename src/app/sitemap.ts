import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, href, type Locale, type RouteKey } from "@/lib/i18n/config";
import { getNews, getProducts } from "@/lib/data";
import { abs, localizedPaths } from "@/lib/seo";

export const revalidate = 3600;

function langs(paths: Partial<Record<Locale, string>>) {
  const out: Record<string, string> = {};
  for (const [l, p] of Object.entries(paths)) out[LOCALE_META[l as Locale].hreflang] = abs(p!);
  if (paths[DEFAULT_LOCALE]) out["x-default"] = abs(paths[DEFAULT_LOCALE]!);
  return out;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const statics: { route?: RouteKey; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { priority: 1, freq: "weekly" },
    { route: "products", priority: 0.9, freq: "weekly" },
    { route: "price-list", priority: 0.8, freq: "monthly" },
    { route: "quote", priority: 0.7, freq: "yearly" },
    { route: "about", priority: 0.6, freq: "yearly" },
    { route: "references", priority: 0.6, freq: "monthly" },
    { route: "videos", priority: 0.5, freq: "monthly" },
    { route: "news", priority: 0.5, freq: "monthly" },
    { route: "contact", priority: 0.6, freq: "yearly" },
    { route: "privacy", priority: 0.2, freq: "yearly" },
  ];
  for (const s of statics) {
    const paths = localizedPaths(s.route);
    for (const l of LOCALES) {
      entries.push({ url: abs(href(l, s.route)), changeFrequency: s.freq, priority: s.priority, alternates: { languages: langs(paths) } });
    }
  }

  const productsByLocale = await Promise.all(LOCALES.map((l) => getProducts(l)));
  LOCALES.forEach((l, i) => {
    for (const p of productsByLocale[i]) {
      entries.push({
        url: abs(href(l, "products", p.slug)),
        lastModified: p.updatedAt,
        changeFrequency: "monthly",
        priority: 0.9,
        alternates: { languages: langs(localizedPaths("products", p.slugs)) },
        images: [p.cover, ...p.gallery].map((img) => abs(img)),
      });
    }
  });

  const newsByLocale = await Promise.all(LOCALES.map((l) => getNews(l)));
  LOCALES.forEach((l, i) => {
    for (const n of newsByLocale[i]) {
      entries.push({
        url: abs(href(l, "news", n.slug)),
        lastModified: n.updatedAt,
        changeFrequency: "yearly",
        priority: 0.4,
        alternates: { languages: langs(localizedPaths("news", n.slugs)) },
        images: [abs(n.cover)],
      });
    }
  });
  return entries;
}
