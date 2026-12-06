"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { login, type LoginState } from "./actions";

const field =
  "w-full min-h-12 rounded-2xl border border-white/10 bg-white/[0.06] ps-11 pe-4 text-[15px] text-white outline-none transition placeholder:text-white/35 focus:border-white/30 focus:bg-white/[0.09] focus:ring-4 focus:ring-blue-500/20";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="mt-8 space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-white/60">E-posta</span>
        <span className="relative block">
          <Mail className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-white/40" />
          <input name="email" type="email" required autoComplete="username" placeholder="ornek@generaltestere.com" className={field} />
        </span>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-white/60">Şifre</span>
        <span className="relative block">
          <Lock className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-white/40" />
          <input name="password" type={show ? "text" : "password"} required autoComplete="current-password" placeholder="••••••••" className={`${field} pe-12`} />
          <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Şifreyi gizle" : "Şifreyi göster"} className="absolute end-1.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-xl text-white/50 hover:text-white">
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </span>
      </label>
      {state.error && (
        <p role="alert" className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 font-semibold shadow-[0_12px_40px_-12px_rgb(37_99_235/0.9)] transition hover:brightness-110 disabled:opacity-70"
      >
        {pending && <Loader2 className="size-4 animate-spin" />}
        Giriş yap
      </button>
    </form>
  );
}
