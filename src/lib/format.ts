import type { Locale } from "@/lib/i18n/config";

const TAGS: Record<Locale, string> = { en: "en-GB", tr: "tr-TR", ru: "ru-RU", ar: "ar" };

export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(TAGS[locale], { year: "numeric", month: "long", day: "numeric" }).format(new Date(iso));
}
