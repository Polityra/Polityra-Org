import type { MetadataRoute } from "next";
import { docSlugs } from "@/lib/docs";
import { locales } from "@/lib/i18n/config";
import { localizedHref } from "@/lib/i18n/routes";
import { projectSlugs } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";

const pages = [
  "",
  "/about",
  "/projects",
  "/principles",
  "/community",
  "/contact",
  "/docs",
  "/contribute",
  "/support",
  "/donate",
  "/faq",
  "/roadmap",
  "/governance",
  "/code-of-conduct",
  "/security",
  "/license",
  "/brand",
  "/accessibility",
];

/**
 * Multilingual sitemap: every page is listed once per language at its
 * locale-prefixed URL (e.g. /en/about and /fi/about), with hreflang
 * alternates so search engines can serve the right language version in
 * search results.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const addPage = (page: string, priority: number) => {
    const path = page === "" ? "/" : page;
    const languages = Object.fromEntries(
      locales.map((locale) => [
        locale,
        new URL(localizedHref(path, locale), siteUrl).toString(),
      ]),
    );
    for (const locale of locales) {
      entries.push({
        url: languages[locale],
        changeFrequency: "monthly" as const,
        priority,
        alternates: { languages },
      });
    }
  };

  for (const page of pages) {
    addPage(page, page === "" ? 1 : 0.7);
  }
  for (const slug of projectSlugs) {
    addPage(`/projects/${slug}`, 0.6);
  }
  for (const slug of docSlugs) {
    addPage(`/docs/${slug}`, 0.5);
  }

  return entries;
}
