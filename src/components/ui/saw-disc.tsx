import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Testere diski: dişler sabit hesaplanır, halka yavaşça döner, ürün ortadaki açık zeminde durur. */
const TEETH = (() => {
  const n = 44;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const b = ((i + 0.78) / n) * Math.PI * 2;
    pts.push(`${(250 + 232 * Math.cos(a)).toFixed(1)} ${(250 + 232 * Math.sin(a)).toFixed(1)}`);
    pts.push(`${(250 + 249 * Math.cos(b)).toFixed(1)} ${(250 + 249 * Math.sin(b)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
})();

export function SawTeeth({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" aria-hidden className={cn("absolute inset-0 size-full fill-[var(--studio-to)]", className)}>
      <path d={TEETH} />
    </svg>
  );
}

export function SawDisc({ children, className, spin = true }: { children?: ReactNode; className?: string; spin?: boolean }) {
  return (
    <div className={cn("relative aspect-square", className)}>
      <SawTeeth className={cn(spin && "animate-saw")} />
      <div className="studio absolute inset-[4.5%] isolate overflow-hidden rounded-full">{children}</div>
    </div>
  );
}
