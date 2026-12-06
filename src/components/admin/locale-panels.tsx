"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { inputCls } from "./ui";
import { Tabs } from "./client";

export type PanelField = { name: string; label: string; value?: string | null; rows?: number; hint?: string; required?: boolean; ltr?: boolean; counter?: number };
export type Panel = { id: string; label: string; warn?: boolean; dir: "ltr" | "rtl"; fields: PanelField[] };

/** Dil sekmeli form alanları; adlar `${locale}.${field}` biçiminde gönderilir. */
export function LocalePanels({ panels }: { panels: Panel[] }) {
  return (
    <Tabs tabs={panels.map(({ id, label, warn }) => ({ id, label, warn }))}>
      {(id) => {
        const panel = panels.find((p) => p.id === id)!;
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            {panel.fields.map((f) => (
              <FieldInput key={f.name} locale={panel.id} dir={panel.dir} field={f} />
            ))}
          </div>
        );
      }}
    </Tabs>
  );
}

function FieldInput({ locale, dir, field }: { locale: string; dir: "ltr" | "rtl"; field: PanelField }) {
  const [len, setLen] = useState((field.value ?? "").length);
  const name = `${locale}.${field.name}`;
  const wide = (field.rows ?? 0) > 2 || field.name === "summary";
  const over = field.counter && len > field.counter;
  return (
    <label className={cn("block", wide && "sm:col-span-2")}>
      <span className="mb-1.5 flex justify-between text-xs font-semibold uppercase tracking-wider text-white/55">
        <span>
          {field.label}
          {field.required && <span className="text-blue-300"> *</span>}
        </span>
        {field.counter && <span className={cn("normal-case tabular-nums", over ? "text-amber-300" : "text-white/35")}>{len}</span>}
      </span>
      {field.rows ? (
        <textarea name={name} rows={field.rows} defaultValue={field.value ?? ""} dir={field.ltr ? "ltr" : dir} onChange={(e) => setLen(e.target.value.length)} className={cn(inputCls, "resize-y leading-relaxed")} />
      ) : (
        <input name={name} defaultValue={field.value ?? ""} dir={field.ltr ? "ltr" : dir} onChange={(e) => setLen(e.target.value.length)} className={inputCls} />
      )}
      {field.hint && <span className="mt-1 block text-xs text-white/40">{field.hint}</span>}
    </label>
  );
}
