import { locales, type Locale } from "./config";

/**
 * Locale-specific URLs for the Polityra website.
 *
 * Difference from the CMS: instead of translating each route slug
 * (/features → /ominaisuudet), every page simply lives under a locale
 * prefix right after the domain — /en/about and /fi/about. The canonical
 * (unprefixed) paths keep rendering the pages; the proxy rewrites the
 * prefixed URL to the canonical path and tells the app which language to
 * render via a request header, while the browser URL keeps the prefix.
 */

/** Splits "/fi/about/x" into { locale: "fi", rest: "/about/x" }. */
export function splitLocaleSegment(
  pathname: string,
): { locale: Locale; rest: string } | null {
  const withoutLeading = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  if (!withoutLeading) return null;

  const slash = withoutLeading.indexOf("/");
  const segment = slash === -1 ? withoutLeading : withoutLeading.slice(0, slash);
  if (!locales.includes(segment as Locale)) return null;

  return {
    locale: segment as Locale,
    rest: slash === -1 ? "" : withoutLeading.slice(slash),
  };
}

/** The canonical path for a locale-prefixed URL: "/fi/about" → "/about", "/fi" → "/". */
export function canonicalPath(localePathname: string): string {
  const split = splitLocaleSegment(localePathname);
  if (!split) return localePathname;
  return split.rest === "" ? "/" : split.rest;
}

/**
 * Prefixes an internal href with the locale: "/" → "/fi" or "/en",
 * "/about" → "/fi/about". External URLs, anchors, asset paths and hrefs
 * that already carry a locale prefix are returned unchanged, so it is safe
 * to apply to any href.
 */
export function localizedHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (splitLocaleSegment(href)) return href;
  return `/${locale}${href === "/" ? "" : href}`;
}

/**
 * Rewrites the locale prefix of a path to another language, preserving the
 * rest of the path, query strings and hash fragments. Returns null for
 * paths without a locale prefix (the caller can fall back to a reload).
 */
export function localeSwitchPath(
  pathname: string,
  next: Locale,
): string | null {
  const split = splitLocaleSegment(pathname);
  if (!split) return null;
  return `/${next}${split.rest === "/" ? "" : split.rest}`;
}
