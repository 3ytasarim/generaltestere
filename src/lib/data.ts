import "server-only";
import { cache } from "react";
import { prisma, hasDatabase } from "@/lib/db";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { PRODUCTS } from "@/content/products";
import { NEWS } from "@/content/news";
import { REFERENCES } from "@/content/references";
import type { Accessory, Drive, NewsView, ProductView, ReferenceView, SpecGroup } from "@/content/types";

/**
 * Public veri katmanı. Veritabanı varsa oradan okur; DATABASE_URL yoksa ya da sorgu hata verirse
 * src/content/* seed verisine düşer (site her koşulda yayında kalır).
 */

const SEED_DATE = "2026-12-01T00:00:00.000Z";

async function withFallback<T>(label: string, fromDb: () => Promise<T>, fromSeed: () => T): Promise<T> {
  if (!hasDatabase) return fromSeed();
  try {
    return await fromDb();
  } catch (err) {
    console.error(`[data] ${label}: veritabanı okunamadı, seed kullanılıyor`, err);
    return fromSeed();
  }
}

/* ───────────── Ürünler ───────────── */

function seedProducts(locale: Locale): ProductView[] {
  return [...PRODUCTS]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((p) => {
      const t = p.i18n[locale];
      return {
        id: p.key,
        key: p.key,
        modelCode: p.modelCode,
        drive: p.drive,
        sortOrder: p.sortOrder,
        lineStep: p.lineStep,
        cover: p.cover,
        gallery: p.gallery,
        specs: p.specs,
        accessories: p.accessories,
        updatedAt: SEED_DATE,
        slugs: Object.fromEntries(LOCALES.map((l) => [l, p.i18n[l].slug])),
        ...t,
      };
    });
}

export const getProducts = cache(async (locale: Locale): Promise<ProductView[]> =>
  withFallback(
    "getProducts",
    async () => {
      const rows = await prisma.product.findMany({
        where: { published: true },
        orderBy: { sortOrder: "asc" },
        include: { translations: true },
      });
      return rows
        .map((p) => {
          const t = p.translations.find((x) => x.locale === locale) ?? p.translations.find((x) => x.locale === "en");
          if (!t) return null;
          const view: ProductView = {
            id: p.id,
            key: p.key,
            modelCode: p.modelCode,
            drive: p.drive as Drive,
            sortOrder: p.sortOrder,
            lineStep: p.lineStep,
            cover: p.cover,
            gallery: p.gallery as string[],
            specs: p.specs as SpecGroup[],
            accessories: p.accessories as Accessory[],
            updatedAt: p.updatedAt.toISOString(),
            slugs: Object.fromEntries(p.translations.map((x) => [x.locale, x.slug])),
            slug: t.slug,
            name: t.name,
            tagline: t.tagline,
            summary: t.summary,
            description: t.description,
            features: t.features as string[],
            faq: t.faq as { q: string; a: string }[],
            imageAlt: t.imageAlt,
            seoTitle: t.seoTitle,
            seoDescription: t.seoDescription,
          };
          return view;
        })
        .filter((x): x is ProductView => x !== null);
    },
    () => seedProducts(locale),
  ),
);

export async function getProductBySlug(locale: Locale, slug: string) {
  const all = await getProducts(locale);
  return all.find((p) => p.slug === slug) ?? null;
}

/* ───────────── Haberler ───────────── */

function seedNews(locale: Locale): NewsView[] {
  return [...NEWS]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((n) => ({
      id: n.key,
      key: n.key,
      cover: n.cover,
      publishedAt: n.publishedAt,
      updatedAt: n.publishedAt,
      slugs: Object.fromEntries(LOCALES.map((l) => [l, n.i18n[l].slug])),
      ...n.i18n[locale],
    }));
}

export const getNews = cache(async (locale: Locale): Promise<NewsView[]> =>
  withFallback(
    "getNews",
    async () => {
      const rows = await prisma.newsPost.findMany({
        where: { published: true },
        orderBy: { publishedAt: "desc" },
        include: { translations: true },
      });
      return rows
        .map((n) => {
          const t = n.translations.find((x) => x.locale === locale) ?? n.translations.find((x) => x.locale === "en");
          if (!t) return null;
          const view: NewsView = {
            id: n.id,
            key: n.key,
            cover: n.cover,
            publishedAt: n.publishedAt.toISOString(),
            updatedAt: n.updatedAt.toISOString(),
            slugs: Object.fromEntries(n.translations.map((x) => [x.locale, x.slug])),
            slug: t.slug,
            title: t.title,
            excerpt: t.excerpt,
            body: t.body,
            seoTitle: t.seoTitle,
            seoDescription: t.seoDescription,
          };
          return view;
        })
        .filter((x): x is NewsView => x !== null);
    },
    () => seedNews(locale),
  ),
);

export async function getNewsBySlug(locale: Locale, slug: string) {
  const all = await getNews(locale);
  return all.find((n) => n.slug === slug) ?? null;
}

/* ───────────── Referanslar ───────────── */

export const getReferences = cache(async (): Promise<ReferenceView[]> =>
  withFallback(
    "getReferences",
    async () => {
      const rows = await prisma.reference.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
      return rows.map((r) => ({ id: r.id, name: r.name, city: r.city, country: r.country, kind: r.kind }));
    },
    () => REFERENCES.map((r, i) => ({ id: String(i), name: r.name, city: r.city ?? null, country: r.country, kind: r.kind })),
  ),
);
