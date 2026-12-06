"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, Inbox, LayoutDashboard, LogOut, Menu, Newspaper, Package, Settings, Users2, X } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/admin", label: "Genel bakış", icon: LayoutDashboard },
  { href: "/admin/talepler", label: "Talepler", icon: Inbox, badge: true },
  { href: "/admin/urunler", label: "Ürünler", icon: Package },
  { href: "/admin/haberler", label: "Haberler", icon: Newspaper },
  { href: "/admin/referanslar", label: "Referanslar", icon: Users2 },
  { href: "/admin/ayarlar", label: "Ayarlar", icon: Settings },
];

export function Sidebar({ user, newCount, logout }: { user: { name: string; email: string }; newCount: number; logout: () => Promise<void> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = (
    <nav className="flex flex-1 flex-col gap-1">
      {NAV.map((n) => {
        const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className={cn(
              "group relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition",
              active ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]" : "text-white/60 hover:bg-white/[0.06] hover:text-white",
            )}
          >
            {active && <span className="absolute start-0 top-2 bottom-2 w-0.5 rounded-full bg-blue-400" />}
            <n.icon className="size-[18px]" />
            {n.label}
            {n.badge && newCount > 0 && <span className="ms-auto rounded-full bg-blue-500 px-2 py-0.5 text-[11px] font-bold">{newCount}</span>}
          </Link>
        );
      })}
      <a href="/" target="_blank" className="mt-2 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-white/60 hover:bg-white/[0.06] hover:text-white">
        <ExternalLink className="size-[18px]" />
        Siteyi görüntüle
      </a>
    </nav>
  );
  const footer = (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-bold">{user.name.slice(0, 1)}</span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">{user.name}</span>
          <span className="block truncate text-xs text-white/50">{user.email}</span>
        </span>
      </div>
      <form action={logout} className="mt-3">
        <button className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/10 text-sm text-white/70 hover:bg-white/10 hover:text-white">
          <LogOut className="size-4" /> Çıkış yap
        </button>
      </form>
    </div>
  );
  return (
    <>
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-[#05070c]/70 px-4 backdrop-blur-xl lg:hidden">
        <Logo className="h-8" invert />
        <button type="button" aria-label="Menü" onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-xl hover:bg-white/10">
          <Menu className="size-5" />
        </button>
      </div>
      <aside className="fixed inset-y-3 start-3 z-30 hidden w-64 flex-col rounded-[28px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-2xl lg:flex">
        <div className="mb-8 px-2 pt-2">
          <Logo className="h-9" invert />
        </div>
        {nav}
        {footer}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Kapat" className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 start-0 flex w-72 flex-col border-e border-white/10 bg-[#0a0e16]/95 p-4 backdrop-blur-2xl">
            <div className="mb-6 flex items-center justify-between px-2 pt-2">
              <Logo className="h-9" invert />
              <button type="button" aria-label="Kapat" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-xl hover:bg-white/10">
                <X className="size-5" />
              </button>
            </div>
            {nav}
            {footer}
          </aside>
        </div>
      )}
    </>
  );
}
