"use client";

import Image from "next/image";
import { useActionState, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, ImageUp, Loader2, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { inputCls } from "./ui";

type State = { ok?: boolean; error?: string; message?: string };
type FormAction = (prev: State, form: FormData) => Promise<State>;

/** useActionState sarmalayıcısı: sonucu cam bir bildirim satırında gösterir. */
export function ActionForm({ action, children, className }: { action: FormAction; children: ReactNode; className?: string }) {
  const [state, run] = useActionState(action, {} as State);
  return (
    // React 19 her action sonrası formu sıfırlar; hata mesajında yazılanlar kaybolmasın diye engellenir.
    <form action={run} onReset={(e) => e.preventDefault()} className={className}>
      {children}
      {(state.error || state.message) && (
        <p
          role="status"
          className={cn(
            "mt-5 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm",
            state.error ? "border-red-400/25 bg-red-500/10 text-red-200" : "border-emerald-400/25 bg-emerald-500/10 text-emerald-200",
          )}
        >
          {state.error ? <TriangleAlert className="size-4 shrink-0" /> : <CheckCircle2 className="size-4 shrink-0" />}
          {state.error ?? state.message}
        </p>
      )}
    </form>
  );
}

export function SubmitButton({ children, variant = "primary", className }: { children: ReactNode; variant?: "primary" | "danger" | "ghost"; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition disabled:opacity-60",
        variant === "primary" && "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_10px_30px_-12px_rgb(37_99_235/0.9)] hover:brightness-110",
        variant === "ghost" && "border border-white/10 bg-white/[0.05] text-white/85 hover:bg-white/10",
        variant === "danger" && "border border-red-400/25 bg-red-500/10 text-red-200 hover:bg-red-500/20",
        className,
      )}
    >
      {pending && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
}

/** Silme gibi geri alınamaz işlemler için onaylı buton. */
export function ConfirmButton({ children, message = "Bu kayıt kalıcı olarak silinecek. Emin misiniz?", className }: { children: ReactNode; message?: string; className?: string }) {
  return (
    <button
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
      className={cn("inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-red-400/25 bg-red-500/10 px-4 text-sm font-semibold text-red-200 transition hover:bg-red-500/20", className)}
    >
      {children}
    </button>
  );
}

/** Dil sekmeleri: tüm paneller DOM'da kalır (form gönderimi için), yalnızca görünürlük değişir. */
export function Tabs({ tabs, children }: { tabs: { id: string; label: string; warn?: boolean }[]; children: (id: string) => ReactNode }) {
  const [active, setActive] = useState(tabs[0].id);
  return (
    <div>
      <div role="tablist" className="mb-5 inline-flex flex-wrap gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className={cn("relative min-h-10 rounded-xl px-4 text-sm font-semibold transition", active === t.id ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]" : "text-white/55 hover:text-white")}
          >
            {t.label}
            {t.warn && <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-amber-400" aria-label="eksik" />}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" hidden={active !== t.id}>
          {children(t.id)}
        </div>
      ))}
    </div>
  );
}

type UploadAction = (prev: State & { url?: string }, form: FormData) => Promise<State & { url?: string }>;

/** Görsel yolu alanı + panelden yükleme. Yüklenen dosyanın yolu alana yazılır. */
export function ImageField({ name, defaultValue, upload, nameHint, label = "Görsel" }: { name: string; defaultValue?: string; upload: UploadAction; nameHint?: string; label?: string }) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string>();
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(file?: File) {
    if (!file) return;
    setBusy(true);
    setErr(undefined);
    const fd = new FormData();
    fd.set("file", file);
    if (nameHint) fd.set("name", nameHint);
    const res = await upload({}, fd);
    setBusy(false);
    if (res.url) setValue(res.url);
    else setErr(res.error ?? "Yüklenemedi");
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/55">{label}</span>
      <div className="flex gap-3">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white">
          {value ? <Image src={value} alt="" fill sizes="80px" className="object-contain p-1" unoptimized={value.startsWith("/uploads/")} /> : null}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input name={name} value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} placeholder="/media/... veya /uploads/..." />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 text-xs font-semibold text-white/80 hover:bg-white/10 disabled:opacity-60"
            >
              {busy ? <Loader2 className="size-3.5 animate-spin" /> : <ImageUp className="size-3.5" />}
              Bilgisayardan yükle
            </button>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={(e) => onFile(e.target.files?.[0])} />
            {err && <span className="text-xs text-red-300">{err}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Galeri: satır başına bir yol; yükleme yeni satır ekler. */
export function GalleryField({ name, defaultValue, upload, nameHint }: { name: string; defaultValue: string[]; upload: UploadAction; nameHint?: string }) {
  const [items, setItems] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string>();
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setErr(undefined);
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.set("file", file);
      if (nameHint) fd.set("name", nameHint);
      const res = await upload({}, fd);
      if (res.url) setItems((x) => [...x, res.url!]);
      else setErr(res.error ?? "Yüklenemedi");
    }
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/55">Galeri</span>
      <input type="hidden" name={name} value={items.join("\n")} />
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {items.map((src, i) => (
          <div key={src + i} className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-white">
            <Image src={src} alt="" fill sizes="120px" className="object-contain p-1" unoptimized={src.startsWith("/uploads/")} />
            <div className="absolute inset-x-1 bottom-1 flex justify-between gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
              <button type="button" aria-label="Sola taşı" disabled={i === 0} onClick={() => setItems((x) => swap(x, i, i - 1))} className="grid size-7 place-items-center rounded-md bg-black/70 text-xs text-white disabled:opacity-30">
                ←
              </button>
              <button type="button" aria-label="Kaldır" onClick={() => setItems((x) => x.filter((_, j) => j !== i))} className="grid size-7 place-items-center rounded-md bg-red-600/90 text-xs text-white">
                ✕
              </button>
              <button type="button" aria-label="Sağa taşı" disabled={i === items.length - 1} onClick={() => setItems((x) => swap(x, i, i + 1))} className="grid size-7 place-items-center rounded-md bg-black/70 text-xs text-white disabled:opacity-30">
                →
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
          className="grid aspect-square place-items-center rounded-xl border border-dashed border-white/20 text-white/50 transition hover:border-blue-400/50 hover:text-white disabled:opacity-60"
        >
          {busy ? <Loader2 className="size-5 animate-spin" /> : <ImageUp className="size-5" />}
        </button>
      </div>
      <input ref={fileRef} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={(e) => onFiles(e.target.files)} />
      {err && <p className="mt-2 text-xs text-red-300">{err}</p>}
    </div>
  );
}

function swap<T>(arr: T[], a: number, b: number) {
  const x = [...arr];
  [x[a], x[b]] = [x[b], x[a]];
  return x;
}
