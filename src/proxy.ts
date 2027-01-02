import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  localeCookie,
  localeHeader,
  locales,
  type Locale,
} from "./lib/i18n/config";
import { splitLocaleSegment } from "./lib/i18n/routes";

/**
 * Serves every page at a locale-specific URL: the language lives right
 * after the domain, e.g. polityra.org/en/about and polityra.org/fi/about.
 *
 * Difference from the CMS: instead of translating each route slug, the
 * locale is its own first path segment. Prefixed URLs are rewritten to the
 * canonical (unprefixed) page component — the browser URL keeps the prefix
 * and a request header tells the app which language to render. Unprefixed
 * URLs redirect to their locale-prefixed version, decided by the "lang"
 * cookie, then the Accept-Language header, then the default language.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const routed = splitLocaleSegment(pathname);

  if (routed) {
    // /en/about → render /about in English; /fi/about → render /about in
    // Finnish. Nested sub-paths ride along: /fi/docs/setup → /docs/setup.
    const headers = new Headers(request.headers);
    headers.set(localeHeader, routed.locale);

    const url = request.nextUrl.clone();
    url.pathname = routed.rest === "" ? "/" : routed.rest;
    return NextResponse.rewrite(url, { request: { headers } });
  }

  // No locale prefix: send the visitor to the same page under their
  // language, e.g. /about → /en/about or /fi/about.
  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 307);
}

/** Cookie → Accept-Language → default, the same order the server uses. */
function detectLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  if (isLocale(saved)) return saved;

  const accept = request.headers.get("accept-language") ?? "";
  for (const part of accept.split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase().split("-")[0];
    const match = locales.find((l) => l === tag);
    if (match) return match;
  }

  return defaultLocale;
}

export const config = {
  matcher: [
    // Every page route. Framework internals and public assets are skipped
    // entirely so redirects never touch them.
    "/((?!api|_next|flags|images|favicon\\.ico|logo\\.png|android-chrome|apple-touch-icon|robots\\.txt|sitemap\\.xml|site\\.webmanifest).*)",
  ],
};
