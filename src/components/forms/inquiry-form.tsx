"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitInquiry, type InquiryState } from "@/lib/inquiry";
import { ButtonInner, buttonClass } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

type Labels = {
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  product: string;
  productAny: string;
  quantity: string;
  subject: string;
  message: string;
  messagePlaceholder: string;
  consent: string;
  privacy: string;
  success: string;
  error: string;
  invalid: string;
  send: string;
  sending: string;
  required: string;
};

const input =
  "peer block w-full min-h-12 rounded-2xl border border-line-strong bg-surface px-4 pb-2.5 pt-6 text-[15px] text-ink outline-none transition placeholder:text-transparent focus:border-brand focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-accent";

function Field({ name, label, type = "text", required, invalid, autoComplete, dir }: { name: string; label: string; type?: string; required?: boolean; invalid?: boolean; autoComplete?: string; dir?: string }) {
  return (
    <div className="relative">
      <input id={`f-${name}`} name={name} type={type} required={required} placeholder={label} aria-invalid={invalid || undefined} autoComplete={autoComplete} dir={dir} className={input} />
      <label htmlFor={`f-${name}`} className="pointer-events-none absolute start-4 top-2 text-xs font-medium text-ink-3">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
    </div>
  );
}

export function InquiryForm({
  type,
  locale,
  labels,
  privacyHref,
  products,
  defaultProducts = [],
}: {
  type: "CONTACT" | "QUOTE";
  locale: string;
  labels: Labels;
  privacyHref: string;
  products?: { key: string; name: string; modelCode: string }[];
  defaultProducts?: string[];
}) {
  const [state, action, pending] = useActionState<InquiryState, FormData>(submitInquiry, {});
  const ref = useRef<HTMLFormElement>(null);
  const pathname = usePathname();
  const bad = new Set(state.fields ?? []);
  useEffect(() => {
    if (state.ok) ref.current?.reset();
  }, [state.ok]);

  if (state.ok) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-line bg-surface p-10 text-center" role="status">
        <CheckCircle2 className="mx-auto size-14 text-[#16a34a]" />
        <p className="font-display mt-5 text-2xl font-bold text-ink">{labels.success}</p>
      </motion.div>
    );
  }

  return (
    <form ref={ref} action={action} className="relative space-y-4">
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="sourceUrl" value={pathname} />
      <div aria-hidden className="absolute -start-[9999px] h-0 overflow-hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {products && (
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-ink">{labels.product}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {products.map((p) => (
              <label key={p.key} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-line-strong bg-surface px-4 py-2.5 transition has-[:checked]:border-brand has-[:checked]:bg-brand-soft">
                <input type="checkbox" name="product" value={`${p.name} (${p.modelCode})`} defaultChecked={defaultProducts.includes(p.key)} className="size-4 accent-[var(--brand)]" />
                <span className="text-sm font-medium text-ink">
                  {p.name} <span className="text-xs text-accent">{p.modelCode}</span>
                </span>
              </label>
            ))}
            <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-line-strong px-4 py-2.5 has-[:checked]:border-brand">
              <input type="checkbox" name="product" value={labels.productAny} className="size-4 accent-[var(--brand)]" />
              <span className="text-sm text-ink-2">{labels.productAny}</span>
            </label>
          </div>
        </fieldset>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label={labels.name} required invalid={bad.has("name")} autoComplete="name" />
        <Field name="email" label={labels.email} type="email" required invalid={bad.has("email")} autoComplete="email" dir="ltr" />
        <Field name="phone" label={labels.phone} type="tel" autoComplete="tel" dir="ltr" />
        <Field name="company" label={labels.company} autoComplete="organization" />
        {type === "QUOTE" ? (
          <>
            <Field name="country" label={labels.country} autoComplete="country-name" />
            <Field name="quantity" label={labels.quantity} />
          </>
        ) : (
          <div className="sm:col-span-2">
            <Field name="subject" label={labels.subject} />
          </div>
        )}
      </div>
      <div className="relative">
        <textarea id="f-message" name="message" required rows={5} placeholder={labels.messagePlaceholder} aria-invalid={bad.has("message") || undefined} className={cn(input, "min-h-36 resize-y placeholder:text-ink-3/70")} />
        <label htmlFor="f-message" className="pointer-events-none absolute start-4 top-2 text-xs font-medium text-ink-3">
          {labels.message}
          <span className="text-accent"> *</span>
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm text-ink-2">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-[var(--brand)]" aria-invalid={bad.has("consent") || undefined} />
        <span>
          {labels.consent}{" "}
          <Link href={privacyHref} className="font-semibold text-brand underline-offset-2 hover:underline">
            {labels.privacy}
          </Link>
        </span>
      </label>

      <AnimatePresence>
        {state.error && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0 }} role="alert" className="rounded-2xl bg-accent-soft px-4 py-3 text-sm font-medium text-accent">
            {state.error === "invalid" ? labels.invalid : labels.error}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={pending}
        className={buttonClass("primary", "md", "w-full disabled:opacity-70 sm:w-auto")}
      >
        <ButtonInner icon={pending ? <Loader2 className="size-[18px] animate-spin" /> : <Send className="size-[18px] rtl:-scale-x-100" />}>{pending ? labels.sending : labels.send}</ButtonInner>
      </button>
    </form>
  );
}
