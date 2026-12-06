import { JsonLd } from "@/components/ui/primitives";
import { href, LOCALE_META, type Locale, type RouteKey } from "@/lib/i18n/config";
import { ORG_ID, SITE_ID } from "@/lib/json-ld";
import { abs, shareImage } from "@/lib/seo";

/** Sayfa türü şeması (WebPage ve alt türleri); liste sayfalarında ItemList ile birlikte. */
export function PageLd({
  type,
  locale,
  route,
  slug,
  title,
  description,
  image,
  itemList,
}: {
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ItemPage";
  locale: Locale;
  route?: RouteKey;
  slug?: string;
  title: string;
  description: string;
  image?: string;
  itemList?: { name: string; path?: string }[];
}) {
  const path = href(locale, route, slug);
  const url = abs(path);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: LOCALE_META[locale].hreflang,
        isPartOf: { "@id": SITE_ID() },
        publisher: { "@id": ORG_ID() },
        ...(route ? {} : { about: { "@id": ORG_ID() } }),
        ...(type === "AboutPage" || type === "ContactPage" ? { mainEntity: { "@id": ORG_ID() } } : {}),
        ...(type === "ItemPage" ? { mainEntity: { "@id": `${url}#product` } } : {}),
        primaryImageOfPage: { "@type": "ImageObject", url: abs(shareImage(path, image).url) },
        ...(itemList?.length
          ? {
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: itemList.length,
                itemListElement: itemList.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, ...(it.path ? { url: abs(it.path) } : {}) })),
              },
            }
          : {}),
      }}
    />
  );
}
