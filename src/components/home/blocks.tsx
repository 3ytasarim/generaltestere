import Image from "next/image";
import Link from "next/link";
import { Droplets, Layers, Mail, Phone, ShieldCheck, Wrench } from "lucide-react";
import { href, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { NewsView, ProductView, ReferenceView } from "@/content/types";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { Flag } from "@/components/ui/brand-icons";
import { Marquee } from "@/components/ui/marquee";
import { formatDate } from "@/lib/format";

const ICONS = [Layers, ShieldCheck, Droplets, Wrench];

export function Engineering({ dict }: { dict: Dictionary }) {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {dict.home.why.map((w, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <Reveal key={w.title} delay={i * 0.08}>
            <SpotlightCard className="h-full rounded-[26px] border border-line bg-surface p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                <Icon className="size-6" />
              </span>
              <h3 className="font-display mt-6 text-xl font-bold text-ink">{w.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{w.text}</p>
            </SpotlightCard>
          </Reveal>
        );
      })}
    </div>
  );
}

function specValue(p: ProductView, label: string, locale: Locale) {
  for (const g of p.specs) {
    if (g.title !== "main") continue;
    const r = g.rows.find((x) => x.label === label);
    if (r) return typeof r.value === "string" ? r.value : r.value[locale];
  }
  return "—";
}

export function CompareTable({ products, locale, dict }: { products: ProductView[]; locale: Locale; dict: Dictionary }) {
  const cols: { label: string; key: string }[] = [
    { label: dict.specs.drive, key: "drive" },
    { label: `${dict.specs.motorPower} / ${dict.specs.cuttingForce}`, key: "power" },
    { label: dict.specs.weight, key: "weight" },
  ];
  return (
    <div className="relative mt-12 overflow-x-auto rounded-[28px] border border-line bg-surface">
      <table className="w-full min-w-[640px] text-start text-[15px]">
        <caption className="sr-only">{dict.home.compareTitle}</caption>
        <thead>
          <tr className="border-b border-line bg-surface-2/60 text-xs uppercase tracking-wider text-ink-3">
            <th scope="col" className="px-6 py-4 text-start font-semibold">
              {dict.common.model}
            </th>
            {cols.map((c) => (
              <th key={c.key} scope="col" className="px-6 py-4 text-start font-semibold">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((p) => {
            const power = specValue(p, "motorPower", locale) !== "—" ? specValue(p, "motorPower", locale) : specValue(p, "cuttingForce", locale);
            return (
              <tr key={p.slug} className="transition hover:bg-surface-2/50">
                <th scope="row" className="px-6 py-4 text-start">
                  <Link href={href(locale, "products", p.slug)} className="group flex items-center gap-4">
                    <span className="studio relative hidden h-12 w-16 shrink-0 overflow-hidden rounded-xl sm:block">
                      <Image src={p.cover} alt={p.imageAlt} fill sizes="64px" className="render object-contain p-1" />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-brand">{p.name}</span>
                      <span className="block text-xs font-semibold text-accent">{p.modelCode}</span>
                    </span>
                  </Link>
                </th>
                <td className="px-6 py-4 text-ink-2">{dict.drive[p.drive]}</td>
                <td className="px-6 py-4 font-medium text-ink" dir="ltr">
                  {power}
                </td>
                <td className="px-6 py-4 text-ink-2" dir="ltr">
                  {specValue(p, "weight", locale)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RefRow({ items, countries }: { items: ReferenceView[]; countries: Record<string, string> }) {
  return (
  <>
    {items.map((r) => (
      <span key={r.id} className="inline-flex shrink-0 items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 text-[15px] font-medium text-ink-2 shadow-[var(--shadow-sm)]">
        <Flag code={r.country} label={countries[r.country] ?? r.country} />
        {r.name}
      </span>
    ))}
  </>
);
}

export function ReferenceMarquee({ references, dict }: { references: ReferenceView[]; dict: Dictionary }) {
  const half = Math.ceil(references.length / 2);
  return (
    <div className="mt-12 space-y-4" aria-label={dict.home.referencesTitle}>
      <Marquee duration={70}>
        <RefRow items={references.slice(0, half)} countries={dict.references.countries} />
      </Marquee>
      <Marquee duration={80} reverse>
        <RefRow items={references.slice(half)} countries={dict.references.countries} />
      </Marquee>
    </div>
  );
}

export function NewsCard({ n, locale, dict }: { n: NewsView; locale: Locale; dict: Dictionary }) {
  return (
    <SpotlightCard className="h-full rounded-[26px] border border-line bg-surface">
      <Link href={href(locale, "news", n.slug)} className="group flex h-full flex-col p-2.5">
        <span className="relative block aspect-[12/7] overflow-hidden rounded-[20px] bg-surface-2">
          <Image src={n.cover} alt={n.title} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </span>
        <span className="flex flex-1 flex-col px-3 pb-3 pt-5">
          <time dateTime={n.publishedAt} className="text-xs font-semibold uppercase tracking-wider text-ink-3">
            {formatDate(n.publishedAt, locale)}
          </time>
          <span className="font-display mt-2 block text-xl font-bold leading-snug text-ink group-hover:text-brand">{n.title}</span>
          <span className="mt-2 line-clamp-2 block text-[15px] text-ink-2">{n.excerpt}</span>
          <span className="mt-auto pt-4 text-sm font-semibold text-brand">{dict.common.readMore} <span aria-hidden className="inline-block rtl:-scale-x-100">→</span></span>
        </span>
      </Link>
    </SpotlightCard>
  );
}

export function CtaBand({
  locale,
  dict,
  phone,
  email,
  quoteHref,
  title,
  text,
}: {
  locale: Locale;
  dict: Dictionary;
  phone: string;
  email: string;
  quoteHref?: string;
  title?: string;
  text?: string;
}) {
  return (
    <Container>
      <Reveal>
        <div className="noise relative isolate overflow-hidden rounded-[36px] bg-[var(--hero-bg)] px-6 py-14 text-white sm:px-12 sm:py-20">
          <div aria-hidden className="absolute -end-20 -top-20 -z-10 size-[28rem] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.6),transparent)] blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 -start-10 -z-10 size-[24rem] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(90_170_255/0.3),transparent)] blur-3xl [animation-delay:-3s]" />
          <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-display-lg font-bold text-balance">{title ?? dict.home.ctaTitle}</h2>
              <p className="mt-5 max-w-xl text-lg text-white/70">{text ?? dict.home.ctaText}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={quoteHref ?? href(locale, "quote")} variant="white">
                  {dict.nav.quote}
                </ButtonLink>
                <ButtonLink href={href(locale, "contact")} variant="light">
                  {dict.nav.contact}
                </ButtonLink>
              </div>
            </div>
            <div className="space-y-3">
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/8 p-4 transition hover:bg-white/15">
                <span className="grid size-11 place-items-center rounded-xl bg-white/10">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="block text-xs text-white/60">{dict.common.call}</span>
                  <span className="block font-semibold" dir="ltr">
                    {phone}
                  </span>
                </span>
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/8 p-4 transition hover:bg-white/15">
                <span className="grid size-11 place-items-center rounded-xl bg-white/10">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block text-xs text-white/60">{dict.contact.email}</span>
                  <span className="block font-semibold">{email}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
