import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ProductView } from "@/content/types";

export type Highlight = { label: string; value: string };

/** Öne çıkarılacak teknik değerler: tahrik hariç, kısa (tek bakışta okunan) satırlar. */
export function specHighlights(p: ProductView, locale: Locale, dict: Dictionary, max = 3): Highlight[] {
  const rows = p.specs.find((g) => g.title === "main")?.rows ?? [];
  return rows
    .filter((r) => r.label !== "drive")
    .map((r) => ({ label: dict.specs[r.label] ?? r.label, value: typeof r.value === "string" ? r.value : r.value[locale] }))
    .filter((r) => r.value && r.value.length <= 16)
    .slice(0, max);
}
