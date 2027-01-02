import type { DocSection } from "@/components/content/blocks";
import type { Locale } from "./config";
import { localizedHref } from "./routes";

/**
 * Dictionary section arrays have a plain JSON shape. This casts them to
 * DocSection and localizes any internal link hrefs (external URLs, anchors,
 * and mailto links pass through untouched).
 */
export function localizedSections(
  sections: readonly unknown[],
  locale: Locale,
): DocSection[] {
  return sections.map((raw) => {
    const section = raw as DocSection;
    return section.links
      ? {
          ...section,
          links: section.links.map((link) => ({
            ...link,
            href: localizedHref(link.href, locale),
          })),
        }
      : { ...section };
  });
}
