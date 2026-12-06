import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, resolvePublicPath } from "@/lib/i18n/config";
import { LEGACY_REDIRECTS } from "@/lib/i18n/legacy-redirects";

const SESSION_COOKIE = "gt_admin";
const INTERNAL = "x-gt-internal";

function base(request: NextRequest) {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  return process.env.NODE_ENV === "production" && env ? env : new URL(request.url).origin;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Kendi rewrite'ımızdan dönen iç istek: dokunma.
  if (request.headers.get(INTERNAL) === "1") return NextResponse.next();

  // Admin: oturum çerezi yoksa girişe (asıl doğrulama sunucu tarafında requireAdmin ile).
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname !== "/admin/login" && !request.cookies.has(SESSION_COOKIE)) {
      return NextResponse.redirect(new URL("/admin/login", base(request)));
    }
    return NextResponse.next();
  }

  const clean = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  // Eski site URL'leri → 301 (tek adım).
  const legacy = LEGACY_REDIRECTS[decodeURIComponent(clean)];
  if (legacy) return NextResponse.redirect(new URL(legacy + search, base(request)), 301);

  // Varsayılan dil öneki (/en/...) → öneksiz.
  if (clean === `/${DEFAULT_LOCALE}` || clean.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const target = clean.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(new URL(target + search, base(request)), 301);
  }

  // Sondaki "/" → kaldır.
  if (clean !== pathname) return NextResponse.redirect(new URL(clean + search, base(request)), 308);

  const { locale, internalPath, known } = resolvePublicPath(pathname);
  const headers = new Headers(request.headers);
  headers.set(INTERNAL, "1");
  headers.set("x-gt-locale", locale);
  const url = request.nextUrl.clone();
  // Bilinmeyen segment (ör. /tr/products) iç yola sızmasın → 404 sayfası.
  url.pathname = known ? internalPath : `/${locale}/__not-found`;
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  matcher: ["/((?!_next|api|media|brand|uploads|.*\\..*).*)"],
};
