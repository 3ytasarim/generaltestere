import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "../../globals.css";

const body = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const display = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-display-face", display: "swap", weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: { default: "Yönetim Paneli", template: "%s · General Testere Panel" },
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};

/** Panel: koyu "glassy" tema — sabit aurora zemin üzerinde buzlu cam paneller. */
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" data-theme="dark" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-dvh bg-[#05070c] text-white antialiased">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -start-40 -top-40 size-[42rem] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.45),transparent)] blur-3xl" />
          <div className="absolute -end-40 top-1/3 size-[36rem] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.32),transparent)] blur-3xl [animation-delay:-3s]" />
          <div className="absolute -bottom-52 start-1/3 size-[40rem] animate-beam rounded-full bg-[radial-gradient(closest-side,rgb(211_47_47/0.28),transparent)] blur-3xl [animation-delay:-6s]" />
        </div>
        {children}
      </body>
    </html>
  );
}
