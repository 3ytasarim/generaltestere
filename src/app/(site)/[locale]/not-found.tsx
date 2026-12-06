import { LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { NotFoundView } from "@/components/site/not-found-view";

/**
 * not-found params almaz; headers() kullanmak tüm [locale] segmentini dinamik yapıp ISR'ı bozar.
 * Bu yüzden 4 dilin yalnızca 404 metinleri istemciye verilir, dil adresten (usePathname) çözülür.
 */
export default function NotFound() {
  const texts = Object.fromEntries(
    LOCALES.map((l) => {
      const d = getDictionary(l);
      return [l, { title: d.notFound.title, text: d.notFound.text, cta: d.notFound.cta, products: d.nav.products }];
    }),
  );
  return <NotFoundView texts={texts} />;
}
