"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";

type Alt = Partial<Record<Locale, string>> | null;
const Ctx = createContext<{ alt: Alt; setAlt: (a: Alt) => void }>({ alt: null, setAlt: () => {} });

export function AlternatesProvider({ children }: { children: ReactNode }) {
  const [alt, setAlt] = useState<Alt>(null);
  return <Ctx.Provider value={{ alt, setAlt }}>{children}</Ctx.Provider>;
}

export const useAlternates = () => useContext(Ctx).alt;

/** Ürün/haber gibi dile özgü slug'lı sayfalar, dil değiştiricinin doğru hedefi bilmesi için kaydeder. */
export function RegisterAlternates({ paths }: { paths: Partial<Record<Locale, string>> }) {
  const { setAlt } = useContext(Ctx);
  const key = JSON.stringify(paths);
  useEffect(() => {
    setAlt(JSON.parse(key));
    return () => setAlt(null);
  }, [key, setAlt]);
  return null;
}
