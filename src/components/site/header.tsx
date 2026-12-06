"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Mail, MapPin, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { LOCALES, LOCALE_META, SEGMENTS, href, resolvePublicPath, type Locale, type RouteKey } from "@/lib/i18n/config";
import { useAlternates } from "./alternates";
import { ButtonLink } from "@/components/ui/primitives";
import { Flag, WhatsAppIcon } from "@/components/ui/brand-icons";
import { Logo } from "./logo";
import { cn } from "@/lib/cn";

const LOCALE_FLAG: Record<Locale, string> = { en: "gb", tr: "tr", ru: "ru", ar: "sa" };

export type NavProduct = { slug: string; name: string; modelCode: string; cover: string; cutout: string | null; tagline: string };
type Labels = {
  products: string;
  about: string;
  references: string;
  videos: string;
  priceList: string;
  news: string;
  contact: string;
  quote: string;
  allProducts: string;
  menu: string;
  close: string;
  language: string;
  theme: string;
};

const LINKS: { key: RouteKey; label: keyof Labels }[] = [
  { key: "about", label: "about" },
  { key: "references", label: "references" },
  { key: "videos", label: "videos" },
  { key: "price-list", label: "priceList" },
  { key: "news", label: "news" },
  { key: "contact", label: "contact" },
];

function switchPath(pathname: string, target: Locale, alt: Partial<Record<Locale, string>> | null): string {
  if (alt?.[target]) return alt[target]!;
  const { locale, internalPath } = resolvePublicPath(pathname);
  const parts = internalPath.split("/").filter(Boolean).slice(1); // [routeKey, ...rest]
  if (parts.length === 0) return href(target);
  const routeKey = parts[0] as RouteKey;
  if (!SEGMENTS[locale][routeKey]) return href(target);
  // Detay sayfası slug'ı dile özgü olduğundan alternatif kayıtlı değilse liste sayfasına git.
  return href(target, routeKey);
}

export function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(false);
  // Tema yalnızca istemcide bilinir (inline THEME_SCRIPT); hidrasyon sonrası bir kez eşitlenir.
  useEffect(() => {
    const root = document.documentElement;
    // 404 gibi istemcide çizilen sayfalarda inline script çalışmaz: temayı burada tamamla.
    if (!root.dataset.theme) {
      let t: string | null = null;
      try {
        t = localStorage.getItem("gt-theme");
      } catch {}
      root.dataset.theme = t ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(root.dataset.theme === "dark");
  }, []);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        const next = !dark;
        setDark(next);
        document.documentElement.dataset.theme = next ? "dark" : "light";
        try {
          localStorage.setItem("gt-theme", next ? "dark" : "light");
        } catch {}
      }}
      className="grid size-11 place-items-center rounded-full text-current transition hover:bg-white/10"
    >
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}

export function Header({
  locale,
  labels,
  products,
  phone,
  email,
  location,
  whatsapp,
  overHero = true,
}: {
  locale: Locale;
  labels: Labels;
  products: NavProduct[];
  phone: string;
  email: string;
  location: string;
  whatsapp: { href: string; label: string };
  overHero?: boolean;
}) {
  const pathname = usePathname();
  const alt = useAlternates();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [lang, setLang] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!lang) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLang(false);
    const onDown = (e: PointerEvent) => !langRef.current?.contains(e.target as Node) && setLang(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [lang]);
  const [hover, setHover] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    // Sayfa değişince açık menüleri kapat (render sırasında türetilmiş durum)
    setPrevPath(pathname);
    setMobile(false);
    setMega(false);
    setLang(false);
  }

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const dark = overHero && !scrolled && !mobile;
  const activeKey = resolvePublicPath(pathname).internalPath.split("/").filter(Boolean)[1] ?? null;
  const pillKey = hover ?? activeKey;
  const pill = (key: string) =>
    pillKey === key && (
      <motion.span
        layoutId="nav-pill"
        aria-hidden
        className={cn("absolute inset-0 rounded-full", dark ? "bg-white/15" : "bg-brand-soft")}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
      />
    );
  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(false), 120);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Üst bilgi satırı: kaydırınca kapanır */}
      <div
        inert={scrolled}
        className={cn(
          "hidden overflow-hidden text-white transition-[height,opacity] duration-500 ease-[var(--ease-out-expo)] xl:block",
          scrolled ? "h-0 opacity-0" : "h-11 border-b border-white/15 opacity-100",
        )}
      >
        <div className="mx-auto flex h-11 max-w-[1400px] items-center gap-7 px-10 text-sm">
          <Link href={href(locale, "contact")} className="me-auto inline-flex h-11 items-center gap-2 whitespace-nowrap text-white/80 transition hover:text-white">
            <MapPin className="size-4" />
            {location}
          </Link>
          <a href={`mailto:${email}`} className="inline-flex h-11 items-center gap-2 whitespace-nowrap text-white/80 transition hover:text-white">
            <Mail className="size-4" />
            <bdi>{email}</bdi>
          </a>
          <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 whitespace-nowrap text-white/80 transition hover:text-white">
            <WhatsAppIcon className="size-4" />
            {whatsapp.label}
          </a>
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex h-11 items-center gap-2 whitespace-nowrap font-semibold">
            <Phone className="size-4" />
            <bdi dir="ltr">{phone}</bdi>
          </a>
        </div>
      </div>

      <div className={cn("transition-[padding] duration-500 ease-[var(--ease-out-expo)]", dark ? "px-3 pt-3 sm:px-5 xl:pt-2" : "px-3 pt-3 sm:px-5")}>
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[1360px] items-center gap-2 rounded-full ps-5 pe-2.5 transition-all duration-500 ease-[var(--ease-out-expo)]",
          dark ? "text-white" : "glass text-ink shadow-[var(--shadow-md)]",
        )}
      >
        <Link href={href(locale)} className="flex items-center max-xl:me-auto" aria-label="General Testere">
          <Logo className="h-7 sm:h-9" invert={dark} />
        </Link>

        <nav aria-label="Main" onMouseLeave={() => setHover(null)} className="mx-auto hidden items-center xl:flex">
          <div
            onMouseEnter={() => {
              openMega();
              setHover("products");
            }}
            onMouseLeave={closeMega}
            className="relative"
          >
            {pill("products")}
            <Link
              href={href(locale, "products")}
              aria-expanded={mega}
              onFocus={openMega}
              className="relative inline-flex h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold 2xl:px-4 2xl:text-[15px]"
            >
              {labels.products}
              <ChevronDown className={cn("size-4 transition-transform", mega && "rotate-180")} />
            </Link>
          </div>
          {LINKS.map((l) => (
            <Link
              key={l.key}
              href={href(locale, l.key)}
              onMouseEnter={() => setHover(l.key)}
              aria-current={activeKey === l.key ? "page" : undefined}
              className="relative inline-flex h-11 items-center whitespace-nowrap rounded-full px-3 text-sm font-semibold 2xl:px-4 2xl:text-[15px]"
            >
              {pill(l.key)}
              <span className="relative">{labels[l.label]}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLang((v) => !v)}
              aria-expanded={lang}
              aria-label={`${labels.language}: ${LOCALE_META[locale].native}`}
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 transition hover:bg-white/10"
            >
              <Flag code={LOCALE_FLAG[locale]} className="h-[18px] w-[27px]" />
              <ChevronDown className={cn("size-4 transition-transform", lang && "rotate-180")} />
            </button>
            <AnimatePresence>
              {lang && (
                <motion.ul
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute end-0 top-13 w-44 border border-line bg-surface overflow-hidden rounded-2xl p-1.5 text-ink shadow-[var(--shadow-lg)]"
                >
                  {LOCALES.map((l) => (
                    <li key={l}>
                      <Link
                        href={switchPath(pathname, l, alt)}
                        hrefLang={LOCALE_META[l].hreflang}
                        lang={l}
                        className={cn("flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm hover:bg-surface-2", l === locale && "font-semibold text-brand")}
                      >
                        <Flag code={LOCALE_FLAG[l]} className="h-[18px] w-[27px]" />
                        {LOCALE_META[l].native}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
          <ThemeToggle label={labels.theme} />
          <ButtonLink href={href(locale, "quote")} size="sm" variant={dark ? "white" : "primary"} className="max-sm:hidden">
            {labels.quote}
          </ButtonLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full xl:hidden"
            aria-label={mobile ? labels.close : labels.menu}
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mega menü */}
      <AnimatePresence>
        {mega && (
          <motion.div
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass mx-auto mt-2 hidden max-w-[1360px] rounded-[28px] p-3 text-ink shadow-[var(--shadow-lg)] xl:block"
          >
            <div className="grid grid-cols-3 gap-2">
              {products.map((p) => (
                <Link key={p.slug} href={href(locale, "products", p.slug)} className="group flex items-center gap-4 rounded-2xl p-2.5 transition hover:bg-surface-2">
                  <span className={cn("relative grid h-16 w-24 shrink-0 place-items-center", !p.cutout && "studio overflow-hidden rounded-xl")}>
                    <Image src={p.cutout ?? p.cover} alt={`${p.name} ${p.modelCode}`} width={96} height={64} className="render h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold leading-tight">{p.name}</span>
                    <span className="mt-0.5 block text-xs font-medium text-accent">{p.modelCode}</span>
                    <span className="mt-1 line-clamp-1 block text-xs text-ink-3">{p.tagline}</span>
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-2 flex justify-end border-t border-line px-2 pt-3">
              <Link href={href(locale, "products")} className="text-sm font-semibold text-brand hover:underline">
                {labels.allProducts} <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobil menü */}
      <AnimatePresence>
        {mobile && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass mx-auto mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[28px] p-4 text-ink shadow-[var(--shadow-lg)] xl:hidden"
          >
            <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-widest text-ink-3">{labels.products}</p>
            <div className="grid grid-cols-2 gap-2">
              {products.map((p) => (
                <Link key={p.slug} href={href(locale, "products", p.slug)} className="rounded-2xl border border-line bg-surface p-2">
                  <span className={cn("relative block aspect-[16/10]", !p.cutout && "studio overflow-hidden rounded-xl")}>
                    <Image src={p.cutout ?? p.cover} alt={`${p.name} ${p.modelCode}`} fill sizes="45vw" className="render object-contain p-1" />
                  </span>
                  <span className="mt-2 block px-1 text-sm font-semibold leading-tight">{p.name}</span>
                </Link>
              ))}
            </div>
            <ul className="mt-4 divide-y divide-line">
              {LINKS.map((l) => (
                <li key={l.key}>
                  <Link href={href(locale, l.key)} className="flex min-h-12 items-center px-2 text-lg font-medium">
                    {labels[l.label]}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href={href(locale, "quote")} className="mt-4 w-full">
              {labels.quote}
            </ButtonLink>
          </motion.nav>
        )}
      </AnimatePresence>
      </div>
    </header>
  );
}
