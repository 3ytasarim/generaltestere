"use client";

import type { ReactNode } from "react";

export function PrintButton({ label, icon }: { label: string; icon?: ReactNode }) {
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink-2 hover:text-brand">
      {icon}
      {label}
    </button>
  );
}
