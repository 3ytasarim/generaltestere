"use client";

import { usePathname } from "next/navigation";
import { href, resolvePublicPath, type Locale } from "@/lib/i18n/config";
import { ButtonLink, Container } from "@/components/ui/primitives";

type T = { title: string; text: string; cta: string; products: string };

export function NotFoundView({ texts }: { texts: Record<string, T> }) {
  const pathname = usePathname() ?? "/";
  const locale = resolvePublicPath(pathname).locale as Locale;
  const t = texts[locale] ?? texts.en;
  return (
    <section className="noise relative isolate grid min-h-[80vh] place-items-center overflow-hidden bg-[var(--hero-bg)] pt-24 text-white">
      <div aria-hidden className="absolute -top-1/3 start-1/4 -z-10 h-[60vh] w-[50vw] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.5),transparent)] blur-3xl" />
      <Container className="text-center">
        <p className="font-display text-[clamp(6rem,20vw,14rem)] font-extrabold leading-none tracking-tighter text-white/10">404</p>
        <h1 className="font-display text-display-md -mt-8 font-bold">{t.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">{t.text}</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href={href(locale)} variant="white">
            {t.cta}
          </ButtonLink>
          <ButtonLink href={href(locale, "products")} variant="light">
            {t.products}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
