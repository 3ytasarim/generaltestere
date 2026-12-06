# General Testere — Proje Planı

## Hedef
generaltestere.com'un (eski, tek dilli PHP tasarım) içeriğini koruyarak modern, animasyonlu, 4 dilli bir kurumsal ürün sitesi + yönetim paneli.

| Konu | Karar |
|---|---|
| Hedef kitle | B2B — belediye mezbahaları, kamu kurumları, özel et entegre tesisleri (TR, Kafkasya, Orta Doğu, BDT) |
| Diller | **EN (ana, öneksiz `/`)**, TR `/tr`, RU `/ru`, AR `/ar` (RTL) |
| Konumlandırma | General markası altında **üretici**; anahtar teslim / kurulum iddiası **yok** |
| Fiyat | Gösterilmez — tüm fiyat noktaları "Teklif İste" formuna gider |
| Birincil CTA | Teklif iste (`/request-a-quote?product=<key>`) |
| İkincil CTA | WhatsApp, telefon |

## Teknoloji
Next.js 16 (App Router, `proxy.ts`) · React 19 · TypeScript strict · Tailwind v4 · framer-motion · Lenis · Prisma 7 + PostgreSQL (Neon) · Zod · argon2.

## Sayfalar (4 dilde)
Ana sayfa · Ürünler · Ürün detay ×6 · Hakkımızda · Referanslar · Videolar · Fiyat listesi (teklif yönlendirme) · Haberler · Haber detay ×3 · İletişim · Teklif iste · Gizlilik politikası · 404.

## Yönetim paneli (`/admin`, TR, cam/aurora tema)
Genel bakış (KPI, 14 günlük grafik, çeviri durumu, son talepler) · Talepler (filtre, arama, durum, iç not, sil) · Ürünler (4 dil sekmeli içerik, SEO alanları + karakter sayacı, kapak/galeri yükleme, teknik özellik JSON) · Haberler (CRUD) · Referanslar (satır içi CRUD) · Ayarlar (NAP, WhatsApp, GTM).

## SEO + GEO
- hreflang (en/tr/ru/ar + x-default), canonical, OG/Twitter her sayfada
- JSON-LD: Organization + LocalBusiness, WebSite, Product (+additionalProperty teknik veriler), FAQPage, BreadcrumbList, ItemList, NewsArticle, VideoObject
- `sitemap.xml` (dil alternatifleri + görseller), `robots.txt` (AI botlarına açık), `llms.txt` + `llms-full.txt`
- Eski URL'ler → 301 haritası (`src/lib/i18n/legacy-redirects.ts`), `/en/*` → öneksiz 301
- Image SEO: dile göre alt metin, açıklayıcı dosya adları, AVIF/WebP, `sizes`
- Tüm public sayfalar SSG + ISR (1 saat); panel kaydı `revalidatePath` ile anında yayınlar

## Fazlar
1. ✅ İçerik çıkarma (ürünler, görseller, teknik veriler, referanslar, haberler, videolar)
2. ✅ İskelet, veri modeli, i18n yönlendirme
3. ✅ Public sayfalar + animasyonlar + SEO/GEO
4. ✅ Admin giriş + panel
5. ✅ Typecheck / lint / production build
6. ✅ Tarayıcıda görsel QA (panel kaydetme/yükleme hariç)
7. ⏳ Neon DB ✅ · canlıya alma (müşteri girdileri: bkz. `RAPOR.md`)
