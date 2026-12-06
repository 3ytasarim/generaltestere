import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, JsonLd } from "@/components/ui/primitives";
import { Reveal, WordsReveal } from "@/components/ui/motion";
import { breadcrumbLd } from "@/lib/json-ld";

/** Breadcrumb + BreadcrumbList şeması (koyu zemin üzerinde). */
export function Breadcrumbs({ crumbs, label }: { crumbs: { name: string; path: string }[]; label: string }) {
  return (
    <>
      <nav aria-label={label}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3.5 rtl:-scale-x-100" aria-hidden />}
              {i < crumbs.length - 1 ? (
                <Link href={c.path} className="hover:text-white">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-white/90">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

/** İç sayfa başlığı: koyu ışın zemin + breadcrumb (BreadcrumbList şeması dahil). */
export function PageHero({
  title,
  lead,
  crumbs,
  breadcrumbLabel,
  children,
}: {
  title: string;
  lead?: string;
  crumbs: { name: string; path: string }[];
  breadcrumbLabel: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="noise relative isolate overflow-hidden bg-[var(--hero-bg)] pb-16 pt-32 text-white sm:pb-20 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-1/2 start-[-10%] h-[70vh] w-[60vw] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.5),transparent)] blur-3xl" />
        <div className="absolute -bottom-1/2 end-[-10%] h-[60vh] w-[50vw] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(90_170_255/0.25),transparent)] blur-3xl [animation-delay:-5s]" />
      </div>
      <Container>
        <Breadcrumbs crumbs={crumbs} label={breadcrumbLabel} />
        <h1 className="font-display text-display-lg mt-6 max-w-4xl font-bold text-balance">
          <WordsReveal text={title} />
        </h1>
        {lead && (
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{lead}</p>
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
