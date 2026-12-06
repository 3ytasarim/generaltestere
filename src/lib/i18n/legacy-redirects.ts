/**
 * Eski generaltestere.com (Marsus CMS) URL'lerinden yeni yapıya 301 haritası.
 * Eski sitede TR öneksiz, EN /en/ altındaydı. Yeni yapıda EN öneksiz, TR /tr/ altında.
 * Anahtarlar sondaki "/" atılmış hâldedir.
 */
export const LEGACY_REDIRECTS: Record<string, string> = {
  // TR sayfalar
  "/anasayfa": "/tr",
  "/hakkimizda": "/tr/hakkimizda",
  "/kurumsal": "/tr/hakkimizda",
  "/mezbaha-sistemleri": "/tr/urunler",
  "/referanslar": "/tr/referanslar",
  "/videolar": "/tr/videolar",
  "/mezbaha-sistemleri-fiyat-listesi": "/tr/fiyat-listesi",
  "/iletisim": "/tr/iletisim",
  "/karkas-bolme-testeresi": "/tr/urunler/karkas-bolme-testeresi",
  "/dos-acma-testeresi": "/tr/urunler/dos-acma-testeresi",
  "/ayak-kesme-makasi": "/tr/urunler/ayak-kesme-makasi",
  "/sersemletme-ekipmani": "/tr/urunler/sersemletme-ekipmani",
  "/boynuz-kesme-makasi": "/tr/urunler/boynuz-kesme-makasi",
  "/ceyrekleme-makasi": "/tr/urunler/ceyrekleme-makasi",
  "/yeni-urunlerimizi-inceleyin": "/tr/haberler/yeni-urunlerimizi-inceleyin",
  "/karkas-bolme-testeresi-uretimine-baslandi": "/tr/haberler/karkas-bolme-testeresi-6-0-slim-line-uretimine-baslandi",
  "/sersemletme-ekipmani-uretimine-baslandi": "/tr/haberler/sersemletme-ekipmani-uretimine-baslandi",
  // EN sayfalar (eski /en/ öneki)
  "/en": "/",
  "/en/about-us": "/about",
  "/en/products": "/products",
  "/en/references": "/references",
  "/en/videos": "/videos",
  "/en/price-list": "/price-list",
  "/en/contact": "/contact",
  "/en/carcass-spliting-saw": "/products/carcass-splitting-saw",
  "/en/breastbone-saw": "/products/brisket-saw",
  "/en/leg-cutting-scissors": "/products/leg-cutter",
  "/en/stunning-equipment": "/products/pneumatic-stunner",
  "/en/shear-for-horns-cutting": "/products/horn-cutter",
  "/en/quartering-cutting": "/products/quartering-cutter",
  "/en/yeni-urunlerimizi-inceleyin": "/news/explore-our-new-products",
  "/en/production-of-carcass-division-saw-was-started": "/news/carcass-splitting-saw-6-0-slim-line-production-started",
  "/en/stimulation-equipment-production-started": "/news/stunning-equipment-production-started",
};
