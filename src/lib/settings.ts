import "server-only";
import { cache } from "react";
import { prisma, hasDatabase } from "@/lib/db";
import { COMPANY } from "@/content/company";

/** Panelden düzenlenebilen firma ayarları; boş olan alan COMPANY varsayılanına düşer. */
export type SiteSettings = {
  email: string;
  phoneOffice: string;
  phoneFactory: string;
  phoneProduction: string;
  whatsapp: string;
  addressStreet: string;
  addressLocality: string;
  addressRegion: string;
  gtmId: string;
};

export const SETTING_KEYS: (keyof SiteSettings)[] = [
  "email",
  "phoneOffice",
  "phoneFactory",
  "phoneProduction",
  "whatsapp",
  "addressStreet",
  "addressLocality",
  "addressRegion",
  "gtmId",
];

export const DEFAULT_SETTINGS: SiteSettings = {
  email: COMPANY.email,
  phoneOffice: COMPANY.phones.office,
  phoneFactory: COMPANY.phones.factory,
  phoneProduction: COMPANY.phones.production,
  whatsapp: COMPANY.whatsapp,
  addressStreet: COMPANY.address.street,
  addressLocality: COMPANY.address.locality,
  addressRegion: COMPANY.address.region,
  gtmId: "",
};

export const getSettings = cache(async (): Promise<SiteSettings> => {
  if (!hasDatabase) return DEFAULT_SETTINGS;
  try {
    const rows = await prisma.siteSetting.findMany();
    const merged = { ...DEFAULT_SETTINGS };
    for (const r of rows) {
      if ((SETTING_KEYS as string[]).includes(r.key) && r.value.trim()) {
        merged[r.key as keyof SiteSettings] = r.value.trim();
      }
    }
    return merged;
  } catch (err) {
    console.error("[settings] okunamadı, varsayılanlar kullanılıyor", err);
    return DEFAULT_SETTINGS;
  }
});
