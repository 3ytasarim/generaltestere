"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { href, type Locale } from "@/lib/i18n/config";

const KEY = "gt-consent";
const TEXT: Record<Locale, { msg: string; accept: string; reject: string; more: string }> = {
  en: { msg: "We use analytics cookies only with your consent to improve this site.", accept: "Accept", reject: "Decline", more: "Privacy policy" },
  tr: { msg: "Siteyi geliştirmek için analiz çerezlerini yalnızca onayınızla kullanıyoruz.", accept: "Kabul et", reject: "Reddet", more: "Gizlilik politikası" },
  ru: { msg: "Мы используем аналитические cookie только с вашего согласия.", accept: "Принять", reject: "Отклонить", more: "Политика конфиденциальности" },
  ar: { msg: "نستخدم ملفات تعريف الارتباط التحليلية بموافقتك فقط لتحسين الموقع.", accept: "قبول", reject: "رفض", more: "سياسة الخصوصية" },
};

/** GTM + Consent Mode v2: varsayılan "denied"; yalnızca kullanıcı onaylarsa analytics_storage açılır. gtmId boşsa hiçbir şey yüklenmez. */
export function Analytics({ gtmId, locale }: { gtmId: string; locale: Locale }) {
  const [choice, setChoice] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    try {
      // localStorage yalnızca istemcide okunabilir; banner hidrasyondan sonra gösterilir.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChoice(localStorage.getItem(KEY));
    } catch {
      setChoice(null);
    }
  }, []);

  const decide = (v: "granted" | "denied") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    setChoice(v);
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.("consent", "update", { analytics_storage: v });
  };

  const t = TEXT[locale];
  return (
    <>
      <Script id="gtm-consent" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;var c=null;try{c=localStorage.getItem('${KEY}')}catch(e){}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c==='granted'?'granted':'denied'});`}
      </Script>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
      </Script>
      {choice === null && (
        <div role="dialog" aria-label={t.more} className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 p-4 text-sm shadow-2xl backdrop-blur-xl sm:bottom-5">
          <p className="text-[var(--ink-2,inherit)]">
            {t.msg}{" "}
            <Link href={href(locale, "privacy")} className="underline underline-offset-2">
              {t.more}
            </Link>
          </p>
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" onClick={() => decide("denied")} className="min-h-11 rounded-xl border border-[var(--line)] px-4 font-semibold">
              {t.reject}
            </button>
            <button type="button" onClick={() => decide("granted")} className="min-h-11 rounded-xl bg-[var(--brand)] px-4 font-semibold text-white">
              {t.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
