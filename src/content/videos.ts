import type { Localized } from "./types";

/** Eski /slaughterhouse-video/ sayfasındaki YouTube videoları (Mezbaha Teknolojileri kanalı). */
export const VIDEOS: { youtubeId: string; productKey: string; title: Localized; uploadDate: string }[] = [
  {
    youtubeId: "5ekglaZXjlk",
    productKey: "carcass-splitting-saw",
    title: { en: "Carcass splitting saw in operation", tr: "Karkas bölme testeresi çalışırken", ru: "Пила для распиловки туш в работе", ar: "منشار شطر الذبائح أثناء التشغيل" },
    uploadDate: "2019-10-28",
  },
  {
    youtubeId: "asN0q3RX1bs",
    productKey: "brisket-saw",
    title: { en: "Brisket saw in operation", tr: "Döş açma testeresi çalışırken", ru: "Пила для грудины в работе", ar: "منشار فتح الصدر أثناء التشغيل" },
    uploadDate: "2019-10-28",
  },
  {
    youtubeId: "hU9TOu9rO6Y",
    productKey: "leg-cutter",
    title: { en: "Leg and horn cutter in operation", tr: "Ayak ve boynuz kesme makası çalışırken", ru: "Ножницы для ног и рогов в работе", ar: "مقص الأرجل والقرون أثناء التشغيل" },
    uploadDate: "2019-10-28",
  },
];
