import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Glass({ children, className, ...rest }: { children: ReactNode; className?: string } & ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative rounded-[24px] border border-white/10 bg-white/[0.05] shadow-[0_20px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function PageHeader({ title, text, actions }: { title: string; text?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">{title}</h1>
        {text && <p className="mt-1.5 text-sm text-white/55">{text}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export const inputCls =
  "w-full min-h-11 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-blue-400/50 focus:bg-white/[0.09] focus:ring-4 focus:ring-blue-500/15";

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/55">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-white/40">{hint}</span>}
    </label>
  );
}

export function Btn({
  children,
  variant = "primary",
  className,
  ...rest
}: { children: ReactNode; variant?: "primary" | "ghost" | "danger" } & ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition disabled:opacity-60",
        variant === "primary" && "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_10px_30px_-12px_rgb(37_99_235/0.9)] hover:brightness-110",
        variant === "ghost" && "border border-white/10 bg-white/[0.05] text-white/85 hover:bg-white/10",
        variant === "danger" && "border border-red-400/25 bg-red-500/10 text-red-200 hover:bg-red-500/20",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function BtnLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "ghost" }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition",
        variant === "primary" ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_10px_30px_-12px_rgb(37_99_235/0.9)] hover:brightness-110" : "border border-white/10 bg-white/[0.05] text-white/85 hover:bg-white/10",
      )}
    >
      {children}
    </Link>
  );
}

const STATUS: Record<string, string> = {
  NEW: "bg-blue-500/15 text-blue-200 border-blue-400/25",
  IN_PROGRESS: "bg-amber-500/15 text-amber-200 border-amber-400/25",
  DONE: "bg-emerald-500/15 text-emerald-200 border-emerald-400/25",
  SPAM: "bg-white/5 text-white/50 border-white/10",
};
export const STATUS_LABEL: Record<string, string> = { NEW: "Yeni", IN_PROGRESS: "İşlemde", DONE: "Tamamlandı", SPAM: "Spam" };

export function StatusPill({ status }: { status: string }) {
  return <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold", STATUS[status])}>{STATUS_LABEL[status] ?? status}</span>;
}
