import "server-only";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries";
import { getSettings } from "@/lib/settings";
import { getContactDictionary } from "./contact";

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<{ locale: Locale; dict: Dictionary }> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, dict: getContactDictionary(locale, await getSettings()) };
}
