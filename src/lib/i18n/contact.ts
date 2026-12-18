import { getDictionary, type Dictionary } from "./dictionaries";
import type { Locale } from "./config";

type Contact = { phoneOffice: string; email: string };

const fill = <T,>(v: T, c: Contact): T => {
  if (typeof v === "string") return v.replaceAll("{phone}", c.phoneOffice).replaceAll("{email}", c.email) as T;
  if (Array.isArray(v)) return v.map((x) => fill(x, c)) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x, c)])) as T;
  return v;
};

const memo = new Map<string, Dictionary>();

/** Sözlük metinlerindeki {phone} ve {email} yer tutucularını paneldeki ayarlarla doldurur. */
export function getContactDictionary(locale: Locale, c: Contact): Dictionary {
  const key = `${locale}|${c.phoneOffice}|${c.email}`;
  let d = memo.get(key);
  if (!d) {
    if (memo.size > 32) memo.clear();
    d = fill(getDictionary(locale), c);
    memo.set(key, d);
  }
  return d;
}
