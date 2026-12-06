# General Testere — Durum Raporu (2026-12-02)

## Yapılanlar
- 6 ürün × 4 dil (EN/TR/RU/AR) — eski sitedeki tüm görseller, teknik veriler, aksesuarlar taşındı
- 40 referans, 3 haber, 3 YouTube videosu, firma adres/telefonları
- Public site: SSG + ISR, karanlık mod, RTL (Arapça), `prefers-reduced-motion` desteği
- Teklif ve iletişim formları: Zod doğrulama, honeypot, IP başına 10 dk'da 5 istek sınırı, DB'ye kayıt, opsiyonel SMTP bildirimi
- Admin paneli: giriş (argon2 + oturum tablosu + giriş deneme sınırı), dashboard, talepler, ürünler, haberler, referanslar, ayarlar, görsel yükleme (tür + boyut + sihirli bayt kontrolü)
- GTM: yalnızca Ayarlar'da kimlik girilirse yüklenir; Consent Mode v2 varsayılan **reddedilmiş**, çerez bandı 4 dilde
- Tarayıcı QA (yerel DB ile): 4 dil, RTL, karanlık mod, 360px taşma, eski URL yönlendirmeleri, teklif formu → panel akışı
- Neon veritabanı (2026-12-02): migration + içerik (6 ürün, 24 çeviri, 40 referans, 3 haber) + yönetici hesabı
- Tasarım turu (2026-12-02): müşteri logosu vektöre çizildi (`public/brand/logo.svg`), ana renk #004b96, testere diski hero'su, yeni buton sistemi (`ui/primitives.tsx`), SVG bayraklar (`public/flags`), yeni Hakkımızda ve ürün detay sayfaları; 76 adres 360 + 1280px'te taşmasız
- Panel Neon üzerinde uçtan uca denendi: giriş, görsel yükleme, ürün/haber/referans/ayar kaydetme; QA kayıtları silindi
- Paylaşım görselleri (2026-12-03): 76 sayfanın her biri için ayrı 1200×630 ekran görüntüsü (`public/og`). İçerik/tasarım değişince: site açıkken `npm run og -- http://localhost:3540`, ardından `npm run build`. Canlı build öncesi `NEXT_PUBLIC_SITE_URL` gerçek alan adı olmalı (OG/canonical adresleri build sırasında gömülür)
- SEO title/description tüm sayfalarda; WebPage/AboutPage/ContactPage/CollectionPage/ItemPage şemaları (`site/page-ld.tsx`)
- `favicon.ico` logodaki G ve T harfleriyle üretildi
- Kontroller: `tsc` temiz, `eslint` 0 sorun, `next build` başarılı

## Doğrulanmadı
- SMTP gerçek sunucu ile denenmedi.

## Müşteriden beklenenler
| # | Konu | Not |
|---|---|---|
| 1 | Neon veritabanı | ✅ Kuruldu; pooler kapalı, iki değişken de direct host. Canlıya çıkmadan şifre yenilenmeli (sohbette paylaşıldı) |
| 2 | WhatsApp numarası | Şimdilik fabrika mobil hattı (+90 538 595 79 25) — onay gerekli, Ayarlar'dan değişir |
| 3 | Karkas testeresi teknik verisi | Eski EN sayfasında farklı (ihale tipi) değerler vardı (4 kW, 70 kg, 3230 mm); TR sayfadaki değerler kullanıldı — doğrulanmalı |
| 4 | "Çeyrekleme makası" | Eski metin pistonlu testere anlatıyor, görseller makas gösteriyor; "Quartering Cutter" olarak adlandırıldı — doğrulanmalı |
| 5 | Posta kodu, çalışma saatleri, yanıt süresi | Doğrulanamadığı için sitede yok |
| 6 | RU / AR metinleri | Ana dil konuşan biri tarafından okunmalı |
| 7 | Video yükleme tarihleri | Kapak görselinden yaklaşık (2019-10-28) — VideoObject şemasında kullanılıyor |
| 8 | SMTP bilgileri | Form bildirim e-postası için (opsiyonel) |
| 9 | Ürün görselleri | Mevcutlar düşük çözünürlüklü render; yüksek çözünürlüklü/fotoğraf varsa panelden yüklenebilir |
| 11 | Logo vektörü | Eldeki dosya 271×96 px; orijinal AI/SVG/PDF varsa gönderilirse birebir o kullanılır |
| 10 | Canlı sunucu / domain | Yükleme klasörü kalıcı diskte olmalı (`UPLOAD_DIR`) |

## Yerel geliştirme
- `.env` artık **Neon**'a bağlı: yerel panel ve form kayıtları oraya yazılır
- Eski yerel PostgreSQL: `127.0.0.1:55440`, veri `./.localdb`; ayarları `.env.local-pg.bak` (git dışı)
- `npm run dev` → http://localhost:3540 · Panel: `/admin` (hesap: `admin@generaltestere.com`, şifre `.admin-credentials.local` dosyasında)
- Panel yüklemeleri: `./storage/uploads` → `/uploads/...` route'u ile servis edilir
