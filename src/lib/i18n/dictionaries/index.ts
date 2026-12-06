import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import tr from "./tr";
import ru from "./ru";
import ar from "./ar";

const DICTS: Record<Locale, Dictionary> = { en, tr, ru, ar };

export function getDictionary(locale: Locale): Dictionary {
  return DICTS[locale];
}

export type { Dictionary };
