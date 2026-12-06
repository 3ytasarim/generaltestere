import type { ProductSeed } from "./types";

/**
 * Ürün kataloğu (seed + veritabanı yoksa yedek kaynak).
 * Teknik değerler eski generaltestere.com TR ürün sayfalarından alınmıştır (2026-12-01).
 * Not: Eski EN karkas testeresi sayfası farklı (ihale tipi) değerler içeriyordu; TR değerler esas alındı.
 */
const P = "/media/products";

const threePhase = (v: string, hz: string) => ({
  en: `${v}, 3-phase, ${hz}`,
  tr: `${v}, 3 fazlı, ${hz}`,
  ru: `${v}, 3 фазы, ${hz}`,
  ar: `${v}، ثلاثي الطور، ${hz}`,
});

export const PRODUCTS: ProductSeed[] = [
  /* 1 ─ Karkas Bölme Testeresi */
  {
    key: "carcass-splitting-saw",
    modelCode: "Prosaw 6.0 Slim Line",
    drive: "electric",
    sortOrder: 1,
    lineStep: 5,
    cover: `${P}/carcass-splitting-saw-thumb.jpg`,
    gallery: [1, 2, 3, 4, 5, 6, 7].map((n) => `${P}/carcass-splitting-saw-g${n}.jpg`),
    specs: [
      {
        title: "main",
        rows: [
          { label: "drive", value: { en: "Electric", tr: "Elektrik", ru: "Электрический", ar: "كهربائي" } },
          { label: "motorPower", value: "3 hp (2500 W)" },
          { label: "voltage", value: threePhase("42 V", "50 Hz") },
          { label: "capacity", value: { en: "180 head / hour", tr: "180 baş / saat", ru: "180 голов / час", ar: "180 رأس / ساعة" } },
          { label: "bladeLength", value: "3200 mm" },
          { label: "weight", value: "68 kg" },
        ],
      },
    ],
    accessories: [
      {
        image: `${P}/carcass-splitting-saw-accessory-1.jpg`,
        name: { en: "Spare band saw blade", tr: "Yedek şerit testere", ru: "Запасное ленточное полотно", ar: "شفرة منشار شريطي احتياطية" },
        detail: { en: "Bimetal, 0.5 × 13 × 3229 mm", tr: "Bimetal, 0,5 × 13 × 3229 mm", ru: "Биметалл, 0,5 × 13 × 3229 мм", ar: "ثنائي المعدن، 0.5 × 13 × 3229 مم" },
      },
      {
        image: `${P}/carcass-splitting-saw-accessory-2.jpg`,
        name: { en: "Balancer", tr: "Balanser", ru: "Балансир", ar: "موازن" },
        detail: { en: "55–65 kg, 3 m rope", tr: "55–65 kg, 3 m halat", ru: "55–65 кг, трос 3 м", ar: "55–65 كغ، حبل 3 م" },
      },
    ],
    i18n: {
      en: {
        slug: "carcass-splitting-saw",
        name: "Carcass Splitting Saw",
        tagline: "Slim Line band saw for splitting cattle carcasses",
        summary: "Electric band saw that splits cattle carcasses into two halves, with a water spray system, double trigger and cover sensor.",
        description:
          "The Prosaw 6.0 Slim Line carcass splitting saw is used to divide cattle carcasses down the spine into two halves. A dedicated water spray system keeps the cutting line clean, while the double-trigger system and cover sensor allow the blade to run only during the cut. The stainless body and compact waterproof motor are built for wet slaughter-hall conditions, and the rated capacity is 180 head per hour.",
        features: [
          "Splits cattle carcasses into two halves",
          "Dedicated water spray system at the cutting line",
          "Double trigger and cover sensor — runs only while cutting",
          "Stainless steel body with compact waterproof motor",
          "Rated capacity: 180 head per hour",
        ],
        faq: [
          { q: "What is the capacity of the Prosaw 6.0 carcass splitting saw?", a: "The rated capacity is 180 head of cattle per hour." },
          { q: "What power supply does the carcass splitting saw need?", a: "It runs on 42 V, 3-phase, 50 Hz with a 3 hp (2500 W) motor." },
          { q: "How is operator safety handled?", a: "A double-trigger system and a cover sensor allow the blade to run only during the cutting operation." },
          { q: "Which accessories are recommended?", a: "A spare bimetal band saw blade (0.5 × 13 × 3229 mm) and a 55–65 kg balancer with 3 m rope." },
        ],
        imageAlt: "General Prosaw 6.0 Slim Line carcass splitting band saw for cattle",
        seoTitle: "Carcass Splitting Saw Prosaw 6.0 Slim Line | General Testere",
        seoDescription: "Electric carcass splitting band saw for cattle: 180 head/hour, 3 hp motor, 3200 mm blade, water spray, double trigger and cover sensor. Request a quote.",
      },
      tr: {
        slug: "karkas-bolme-testeresi",
        name: "Karkas Bölme Testeresi",
        tagline: "Büyükbaş karkasları için Slim Line şerit testere",
        summary: "Büyükbaş karkasını ortadan ikiye bölen, su püskürtme sistemi, çift tetik ve kapak sensörü bulunan elektrikli şerit testere.",
        description:
          "Prosaw 6.0 Slim Line karkas bölme testeresi, büyükbaş hayvan karkaslarının omurga hattından ortadan ikiye bölünmesinde kullanılır. Özel su püskürtme sistemi kesim hattını temiz tutar; çift tetik sistemi ve kapak sensörü testerenin yalnızca kesim esnasında çalışmasını sağlar. Komple paslanmaz gövde ve su geçirmez kompakt motor, ıslak kesimhane koşulları için tasarlanmıştır. Kapasite saatte 180 baştır.",
        features: [
          "Büyükbaş karkasını ortadan ikiye böler",
          "Kesim hattında özel su püskürtme sistemi",
          "Çift tetik ve kapak sensörü — yalnızca kesimde çalışır",
          "Komple paslanmaz gövde, su geçirmez kompakt motor",
          "Kapasite: saatte 180 baş",
        ],
        faq: [
          { q: "Prosaw 6.0 karkas bölme testeresinin kapasitesi nedir?", a: "Kapasite saatte 180 büyükbaştır." },
          { q: "Karkas bölme testeresi hangi elektrik beslemesiyle çalışır?", a: "42 V, 3 fazlı, 50 Hz besleme ve 3 hp (2500 W) motorla çalışır." },
          { q: "Operatör güvenliği nasıl sağlanıyor?", a: "Çift tetik sistemi ve kapak sensörü testerenin yalnızca kesim sırasında çalışmasına izin verir." },
          { q: "Hangi aksesuarlar öneriliyor?", a: "Yedek bimetal şerit testere (0,5 × 13 × 3229 mm) ve 3 m halatlı 55–65 kg balanser." },
        ],
        imageAlt: "General Prosaw 6.0 Slim Line büyükbaş karkas bölme şerit testeresi",
        seoTitle: "Karkas Bölme Testeresi Prosaw 6.0 Slim Line | General Testere",
        seoDescription: "Büyükbaş için elektrikli karkas bölme testeresi: saatte 180 baş, 3 hp motor, 3200 mm bıçak, su püskürtme, çift tetik ve kapak sensörü. Teklif alın.",
      },
      ru: {
        slug: "pila-dlya-raspilovki-tush",
        name: "Пила для распиловки туш",
        tagline: "Ленточная пила Slim Line для распиловки туш КРС",
        summary: "Электрическая ленточная пила для распиловки туш КРС на две полутуши, с системой подачи воды, двойным курком и датчиком крышки.",
        description:
          "Пила Prosaw 6.0 Slim Line предназначена для продольной распиловки туш крупного рогатого скота по позвоночнику на две полутуши. Специальная система подачи воды поддерживает чистоту линии реза, а двойной курок и датчик крышки позволяют полотну работать только во время реза. Корпус из нержавеющей стали и компактный влагозащищённый двигатель рассчитаны на влажные условия убойного цеха. Производительность — 180 голов в час.",
        features: [
          "Распиловка туш КРС на две полутуши",
          "Специальная система подачи воды в зону реза",
          "Двойной курок и датчик крышки — работа только во время реза",
          "Корпус из нержавеющей стали, компактный влагозащищённый двигатель",
          "Производительность: 180 голов в час",
        ],
        faq: [
          { q: "Какова производительность пилы Prosaw 6.0?", a: "Номинальная производительность — 180 голов КРС в час." },
          { q: "Какое электропитание требуется?", a: "42 В, 3 фазы, 50 Гц; мощность двигателя 3 л.с. (2500 Вт)." },
          { q: "Как обеспечивается безопасность оператора?", a: "Двойной курок и датчик крышки позволяют полотну работать только во время реза." },
          { q: "Какие аксессуары рекомендуются?", a: "Запасное биметаллическое полотно 0,5 × 13 × 3229 мм и балансир 55–65 кг с тросом 3 м." },
        ],
        imageAlt: "Ленточная пила General Prosaw 6.0 Slim Line для распиловки туш КРС",
        seoTitle: "Пила для распиловки туш Prosaw 6.0 Slim Line | General Testere",
        seoDescription: "Электрическая пила для распиловки туш КРС: 180 голов/час, двигатель 3 л.с., полотно 3200 мм, подача воды, двойной курок. Запросите цену.",
      },
      ar: {
        slug: "carcass-splitting-saw",
        name: "منشار شطر الذبائح",
        tagline: "منشار شريطي Slim Line لشطر ذبائح الأبقار",
        summary: "منشار شريطي كهربائي يشطر ذبائح الأبقار إلى نصفين، مزوّد بنظام رش الماء وزناد مزدوج وحساس للغطاء.",
        description:
          "يُستخدم منشار Prosaw 6.0 Slim Line لشطر ذبائح الأبقار طولياً على امتداد العمود الفقري إلى نصفين. يحافظ نظام رش الماء المخصص على نظافة خط القطع، بينما يسمح نظام الزناد المزدوج وحساس الغطاء بتشغيل الشفرة أثناء القطع فقط. صُمم الهيكل المصنوع من الفولاذ المقاوم للصدأ والمحرك المدمج المقاوم للماء لظروف صالات الذبح الرطبة، وتبلغ الطاقة الإنتاجية 180 رأساً في الساعة.",
        features: [
          "يشطر ذبائح الأبقار إلى نصفين",
          "نظام رش ماء مخصص عند خط القطع",
          "زناد مزدوج وحساس للغطاء — يعمل أثناء القطع فقط",
          "هيكل من الفولاذ المقاوم للصدأ ومحرك مدمج مقاوم للماء",
          "الطاقة الإنتاجية: 180 رأساً في الساعة",
        ],
        faq: [
          { q: "ما الطاقة الإنتاجية لمنشار Prosaw 6.0؟", a: "تبلغ الطاقة الإنتاجية الاسمية 180 رأساً من الأبقار في الساعة." },
          { q: "ما مصدر الطاقة المطلوب؟", a: "يعمل على 42 فولت، ثلاثي الطور، 50 هرتز بمحرك 3 حصان (2500 واط)." },
          { q: "كيف تتم حماية المشغّل؟", a: "يسمح الزناد المزدوج وحساس الغطاء بتشغيل الشفرة أثناء عملية القطع فقط." },
          { q: "ما الملحقات الموصى بها؟", a: "شفرة منشار شريطي احتياطية ثنائية المعدن (0.5 × 13 × 3229 مم) وموازن 55–65 كغ بحبل 3 م." },
        ],
        imageAlt: "منشار General Prosaw 6.0 Slim Line الشريطي لشطر ذبائح الأبقار",
        seoTitle: "منشار شطر الذبائح Prosaw 6.0 Slim Line | General Testere",
        seoDescription: "منشار كهربائي لشطر ذبائح الأبقار: 180 رأساً/ساعة، محرك 3 حصان، شفرة 3200 مم، رش ماء وزناد مزدوج. اطلب عرض سعر.",
      },
    },
  },

  /* 2 ─ Döş Açma Testeresi */
  {
    key: "brisket-saw",
    modelCode: "Brisket 4.0",
    drive: "electric",
    sortOrder: 2,
    lineStep: 4,
    cover: `${P}/brisket-saw-thumb.jpg`,
    gallery: [1, 2, 3].map((n) => `${P}/brisket-saw-g${n}.jpg`),
    specs: [
      {
        title: "main",
        rows: [
          { label: "drive", value: { en: "Electric", tr: "Elektrik", ru: "Электрический", ar: "كهربائي" } },
          { label: "motorPower", value: "1.8 hp" },
          { label: "voltage", value: threePhase("42 V", "50 Hz") },
          { label: "speed", value: { en: "245 m/min", tr: "245 m/dk", ru: "245 м/мин", ar: "245 م/دقيقة" } },
          { label: "bladeLength", value: "300 mm" },
          { label: "weight", value: "30 kg" },
        ],
      },
    ],
    accessories: [
      {
        image: `${P}/brisket-saw-accessory-1.jpg`,
        code: "SDT 125",
        name: { en: "Saw blade", tr: "Testere ucu", ru: "Пильное полотно", ar: "شفرة المنشار" },
        detail: { en: "Special production", tr: "Özel üretim", ru: "Собственное производство", ar: "إنتاج خاص" },
      },
      {
        image: `${P}/brisket-saw-accessory-2.jpg`,
        code: "SDT 1100",
        name: { en: "Cutting support", tr: "Kesme desteği", ru: "Опора для реза", ar: "دعامة القطع" },
        detail: { en: "Special production", tr: "Özel üretim", ru: "Собственное производство", ar: "إنتاج خاص" },
      },
      {
        image: `${P}/brisket-saw-accessory-3.jpg`,
        name: { en: "Balancer", tr: "Balanser", ru: "Балансир", ar: "موازن" },
        detail: { en: "35 kg, 3 m rope", tr: "35 kg, 3 m halat", ru: "35 кг, трос 3 м", ar: "35 كغ، حبل 3 م" },
      },
    ],
    i18n: {
      en: {
        slug: "brisket-saw",
        name: "Brisket Saw",
        tagline: "Compact, balanced saw for opening the breastbone",
        summary: "High-performance electric brisket saw with a balanced drive, fully enclosed 3-phase motor and double-trigger safety.",
        description:
          "The Brisket 4.0 is used to open the breastbone (brisket) of cattle on the slaughter line. Its compact body gives the operator optimum manoeuvrability, the balanced drive system reduces vibration, and the fully enclosed three-phase motor is protected against the wet environment. A double trigger keeps the operator's hands on the handles during every cut.",
        features: [
          "High performance in a compact, manoeuvrable body",
          "Balanced drive system",
          "Fully enclosed 3-phase motor",
          "Double trigger for operator safety",
          "300 mm blade, 30 kg total weight",
        ],
        faq: [
          { q: "What is a brisket saw used for?", a: "It opens the breastbone (brisket) of cattle carcasses on the slaughter line." },
          { q: "What are the main specifications of the Brisket 4.0?", a: "1.8 hp electric motor, 42 V 3-phase 50 Hz, 245 m/min blade speed, 300 mm blade, 30 kg." },
          { q: "Which accessories are available?", a: "SDT 125 saw blade, SDT 1100 cutting support and a 35 kg balancer with 3 m rope." },
        ],
        imageAlt: "General Brisket 4.0 electric brisket saw for cattle breastbone opening",
        seoTitle: "Brisket Saw Brisket 4.0 for Cattle | General Testere",
        seoDescription: "Electric brisket saw for opening cattle breastbone: 1.8 hp, 42 V 3-phase, 300 mm blade, balanced drive, double trigger. Request a quote from General Testere.",
      },
      tr: {
        slug: "dos-acma-testeresi",
        name: "Döş Açma Testeresi",
        tagline: "Döş kemiğini açmak için kompakt ve dengeli testere",
        summary: "Dengeli tahrik sistemi, tamamen kapalı 3 fazlı motoru ve çift tetik güvenliği olan yüksek performanslı elektrikli döş açma testeresi.",
        description:
          "Brisket 4.0, kesim hattında büyükbaş hayvanların döş kemiğinin açılmasında kullanılır. Kompakt gövdesi operatöre optimum manevra kabiliyeti sağlar, dengeli tahrik sistemi titreşimi azaltır ve tamamen kapalı üç fazlı motor ıslak ortama karşı korunur. Çift tetik, her kesimde operatörün ellerini kollarda tutar.",
        features: [
          "Küçük ve manevra kabiliyeti yüksek gövdede yüksek performans",
          "Dengeli tahrik sistemi",
          "Tamamen kapalı 3 fazlı motor",
          "Operatör güvenliği için çift tetik",
          "300 mm bıçak, 30 kg ağırlık",
        ],
        faq: [
          { q: "Döş açma testeresi ne işe yarar?", a: "Kesim hattında büyükbaş karkasların döş kemiğini açmak için kullanılır." },
          { q: "Brisket 4.0'ın temel teknik özellikleri nelerdir?", a: "1,8 hp elektrik motoru, 42 V 3 fazlı 50 Hz, 245 m/dk hız, 300 mm bıçak, 30 kg." },
          { q: "Hangi aksesuarlar mevcut?", a: "SDT 125 testere ucu, SDT 1100 kesme desteği ve 3 m halatlı 35 kg balanser." },
        ],
        imageAlt: "General Brisket 4.0 büyükbaş döş açma testeresi",
        seoTitle: "Döş Açma Testeresi Brisket 4.0 | General Testere",
        seoDescription: "Büyükbaş döş açma testeresi: 1,8 hp, 42 V 3 fazlı, 300 mm bıçak, dengeli tahrik ve çift tetik. General Testere'den teklif alın.",
      },
      ru: {
        slug: "pila-dlya-raspilovki-grudiny",
        name: "Пила для распиловки грудины",
        tagline: "Компактная сбалансированная пила для вскрытия грудины",
        summary: "Высокопроизводительная электрическая пила для грудины со сбалансированным приводом, закрытым трёхфазным двигателем и двойным курком.",
        description:
          "Brisket 4.0 применяется для вскрытия грудной кости КРС на линии убоя. Компактный корпус обеспечивает оператору оптимальную манёвренность, сбалансированный привод снижает вибрацию, а полностью закрытый трёхфазный двигатель защищён от влажной среды. Двойной курок удерживает руки оператора на рукоятках при каждом резе.",
        features: [
          "Высокая производительность в компактном манёвренном корпусе",
          "Сбалансированная система привода",
          "Полностью закрытый трёхфазный двигатель",
          "Двойной курок для безопасности оператора",
          "Полотно 300 мм, масса 30 кг",
        ],
        faq: [
          { q: "Для чего нужна пила для грудины?", a: "Для вскрытия грудной кости туш КРС на линии убоя." },
          { q: "Основные характеристики Brisket 4.0?", a: "Двигатель 1,8 л.с., 42 В 3 фазы 50 Гц, скорость 245 м/мин, полотно 300 мм, 30 кг." },
          { q: "Какие аксессуары доступны?", a: "Полотно SDT 125, опора для реза SDT 1100 и балансир 35 кг с тросом 3 м." },
        ],
        imageAlt: "Пила General Brisket 4.0 для распиловки грудины КРС",
        seoTitle: "Пила для распиловки грудины Brisket 4.0 | General Testere",
        seoDescription: "Электрическая пила для вскрытия грудины КРС: 1,8 л.с., 42 В 3 фазы, полотно 300 мм, сбалансированный привод, двойной курок. Запросите цену.",
      },
      ar: {
        slug: "brisket-saw",
        name: "منشار فتح الصدر",
        tagline: "منشار مدمج ومتوازن لفتح عظم الصدر",
        summary: "منشار كهربائي عالي الأداء لفتح الصدر بنظام دفع متوازن ومحرك ثلاثي الطور مغلق بالكامل وزناد مزدوج.",
        description:
          "يُستخدم Brisket 4.0 لفتح عظم الصدر لدى الأبقار على خط الذبح. يمنح هيكله المدمج المشغّل قدرة مثالية على المناورة، ويقلل نظام الدفع المتوازن الاهتزاز، بينما المحرك ثلاثي الطور المغلق بالكامل محمي من البيئة الرطبة. ويُبقي الزناد المزدوج يدي المشغّل على المقابض في كل عملية قطع.",
        features: [
          "أداء عالٍ في هيكل مدمج سهل المناورة",
          "نظام دفع متوازن",
          "محرك ثلاثي الطور مغلق بالكامل",
          "زناد مزدوج لسلامة المشغّل",
          "شفرة 300 مم، وزن 30 كغ",
        ],
        faq: [
          { q: "ما استخدام منشار فتح الصدر؟", a: "يُستخدم لفتح عظم الصدر في ذبائح الأبقار على خط الذبح." },
          { q: "ما المواصفات الرئيسية لـ Brisket 4.0؟", a: "محرك كهربائي 1.8 حصان، 42 فولت ثلاثي الطور 50 هرتز، سرعة 245 م/دقيقة، شفرة 300 مم، 30 كغ." },
          { q: "ما الملحقات المتاحة؟", a: "شفرة SDT 125، دعامة قطع SDT 1100، وموازن 35 كغ بحبل 3 م." },
        ],
        imageAlt: "منشار General Brisket 4.0 لفتح صدر الأبقار",
        seoTitle: "منشار فتح الصدر Brisket 4.0 | General Testere",
        seoDescription: "منشار كهربائي لفتح صدر الأبقار: 1.8 حصان، 42 فولت ثلاثي الطور، شفرة 300 مم، دفع متوازن وزناد مزدوج. اطلب عرض سعر.",
      },
    },
  },

  /* 3 ─ Ayak Kesme Makası */
  {
    key: "leg-cutter",
    modelCode: "Procut 3.0",
    drive: "hydraulic",
    sortOrder: 3,
    lineStep: 3,
    cover: `${P}/leg-cutter-thumb.jpg`,
    gallery: [1, 2].map((n) => `${P}/leg-cutter-g${n}.jpg`),
    specs: [
      {
        title: "main",
        rows: [
          { label: "drive", value: { en: "Hydraulic", tr: "Hidrolik", ru: "Гидравлический", ar: "هيدروليكي" } },
          { label: "cuttingForce", value: "44 kN" },
          { label: "bladeOpening", value: "105 mm" },
          { label: "length", value: "650 mm" },
          { label: "weight", value: "28 kg" },
        ],
      },
      {
        title: "powerUnit",
        rows: [
          { label: "motorPower", value: "3 kW" },
          { label: "voltage", value: threePhase("230 V", "60 Hz") },
          { label: "hoseLength", value: "5 m" },
          { label: "oilCapacity", value: "56 L" },
          { label: "dimensions", value: "65 × 42 × 65 cm" },
        ],
      },
    ],
    accessories: [
      {
        image: `${P}/leg-cutter-accessory-1.jpg`,
        name: { en: "Trigger", tr: "Tetik", ru: "Курок", ar: "زناد" },
        detail: { en: "Stainless, special production", tr: "Paslanmaz, özel üretim", ru: "Нержавеющая сталь, собственное производство", ar: "فولاذ مقاوم للصدأ، إنتاج خاص" },
      },
      {
        image: `${P}/leg-cutter-accessory-2.jpg`,
        name: { en: "Stainless blade", tr: "Paslanmaz bıçak", ru: "Нержавеющий нож", ar: "شفرة مقاومة للصدأ" },
        detail: { en: "Hardened cutting edge", tr: "Sertleştirilmiş kesici ağız", ru: "Закалённая режущая кромка", ar: "حافة قطع مقسّاة" },
      },
      {
        image: `${P}/leg-cutter-accessory-3.jpg`,
        name: { en: "Balancer", tr: "Balanser", ru: "Балансир", ar: "موازن" },
        detail: { en: "10 kg, 3 m rope", tr: "10 kg, 3 m halat", ru: "10 кг, трос 3 м", ar: "10 كغ، حبل 3 م" },
      },
    ],
    i18n: {
      en: {
        slug: "leg-cutter",
        name: "Hydraulic Leg Cutter",
        tagline: "Stainless hydraulic shear for front and rear leg joints",
        summary: "All-stainless hydraulic cutter for front and rear leg joints of cattle, with 44 kN cutting force and corrosion-resistant blades.",
        description:
          "The Procut 3.0 hydraulic leg cutter is used to cut the front and rear joints of cattle at the joint or along the bone line. Its powerful hydraulic power unit delivers 44 kN of cutting force so the shear works without strain. The tool is made entirely of stainless steel, and its long-life, corrosion-resistant blades are designed for minimal maintenance.",
        features: [
          "Cuts front and rear leg joints of cattle",
          "44 kN cutting force from a hydraulic power unit",
          "Entirely stainless steel construction",
          "Long-life, corrosion-resistant blades",
          "105 mm blade opening, 28 kg",
        ],
        faq: [
          { q: "What is the cutting force of the Procut 3.0?", a: "44 kN, supplied by a 3 kW hydraulic power unit." },
          { q: "What does the hydraulic power unit include?", a: "A 3 kW motor (230 V, 3-phase, 60 Hz), 5 m hose and 56 L oil capacity; overall size 65 × 42 × 65 cm." },
          { q: "Is the leg cutter stainless steel?", a: "Yes, the cutter is made entirely of stainless steel with corrosion-resistant blades." },
        ],
        imageAlt: "General Procut 3.0 stainless hydraulic leg cutter for cattle",
        seoTitle: "Hydraulic Leg Cutter Procut 3.0 | General Testere",
        seoDescription: "Stainless hydraulic leg cutter for cattle: 44 kN cutting force, 105 mm opening, 3 kW power unit, corrosion-resistant blades. Request a quote.",
      },
      tr: {
        slug: "ayak-kesme-makasi",
        name: "Ayak Kesme Makası",
        tagline: "Ön ve arka eklemler için paslanmaz hidrolik makas",
        summary: "Büyükbaş hayvanların ön ve arka eklem kesimleri için 44 kN kesme gücüne sahip, tamamı paslanmaz hidrolik makas.",
        description:
          "Procut 3.0 hidrolik ayak kesme makası, sığırların ön ve arka eklem yeri veya kemik hizası kesimleri için kullanılır. Güçlü hidrolik güç ünitesi 44 kN kesme gücü sağlar; makas kesim işlemlerinde zorlanmaz. Tamamı paslanmaz çeliktir; uzun ömürlü ve korozyona dayanıklı bıçakları minimum bakım için tasarlanmıştır.",
        features: [
          "Ön ve arka eklem / kemik hizası kesimleri",
          "Hidrolik güç ünitesiyle 44 kN kesme gücü",
          "Tamamı paslanmaz çelik",
          "Uzun ömürlü, korozyona dayanıklı bıçaklar",
          "105 mm bıçak açıklığı, 28 kg",
        ],
        faq: [
          { q: "Procut 3.0'ın kesme gücü nedir?", a: "44 kN; 3 kW hidrolik güç ünitesiyle sağlanır." },
          { q: "Hidrolik güç ünitesinin özellikleri nelerdir?", a: "3 kW motor (230 V, 3 fazlı, 60 Hz), 5 m hortum, 56 L yağ kapasitesi; genel ölçü 65 × 42 × 65 cm." },
          { q: "Ayak kesme makası paslanmaz mı?", a: "Evet, makasın tamamı paslanmaz çeliktir ve bıçakları korozyona dayanıklıdır." },
        ],
        imageAlt: "General Procut 3.0 paslanmaz hidrolik ayak kesme makası",
        seoTitle: "Ayak Kesme Makası Procut 3.0 (Hidrolik) | General Testere",
        seoDescription: "Büyükbaş için paslanmaz hidrolik ayak kesme makası: 44 kN kesme gücü, 105 mm açıklık, 3 kW güç ünitesi. Teklif alın.",
      },
      ru: {
        slug: "gidravlicheskie-nozhnitsy-dlya-nog",
        name: "Гидравлические ножницы для ног",
        tagline: "Нержавеющие гидравлические ножницы для передних и задних суставов",
        summary: "Гидравлические ножницы из нержавеющей стали для отделения передних и задних конечностей КРС, усилие реза 44 кН.",
        description:
          "Гидравлические ножницы Procut 3.0 применяются для перерезания передних и задних конечностей КРС по суставу или по линии кости. Мощная гидростанция обеспечивает усилие реза 44 кН, поэтому ножницы работают без перегрузки. Инструмент полностью выполнен из нержавеющей стали, а долговечные коррозионностойкие ножи рассчитаны на минимальное обслуживание.",
        features: [
          "Рез передних и задних суставов КРС",
          "Усилие реза 44 кН от гидростанции",
          "Полностью из нержавеющей стали",
          "Долговечные коррозионностойкие ножи",
          "Раскрытие ножей 105 мм, масса 28 кг",
        ],
        faq: [
          { q: "Каково усилие реза Procut 3.0?", a: "44 кН, обеспечивается гидростанцией мощностью 3 кВт." },
          { q: "Что входит в гидростанцию?", a: "Двигатель 3 кВт (230 В, 3 фазы, 60 Гц), шланг 5 м, объём масла 56 л; габариты 65 × 42 × 65 см." },
          { q: "Ножницы из нержавеющей стали?", a: "Да, ножницы полностью из нержавеющей стали с коррозионностойкими ножами." },
        ],
        imageAlt: "Гидравлические ножницы General Procut 3.0 для конечностей КРС",
        seoTitle: "Гидравлические ножницы для ног Procut 3.0 | General Testere",
        seoDescription: "Нержавеющие гидравлические ножницы для конечностей КРС: усилие 44 кН, раскрытие 105 мм, гидростанция 3 кВт. Запросите цену.",
      },
      ar: {
        slug: "leg-cutter",
        name: "مقص الأرجل الهيدروليكي",
        tagline: "مقص هيدروليكي من الفولاذ المقاوم للصدأ للمفاصل الأمامية والخلفية",
        summary: "مقص هيدروليكي مصنوع بالكامل من الفولاذ المقاوم للصدأ لقطع مفاصل الأرجل لدى الأبقار بقوة قطع 44 كيلونيوتن.",
        description:
          "يُستخدم مقص Procut 3.0 الهيدروليكي لقطع المفاصل الأمامية والخلفية لدى الأبقار عند المفصل أو على امتداد العظم. توفر وحدة الطاقة الهيدروليكية القوية قوة قطع تبلغ 44 كيلونيوتن، فيعمل المقص دون إجهاد. الأداة مصنوعة بالكامل من الفولاذ المقاوم للصدأ، وشفراتها طويلة العمر والمقاومة للتآكل مصممة لصيانة بالحد الأدنى.",
        features: [
          "قطع المفاصل الأمامية والخلفية للأبقار",
          "قوة قطع 44 كيلونيوتن من وحدة طاقة هيدروليكية",
          "مصنوع بالكامل من الفولاذ المقاوم للصدأ",
          "شفرات طويلة العمر ومقاومة للتآكل",
          "فتحة شفرة 105 مم، وزن 28 كغ",
        ],
        faq: [
          { q: "ما قوة القطع في Procut 3.0؟", a: "44 كيلونيوتن، توفرها وحدة طاقة هيدروليكية بقدرة 3 كيلوواط." },
          { q: "ما مواصفات وحدة الطاقة الهيدروليكية؟", a: "محرك 3 كيلوواط (230 فولت، ثلاثي الطور، 60 هرتز)، خرطوم 5 م، سعة زيت 56 لتراً؛ الأبعاد 65 × 42 × 65 سم." },
          { q: "هل المقص مصنوع من الفولاذ المقاوم للصدأ؟", a: "نعم، المقص مصنوع بالكامل من الفولاذ المقاوم للصدأ بشفرات مقاومة للتآكل." },
        ],
        imageAlt: "مقص General Procut 3.0 الهيدروليكي لأرجل الأبقار",
        seoTitle: "مقص الأرجل الهيدروليكي Procut 3.0 | General Testere",
        seoDescription: "مقص هيدروليكي من الفولاذ المقاوم للصدأ لأرجل الأبقار: قوة 44 كيلونيوتن، فتحة 105 مم، وحدة طاقة 3 كيلوواط. اطلب عرض سعر.",
      },
    },
  },

  /* 4 ─ Sersemletme Ekipmanı */
  {
    key: "pneumatic-stunner",
    modelCode: "Stunner 1.0",
    drive: "pneumatic",
    sortOrder: 4,
    lineStep: 1,
    cover: `${P}/stunner-thumb.jpg`,
    gallery: [1, 2].map((n) => `${P}/stunner-g${n}.jpg`),
    specs: [
      {
        title: "main",
        rows: [
          { label: "drive", value: { en: "Pneumatic", tr: "Pnömatik", ru: "Пневматический", ar: "هوائي" } },
          { label: "voltage", value: threePhase("230 V", "60 Hz") },
          { label: "pressure", value: "8 bar" },
          { label: "weight", value: "18 kg" },
        ],
      },
    ],
    accessories: [
      {
        image: `${P}/stunner-accessory-1.jpg`,
        name: { en: "Stunner head", tr: "Stunner başlığı", ru: "Головка оглушителя", ar: "رأس جهاز الصعق" },
        detail: { en: "Special production", tr: "Özel üretim", ru: "Собственное производство", ar: "إنتاج خاص" },
      },
      {
        image: `${P}/stunner-accessory-2.jpg`,
        name: { en: "Balancer", tr: "Balanser", ru: "Балансир", ar: "موازن" },
        detail: { en: "18 kg, 2 m rope", tr: "18 kg, 2 m halat", ru: "18 кг, трос 2 м", ar: "18 كغ، حبل 2 م" },
      },
      {
        image: `${P}/stunner-accessory-3.jpg`,
        name: { en: "Trigger", tr: "Tetik", ru: "Курок", ar: "زناد" },
        detail: { en: "Stainless, special production", tr: "Paslanmaz, özel üretim", ru: "Нержавеющая сталь, собственное производство", ar: "فولاذ مقاوم للصدأ، إنتاج خاص" },
      },
    ],
    i18n: {
      en: {
        slug: "pneumatic-stunner",
        name: "Pneumatic Stunning Equipment",
        tagline: "Pressure-adjustable pneumatic stunner for cattle",
        summary: "Pneumatic stunning equipment used before slaughter so cattle are not exposed to stress; pressure-adjustable and balancer-supported.",
        description:
          "The Stunner 1.0 is pneumatic stunning equipment used on cattle before slaughter so that the animal is not exposed to stress. Working pressure is 8 bar and can be adjusted, and the 18 kg unit is operated with balancer support to reduce operator fatigue. The stunner is produced under the General brand.",
        features: [
          "Used before slaughter to prevent stress in cattle",
          "Adjustable working pressure, 8 bar",
          "Balancer-supported operation",
          "Produced under the General brand",
        ],
        faq: [
          { q: "What is pneumatic stunning equipment used for?", a: "It is used on cattle before slaughter so that the animal is not exposed to stress." },
          { q: "What pressure does the Stunner 1.0 use?", a: "It works at 8 bar, and the pressure is adjustable." },
          { q: "How is the stunner handled?", a: "The 18 kg unit is used with an 18 kg balancer on a 2 m rope." },
        ],
        imageAlt: "General Stunner 1.0 pneumatic cattle stunning equipment",
        seoTitle: "Pneumatic Cattle Stunner Stunner 1.0 | General Testere",
        seoDescription: "Pneumatic stunning equipment for cattle: adjustable 8 bar pressure, 18 kg, balancer-supported operation. Produced by General Testere. Request a quote.",
      },
      tr: {
        slug: "sersemletme-ekipmani",
        name: "Sersemletme Ekipmanı",
        tagline: "Basınç ayarlı pnömatik büyükbaş sersemletme tabancası",
        summary: "Kesim öncesi büyükbaş hayvanların strese girmemesi için kullanılan, basınç ayarlı ve balanser destekli pnömatik sersemletme ekipmanı.",
        description:
          "Stunner 1.0, kesim öncesinde büyükbaş hayvanların strese girmemesi için kullanılan pnömatik sersemletme ekipmanıdır. Çalışma basıncı 8 bar'dır ve ayarlanabilir; 18 kg'lık ünite, operatör yorgunluğunu azaltmak için balanser desteğiyle kullanılır. Sersemletme ekipmanı General markası altında üretilmektedir.",
        features: [
          "Kesim öncesi hayvanın strese girmesini önler",
          "Ayarlanabilir çalışma basıncı, 8 bar",
          "Balanser destekli kullanım",
          "General markası altında üretim",
        ],
        faq: [
          { q: "Sersemletme ekipmanı ne için kullanılır?", a: "Kesim öncesinde büyükbaş hayvanların strese girmemesi için kullanılır." },
          { q: "Stunner 1.0 hangi basınçla çalışır?", a: "8 bar ile çalışır; basınç ayarlanabilir." },
          { q: "Ekipman nasıl taşınıyor?", a: "18 kg'lık ünite, 2 m halatlı 18 kg balanser ile kullanılır." },
        ],
        imageAlt: "General Stunner 1.0 pnömatik büyükbaş sersemletme ekipmanı",
        seoTitle: "Sersemletme Ekipmanı Stunner 1.0 (Pnömatik) | General Testere",
        seoDescription: "Büyükbaş için pnömatik sersemletme ekipmanı: ayarlanabilir 8 bar basınç, 18 kg, balanser destekli. General Testere üretimi. Teklif alın.",
      },
      ru: {
        slug: "pnevmaticheskiy-oglushitel",
        name: "Пневматический оглушитель",
        tagline: "Пневматический оглушитель КРС с регулировкой давления",
        summary: "Пневматическое оборудование для оглушения КРС перед убоем, чтобы животное не испытывало стресс; регулировка давления, работа с балансиром.",
        description:
          "Stunner 1.0 — пневматическое оборудование для оглушения КРС перед убоем, чтобы животное не подвергалось стрессу. Рабочее давление 8 бар регулируется, а агрегат массой 18 кг используется с балансиром для снижения нагрузки на оператора. Оглушитель производится под маркой General.",
        features: [
          "Применяется перед убоем, исключая стресс у животного",
          "Регулируемое рабочее давление 8 бар",
          "Работа с поддержкой балансира",
          "Производство под маркой General",
        ],
        faq: [
          { q: "Для чего нужен пневматический оглушитель?", a: "Для оглушения КРС перед убоем, чтобы животное не испытывало стресс." },
          { q: "Какое давление использует Stunner 1.0?", a: "8 бар; давление регулируется." },
          { q: "Как используется оглушитель?", a: "Агрегат 18 кг подвешивается на балансир 18 кг с тросом 2 м." },
        ],
        imageAlt: "Пневматический оглушитель КРС General Stunner 1.0",
        seoTitle: "Пневматический оглушитель КРС Stunner 1.0 | General Testere",
        seoDescription: "Пневматическое оборудование для оглушения КРС: регулируемое давление 8 бар, 18 кг, работа с балансиром. Производство General Testere. Запросите цену.",
      },
      ar: {
        slug: "pneumatic-stunner",
        name: "جهاز الصعق الهوائي",
        tagline: "جهاز صعق هوائي للأبقار قابل لضبط الضغط",
        summary: "معدات صعق هوائية تُستخدم قبل الذبح حتى لا يتعرض الحيوان للإجهاد؛ ضغط قابل للضبط وتشغيل بدعم موازن.",
        description:
          "Stunner 1.0 معدات صعق هوائية تُستخدم مع الأبقار قبل الذبح حتى لا يتعرض الحيوان للإجهاد. يبلغ ضغط التشغيل 8 بار وهو قابل للضبط، وتُستخدم الوحدة التي تزن 18 كغ مع موازن لتقليل إجهاد المشغّل. يُنتج جهاز الصعق تحت علامة General التجارية.",
        features: [
          "يُستخدم قبل الذبح لتجنيب الحيوان الإجهاد",
          "ضغط تشغيل قابل للضبط، 8 بار",
          "تشغيل بدعم موازن",
          "إنتاج تحت علامة General",
        ],
        faq: [
          { q: "ما استخدام جهاز الصعق الهوائي؟", a: "يُستخدم مع الأبقار قبل الذبح حتى لا يتعرض الحيوان للإجهاد." },
          { q: "ما الضغط الذي يعمل به Stunner 1.0؟", a: "يعمل بضغط 8 بار قابل للضبط." },
          { q: "كيف يُحمل الجهاز؟", a: "تُستخدم الوحدة (18 كغ) مع موازن 18 كغ بحبل 2 م." },
        ],
        imageAlt: "جهاز General Stunner 1.0 الهوائي لصعق الأبقار",
        seoTitle: "جهاز صعق الأبقار الهوائي Stunner 1.0 | General Testere",
        seoDescription: "معدات صعق هوائية للأبقار: ضغط 8 بار قابل للضبط، 18 كغ، تشغيل بدعم موازن. من إنتاج General Testere. اطلب عرض سعر.",
      },
    },
  },

  /* 5 ─ Boynuz Kesme Makası */
  {
    key: "horn-cutter",
    modelCode: "Dehorner 1.0",
    drive: "hydraulic",
    sortOrder: 5,
    lineStep: 2,
    cover: `${P}/horn-cutter-thumb.jpg`,
    gallery: [1, 2].map((n) => `${P}/horn-cutter-g${n}.jpg`),
    specs: [
      {
        title: "main",
        rows: [
          { label: "drive", value: { en: "Hydraulic", tr: "Hidrolik", ru: "Гидравлический", ar: "هيدروليكي" } },
          { label: "cuttingForce", value: "51 kN" },
          { label: "cuttingTime", value: { en: "2.1 s", tr: "2,1 sn", ru: "2,1 с", ar: "2.1 ث" } },
          { label: "hydraulicPressure", value: "2.8–3.4 bar" },
          { label: "bladeOpening", value: "114 mm" },
          { label: "length", value: "610 mm" },
          { label: "weight", value: "27 kg" },
        ],
      },
      {
        title: "powerUnit",
        rows: [
          { label: "voltage", value: threePhase("230/460 V", "60 Hz") },
          { label: "otherVoltages", value: { en: "50 Hz available", tr: "50 Hz mevcut", ru: "Доступно 50 Гц", ar: "متوفر 50 هرتز" } },
          { label: "hoseLength", value: "5 m" },
          { label: "oilCapacity", value: "114 L" },
          { label: "dimensions", value: { en: "965 × 610 × 838 mm (without oil)", tr: "965 × 610 × 838 mm (yağsız)", ru: "965 × 610 × 838 мм (без масла)", ar: "965 × 610 × 838 مم (بدون زيت)" } },
          { label: "weight", value: "172 kg" },
        ],
      },
    ],
    accessories: [
      {
        image: `${P}/horn-cutter-accessory-1.jpg`,
        name: { en: "Stainless blade", tr: "Paslanmaz bıçak", ru: "Нержавеющий нож", ar: "شفرة مقاومة للصدأ" },
        detail: { en: "Hardened cutting edge with support", tr: "Destekli, sertleştirilmiş kesici ağız", ru: "Закалённая режущая кромка с опорой", ar: "حافة قطع مقسّاة مع دعامة" },
      },
      {
        image: `${P}/horn-cutter-accessory-2.jpg`,
        name: { en: "Trigger", tr: "Tetik", ru: "Курок", ar: "زناد" },
        detail: { en: "Stainless, special production", tr: "Paslanmaz, özel üretim", ru: "Нержавеющая сталь, собственное производство", ar: "فولاذ مقاوم للصدأ، إنتاج خاص" },
      },
      {
        image: `${P}/horn-cutter-accessory-3.jpg`,
        name: { en: "Balancer", tr: "Balanser", ru: "Балансир", ar: "موازن" },
        detail: { en: "10 kg, 3 m rope", tr: "10 kg, 3 m halat", ru: "10 кг, трос 3 м", ar: "10 كغ، حبل 3 م" },
      },
    ],
    i18n: {
      en: {
        slug: "horn-cutter",
        name: "Hydraulic Horn Cutter",
        tagline: "51 kN stainless shear for horns and bone joints",
        summary: "All-stainless hydraulic shear for horns and front and rear bone joints, with 51 kN cutting force, 2.1 s cycle and double-contact safety.",
        description:
          "The Dehorner 1.0 is a hydraulic shear for cutting horns and the front and rear bone joints of cattle. It is made entirely of stainless steel with long-life stainless blades, delivers 51 kN of cutting force with a 2.1-second cutting time, and uses a double contact for operator safety. It is designed to meet national and international hygiene and safety requirements.",
        features: [
          "Cuts horns and front/rear bone joints",
          "51 kN cutting force, 2.1 s cutting time",
          "Entirely stainless steel with long-life stainless blades",
          "Double contact for operator safety",
          "Designed for national and international hygiene and safety requirements",
        ],
        faq: [
          { q: "What is the cutting force of the Dehorner 1.0?", a: "51 kN with a cutting time of 2.1 seconds." },
          { q: "What are the hydraulic power unit specifications?", a: "230/460 V, 3-phase, 60 Hz (50 Hz available), 5 m hose, 114 L oil, 965 × 610 × 838 mm, 172 kg." },
          { q: "What is the blade opening?", a: "The blade opening is 114 mm; the shear is 610 mm long and weighs 27 kg." },
        ],
        imageAlt: "General Dehorner 1.0 stainless hydraulic horn cutter",
        seoTitle: "Hydraulic Horn Cutter Dehorner 1.0 | General Testere",
        seoDescription: "Stainless hydraulic horn and joint cutter: 51 kN cutting force, 2.1 s cutting time, 114 mm opening, double-contact safety. Request a quote.",
      },
      tr: {
        slug: "boynuz-kesme-makasi",
        name: "Boynuz Kesme Makası",
        tagline: "Boynuz ve kemik eklemleri için 51 kN paslanmaz makas",
        summary: "Boynuz ile ön ve arka kemik eklemleri için 51 kN kesme gücü, 2,1 sn kesme süresi ve çift kontak güvenliği olan, tamamı paslanmaz hidrolik makas.",
        description:
          "Dehorner 1.0, boynuz ile ön ve arka kemik eklemlerinin kesiminde kullanılan hidrolik makastır. Tamamı paslanmaz çelik olup uzun ömürlü paslanmaz bıçaklıdır; 2,1 saniyelik kesme süresiyle 51 kN kesme gücü sağlar ve operatör güvenliği için çift kontaklıdır. Hijyen ve güvenlik için ulusal ve uluslararası gereksinimleri karşılayacak şekilde tasarlanmıştır.",
        features: [
          "Boynuz ve ön/arka kemik eklemleri kesimi",
          "51 kN kesme gücü, 2,1 sn kesme süresi",
          "Tamamı paslanmaz çelik, uzun ömürlü paslanmaz bıçak",
          "Operatör güvenliği için çift kontak",
          "Ulusal ve uluslararası hijyen/güvenlik gereksinimlerine göre tasarım",
        ],
        faq: [
          { q: "Dehorner 1.0'ın kesme gücü nedir?", a: "2,1 saniyelik kesme süresiyle 51 kN." },
          { q: "Hidrolik güç ünitesinin özellikleri nelerdir?", a: "230/460 V, 3 fazlı, 60 Hz (50 Hz mevcut), 5 m hortum, 114 L yağ, 965 × 610 × 838 mm, 172 kg." },
          { q: "Bıçak açıklığı ne kadar?", a: "Bıçak açıklığı 114 mm; makas 610 mm uzunluğunda ve 27 kg'dır." },
        ],
        imageAlt: "General Dehorner 1.0 paslanmaz hidrolik boynuz kesme makası",
        seoTitle: "Boynuz Kesme Makası Dehorner 1.0 (Hidrolik) | General Testere",
        seoDescription: "Paslanmaz hidrolik boynuz ve eklem kesme makası: 51 kN kesme gücü, 2,1 sn, 114 mm açıklık, çift kontak güvenliği. Teklif alın.",
      },
      ru: {
        slug: "nozhnitsy-dlya-rogov",
        name: "Гидравлические ножницы для рогов",
        tagline: "Нержавеющие ножницы 51 кН для рогов и суставов",
        summary: "Гидравлические ножницы из нержавеющей стали для рогов и суставов: усилие 51 кН, время реза 2,1 с, двойной контакт безопасности.",
        description:
          "Dehorner 1.0 — гидравлические ножницы для удаления рогов и перерезания передних и задних суставов КРС. Инструмент полностью из нержавеющей стали с долговечными нержавеющими ножами, развивает усилие 51 кН при времени реза 2,1 с и оснащён двойным контактом для безопасности оператора. Конструкция рассчитана на соответствие национальным и международным требованиям гигиены и безопасности.",
        features: [
          "Удаление рогов и рез передних/задних суставов",
          "Усилие 51 кН, время реза 2,1 с",
          "Полностью нержавеющая сталь, долговечные ножи",
          "Двойной контакт для безопасности оператора",
          "Рассчитаны на национальные и международные требования гигиены и безопасности",
        ],
        faq: [
          { q: "Каково усилие реза Dehorner 1.0?", a: "51 кН при времени реза 2,1 с." },
          { q: "Характеристики гидростанции?", a: "230/460 В, 3 фазы, 60 Гц (доступно 50 Гц), шланг 5 м, масло 114 л, 965 × 610 × 838 мм, 172 кг." },
          { q: "Каково раскрытие ножей?", a: "114 мм; длина ножниц 610 мм, масса 27 кг." },
        ],
        imageAlt: "Гидравлические ножницы для рогов General Dehorner 1.0",
        seoTitle: "Гидравлические ножницы для рогов Dehorner 1.0 | General Testere",
        seoDescription: "Нержавеющие гидравлические ножницы для рогов и суставов: 51 кН, 2,1 с, раскрытие 114 мм, двойной контакт. Запросите цену.",
      },
      ar: {
        slug: "horn-cutter",
        name: "مقص القرون الهيدروليكي",
        tagline: "مقص من الفولاذ المقاوم للصدأ بقوة 51 كيلونيوتن للقرون والمفاصل",
        summary: "مقص هيدروليكي مصنوع بالكامل من الفولاذ المقاوم للصدأ للقرون ومفاصل العظام، بقوة 51 كيلونيوتن وزمن قطع 2.1 ثانية وتلامس مزدوج للأمان.",
        description:
          "Dehorner 1.0 مقص هيدروليكي لقطع القرون والمفاصل العظمية الأمامية والخلفية لدى الأبقار. مصنوع بالكامل من الفولاذ المقاوم للصدأ بشفرات طويلة العمر، ويوفر قوة قطع 51 كيلونيوتن بزمن قطع 2.1 ثانية، ومزوّد بتلامس مزدوج لسلامة المشغّل. صُمم لتلبية متطلبات النظافة والسلامة الوطنية والدولية.",
        features: [
          "قطع القرون والمفاصل العظمية الأمامية والخلفية",
          "قوة قطع 51 كيلونيوتن، زمن قطع 2.1 ثانية",
          "فولاذ مقاوم للصدأ بالكامل مع شفرات طويلة العمر",
          "تلامس مزدوج لسلامة المشغّل",
          "مصمم وفق متطلبات النظافة والسلامة الوطنية والدولية",
        ],
        faq: [
          { q: "ما قوة القطع في Dehorner 1.0؟", a: "51 كيلونيوتن بزمن قطع 2.1 ثانية." },
          { q: "ما مواصفات وحدة الطاقة الهيدروليكية؟", a: "230/460 فولت، ثلاثي الطور، 60 هرتز (يتوفر 50 هرتز)، خرطوم 5 م، زيت 114 لتراً، 965 × 610 × 838 مم، 172 كغ." },
          { q: "ما فتحة الشفرة؟", a: "فتحة الشفرة 114 مم؛ طول المقص 610 مم ووزنه 27 كغ." },
        ],
        imageAlt: "مقص General Dehorner 1.0 الهيدروليكي للقرون",
        seoTitle: "مقص القرون الهيدروليكي Dehorner 1.0 | General Testere",
        seoDescription: "مقص هيدروليكي من الفولاذ المقاوم للصدأ للقرون والمفاصل: 51 كيلونيوتن، 2.1 ثانية، فتحة 114 مم، تلامس مزدوج. اطلب عرض سعر.",
      },
    },
  },

  /* 6 ─ Çeyrekleme Makası */
  {
    key: "quartering-cutter",
    modelCode: "Quarter 1.0",
    drive: "electric",
    sortOrder: 6,
    lineStep: 6,
    cover: `${P}/quartering-saw-thumb.jpg`,
    gallery: [2, 1].map((n) => `${P}/quartering-saw-g${n}.jpg`),
    specs: [
      {
        title: "main",
        rows: [
          { label: "drive", value: { en: "Electric", tr: "Elektrik", ru: "Электрический", ar: "كهربائي" } },
          { label: "motorPower", value: "1.1 kW" },
          { label: "voltage", value: "220 V, 6 A, 50/60 Hz" },
          { label: "bladeSpeed", value: { en: "6500 strokes/min", tr: "6500 vuruş/dk", ru: "6500 ходов/мин", ar: "6500 ضربة/دقيقة" } },
          { label: "stroke", value: "41 mm" },
          { label: "bladeLength", value: "205 mm" },
          { label: "weight", value: "9.3 kg" },
          { label: "safety", value: { en: "Double trigger", tr: "Çift tetik", ru: "Двойной курок", ar: "زناد مزدوج" } },
        ],
      },
    ],
    accessories: [
      {
        image: `${P}/quartering-saw-accessory-1.jpg`,
        name: { en: "Trigger", tr: "Tetik", ru: "Курок", ar: "زناد" },
        detail: { en: "Stainless, special production", tr: "Paslanmaz, özel üretim", ru: "Нержавеющая сталь, собственное производство", ar: "فولاذ مقاوم للصدأ، إنتاج خاص" },
      },
      {
        image: `${P}/quartering-saw-accessory-2.jpg`,
        name: { en: "Balancer", tr: "Balanser", ru: "Балансир", ar: "موازن" },
        detail: { en: "10 kg, 3 m rope", tr: "10 kg, 3 m halat", ru: "10 кг, трос 3 м", ar: "10 كغ، حبل 3 م" },
      },
      {
        image: `${P}/quartering-saw-accessory-3.jpg`,
        name: { en: "Stainless blade", tr: "Paslanmaz bıçak", ru: "Нержавеющий нож", ar: "شفرة مقاومة للصدأ" },
        detail: { en: "Hardened cutting edge", tr: "Sertleştirilmiş kesici ağız", ru: "Закалённая режущая кромка", ar: "حافة قطع مقسّاة" },
      },
    ],
    i18n: {
      en: {
        slug: "quartering-cutter",
        name: "Quartering Cutter",
        tagline: "Lightweight, ergonomic electric quartering tool",
        summary: "General-purpose electric quartering tool with a reciprocating blade (6500 strokes/min), 9.3 kg ergonomic body and double trigger.",
        description:
          "The Quarter 1.0 is an electrically driven tool for general-purpose quartering work. Its reciprocating blade runs at 6500 strokes per minute with a 41 mm stroke, and the lightweight, ergonomic 9.3 kg design gives the operator flexible handling. A double-trigger system is standard.",
        features: [
          "Electric, general-purpose quartering",
          "6500 strokes/min, 41 mm stroke",
          "Lightweight ergonomic design, 9.3 kg",
          "Double-trigger system",
        ],
        faq: [
          { q: "What power does the Quarter 1.0 need?", a: "220 V, 6 A, 50/60 Hz with a 1.1 kW motor." },
          { q: "How fast is the blade?", a: "6500 strokes per minute with a 41 mm stroke and a 205 mm blade." },
          { q: "How heavy is the quartering cutter?", a: "9.3 kg." },
        ],
        imageAlt: "General Quarter 1.0 electric quartering cutter for carcasses",
        seoTitle: "Quartering Cutter Quarter 1.0 | General Testere",
        seoDescription: "Electric quartering cutter: 1.1 kW, 6500 strokes/min, 205 mm blade, 9.3 kg ergonomic body, double trigger. Request a quote from General Testere.",
      },
      tr: {
        slug: "ceyrekleme-makasi",
        name: "Çeyrekleme Makası",
        tagline: "Hafif ve ergonomik elektrikli çeyrekleme aleti",
        summary: "Dakikada 6500 vuruşlu pistonlu bıçağa, 9,3 kg ergonomik gövdeye ve çift tetiğe sahip genel amaçlı elektrikli çeyrekleme aleti.",
        description:
          "Quarter 1.0, genel amaçlı çeyrekleme işleri için elektrikle çalışan bir alettir. Pistonlu bıçağı 41 mm hareketle dakikada 6500 vuruş yapar; hafif ve ergonomik 9,3 kg'lık tasarımı operatöre esnek kullanım sağlar. Çift tetik sistemi standarttır.",
        features: [
          "Elektrikli, genel amaçlı çeyrekleme",
          "6500 vuruş/dk, 41 mm hareket",
          "Hafif ergonomik tasarım, 9,3 kg",
          "Çift tetik sistemi",
        ],
        faq: [
          { q: "Quarter 1.0 hangi enerjiyle çalışır?", a: "220 V, 6 A, 50/60 Hz ve 1,1 kW motorla çalışır." },
          { q: "Bıçak hızı nedir?", a: "41 mm hareket ve 205 mm bıçakla dakikada 6500 vuruş." },
          { q: "Çeyrekleme makası kaç kilo?", a: "9,3 kg." },
        ],
        imageAlt: "General Quarter 1.0 elektrikli karkas çeyrekleme makası",
        seoTitle: "Çeyrekleme Makası Quarter 1.0 | General Testere",
        seoDescription: "Elektrikli çeyrekleme makası: 1,1 kW, 6500 vuruş/dk, 205 mm bıçak, 9,3 kg ergonomik gövde, çift tetik. General Testere'den teklif alın.",
      },
      ru: {
        slug: "instrument-dlya-chetvertovaniya",
        name: "Инструмент для четвертования",
        tagline: "Лёгкий эргономичный электрический инструмент для четвертования",
        summary: "Электрический инструмент общего назначения для четвертования: возвратно-поступательное полотно 6500 ход/мин, масса 9,3 кг, двойной курок.",
        description:
          "Quarter 1.0 — электрический инструмент для работ по четвертованию общего назначения. Возвратно-поступательное полотно совершает 6500 ходов в минуту при ходе 41 мм, а лёгкая эргономичная конструкция массой 9,3 кг обеспечивает гибкость в работе. Двойной курок входит в стандартную комплектацию.",
        features: [
          "Электрический, для четвертования общего назначения",
          "6500 ходов/мин, ход 41 мм",
          "Лёгкая эргономичная конструкция, 9,3 кг",
          "Система двойного курка",
        ],
        faq: [
          { q: "Какое питание нужно Quarter 1.0?", a: "220 В, 6 А, 50/60 Гц; двигатель 1,1 кВт." },
          { q: "Какова скорость полотна?", a: "6500 ходов в минуту, ход 41 мм, полотно 205 мм." },
          { q: "Сколько весит инструмент?", a: "9,3 кг." },
        ],
        imageAlt: "Электрический инструмент для четвертования туш General Quarter 1.0",
        seoTitle: "Инструмент для четвертования Quarter 1.0 | General Testere",
        seoDescription: "Электрический инструмент для четвертования: 1,1 кВт, 6500 ход/мин, полотно 205 мм, 9,3 кг, двойной курок. Запросите цену у General Testere.",
      },
      ar: {
        slug: "quartering-cutter",
        name: "أداة التقطيع إلى أرباع",
        tagline: "أداة كهربائية خفيفة ومريحة لتقطيع الذبائح إلى أرباع",
        summary: "أداة كهربائية متعددة الاستخدامات للتقطيع إلى أرباع بشفرة ترددية (6500 ضربة/دقيقة) وهيكل مريح بوزن 9.3 كغ وزناد مزدوج.",
        description:
          "Quarter 1.0 أداة تعمل بالكهرباء لأعمال التقطيع إلى أرباع للأغراض العامة. تعمل شفرتها الترددية بمعدل 6500 ضربة في الدقيقة بشوط 41 مم، ويمنح التصميم الخفيف والمريح بوزن 9.3 كغ المشغّل مرونة في الاستخدام. ويأتي نظام الزناد المزدوج بشكل قياسي.",
        features: [
          "كهربائية، للتقطيع إلى أرباع للأغراض العامة",
          "6500 ضربة/دقيقة، شوط 41 مم",
          "تصميم خفيف ومريح، 9.3 كغ",
          "نظام زناد مزدوج",
        ],
        faq: [
          { q: "ما مصدر الطاقة لـ Quarter 1.0؟", a: "220 فولت، 6 أمبير، 50/60 هرتز بمحرك 1.1 كيلوواط." },
          { q: "ما سرعة الشفرة؟", a: "6500 ضربة في الدقيقة بشوط 41 مم وشفرة 205 مم." },
          { q: "كم يبلغ وزن الأداة؟", a: "9.3 كغ." },
        ],
        imageAlt: "أداة General Quarter 1.0 الكهربائية لتقطيع الذبائح إلى أرباع",
        seoTitle: "أداة التقطيع إلى أرباع Quarter 1.0 | General Testere",
        seoDescription: "أداة كهربائية للتقطيع إلى أرباع: 1.1 كيلوواط، 6500 ضربة/دقيقة، شفرة 205 مم، 9.3 كغ، زناد مزدوج. اطلب عرض سعر.",
      },
    },
  },
];
