import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "./brand-icons";

export type Variant = "primary" | "secondary" | "white" | "light" | "whatsapp";

/* Her varyant kendi zemin + metin + disk renklerini taşır; className ile renk EZİLMEZ (cn() çakışma çözmez). */
const VARIANTS: Record<Variant, { root: string; disc: string }> = {
  primary: { root: "bg-brand text-brand-ink hover:bg-brand-strong", disc: "bg-brand-ink text-brand" },
  secondary: { root: "bg-surface text-ink ring-1 ring-inset ring-line-strong hover:ring-brand", disc: "bg-brand text-brand-ink" },
  white: { root: "bg-white text-[#00305f] hover:bg-[#eaf2fb]", disc: "bg-[#004b96] text-white" },
  light: { root: "text-white ring-1 ring-inset ring-white/35 hover:bg-white/10 hover:ring-white/70", disc: "bg-white text-[#004b96]" },
  whatsapp: { root: "bg-surface text-ink ring-1 ring-inset ring-line-strong hover:ring-[#25d366]", disc: "bg-[#25d366] text-white" },
};

export function buttonClass(variant: Variant = "primary", size: "sm" | "md" = "md", className?: string) {
  return cn(
    "group/btn inline-flex shrink-0 items-center justify-between rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform] duration-300 active:scale-[0.97]",
    size === "md" ? "min-h-13 gap-4 ps-6 pe-1.5 text-[15px]" : "min-h-11 gap-3 ps-4.5 pe-1 text-sm",
    VARIANTS[variant].root,
    className,
  );
}

/** Buton içi: yazı yukarı kayar, diskteki ikon çıkıp yeniden girer. */
export function ButtonInner({ children, variant = "primary", size = "md", icon }: { children: ReactNode; variant?: Variant; size?: "sm" | "md"; icon?: ReactNode }) {
  const ic = icon ?? <ArrowUpRight className={cn("rtl:-scale-x-100", size === "md" ? "size-[18px]" : "size-4")} strokeWidth={2.4} />;
  return (
    <>
      <span className="relative block overflow-hidden leading-6">
        <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:-translate-y-full">{children}</span>
        <span aria-hidden className="absolute inset-x-0 top-full block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:-translate-y-full">
          {children}
        </span>
      </span>
      <span aria-hidden className={cn("relative grid shrink-0 place-items-center overflow-hidden rounded-full", size === "md" ? "size-10" : "size-9", VARIANTS[variant].disc)}>
        <span className="col-start-1 row-start-1 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-[220%] group-hover/btn:-translate-y-[220%] rtl:group-hover/btn:-translate-x-[220%]">{ic}</span>
        <span className="col-start-1 row-start-1 -translate-x-[220%] translate-y-[220%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 rtl:translate-x-[220%] rtl:group-hover/btn:translate-x-0">{ic}</span>
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon,
  ...rest
}: { href: string; children: ReactNode; variant?: Variant; size?: "sm" | "md"; icon?: ReactNode } & Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      <ButtonInner variant={variant} size={size} icon={icon}>
        {children}
      </ButtonInner>
    </Link>
  );
}

export function WhatsAppButton({ href, children, size = "md", className, label }: { href: string; children: ReactNode; size?: "sm" | "md"; className?: string; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={buttonClass("whatsapp", size, className)}>
      <ButtonInner variant="whatsapp" size={size} icon={<WhatsAppIcon className={size === "md" ? "size-5" : "size-[18px]"} />}>
        {children}
      </ButtonInner>
    </a>
  );
}

export function Eyebrow({ children, className, tone = "brand" }: { children: ReactNode; className?: string; tone?: "brand" | "light" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em]",
        tone === "brand" ? "text-brand" : "text-white/70",
        className,
      )}
    >
      <span aria-hidden className={cn("h-px w-6", tone === "brand" ? "bg-brand" : "bg-white/50")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "start",
  as: H = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  align?: "start" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow className={cn(align === "center" && "justify-center")}>{eyebrow}</Eyebrow>}
      <H className="font-display text-display-lg mt-4 font-semibold text-balance text-ink">{title}</H>
      {text && <p className="mt-5 text-lg leading-relaxed text-pretty text-ink-2">{text}</p>}
    </div>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10", className)}>{children}</div>;
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-ink-2", className)}>
      {children}
    </span>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
