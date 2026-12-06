import type { Locale } from "@/lib/i18n/config";

export type Localized = Record<Locale, string>;

/** Spec satırı: label bir sözlük anahtarıdır (dict.specs[label]); value düz metin ya da dile göre metin. */
export type SpecRow = { label: string; value: string | Localized };
export type SpecGroup = { title: "main" | "powerUnit"; rows: SpecRow[] };
export type Accessory = { image: string; code?: string; name: Localized; detail: Localized };
export type Drive = "electric" | "hydraulic" | "pneumatic";

export type ProductSeed = {
  key: string;
  modelCode: string;
  drive: Drive;
  sortOrder: number;
  lineStep: number;
  cover: string;
  gallery: string[];
  specs: SpecGroup[];
  accessories: Accessory[];
  i18n: Record<
    Locale,
    {
      slug: string;
      name: string;
      tagline: string;
      summary: string;
      description: string;
      features: string[];
      faq: { q: string; a: string }[];
      imageAlt: string;
      seoTitle: string;
      seoDescription: string;
    }
  >;
};

export type NewsSeed = {
  key: string;
  cover: string;
  publishedAt: string;
  i18n: Record<Locale, { slug: string; title: string; excerpt: string; body: string; seoTitle: string; seoDescription: string }>;
};

export type ReferenceSeed = { name: string; city?: string; country: string; kind: "municipal" | "company" | "public" };

/* ---- Uygulamanın tükettiği (dile çözülmüş) tipler ---- */
export type ProductView = {
  id: string;
  key: string;
  modelCode: string;
  drive: Drive;
  sortOrder: number;
  lineStep: number | null;
  cover: string;
  gallery: string[];
  specs: SpecGroup[];
  accessories: Accessory[];
  updatedAt: string;
  slug: string;
  slugs: Partial<Record<Locale, string>>;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  features: string[];
  faq: { q: string; a: string }[];
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
};

export type NewsView = {
  id: string;
  key: string;
  cover: string;
  publishedAt: string;
  updatedAt: string;
  slug: string;
  slugs: Partial<Record<Locale, string>>;
  title: string;
  excerpt: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
};

export type ReferenceView = { id: string; name: string; city: string | null; country: string; kind: string };
