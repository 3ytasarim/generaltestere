/**
 * İdempotent seed: ürünler, haberler, referanslar (4 dil). Var olan kayıtları ANAHTAR ile günceller,
 * panelde sonradan eklenenlere dokunmaz. Referanslar yalnızca tablo boşsa eklenir.
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { PRODUCTS } from "../src/content/products";
import { NEWS } from "../src/content/news";
import { REFERENCES } from "../src/content/references";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DIRECT_URL ?? process.env.DATABASE_URL }) });
const LOCALES = ["en", "tr", "ru", "ar"] as const;

async function main() {
  for (const p of PRODUCTS) {
    const base = {
      modelCode: p.modelCode,
      drive: p.drive,
      sortOrder: p.sortOrder,
      lineStep: p.lineStep,
      cover: p.cover,
      gallery: p.gallery,
      specs: p.specs,
      accessories: p.accessories,
    };
    const row = await prisma.product.upsert({ where: { key: p.key }, create: { key: p.key, ...base }, update: base });
    for (const l of LOCALES) {
      const t = p.i18n[l];
      const data = { ...t, features: t.features, faq: t.faq };
      await prisma.productTranslation.upsert({
        where: { productId_locale: { productId: row.id, locale: l } },
        create: { productId: row.id, locale: l, ...data },
        update: data,
      });
    }
  }
  for (const n of NEWS) {
    const row = await prisma.newsPost.upsert({
      where: { key: n.key },
      create: { key: n.key, cover: n.cover, publishedAt: new Date(n.publishedAt) },
      update: { cover: n.cover },
    });
    for (const l of LOCALES) {
      const t = n.i18n[l];
      await prisma.newsTranslation.upsert({
        where: { postId_locale: { postId: row.id, locale: l } },
        create: { postId: row.id, locale: l, ...t },
        update: t,
      });
    }
  }
  if ((await prisma.reference.count()) === 0) {
    await prisma.reference.createMany({ data: REFERENCES.map((r, i) => ({ ...r, sortOrder: i })) });
  }
  console.log(`seed ok: ${PRODUCTS.length} ürün, ${NEWS.length} haber, ${await prisma.reference.count()} referans`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
