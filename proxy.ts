import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * Routage i18n « préfixe seulement pour l'EN ».
 * - Les URL déjà préfixées par une locale (/fr, /en) passent telles quelles.
 * - Tout le reste (racine) est réécrit EN INTERNE vers /fr, sans changer l'URL
 *   visible : andoxa.fr/... reste propre et sert la version française.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocalePrefix) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Exclut _next, api et tout fichier statique (chemins contenant un « . »).
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
