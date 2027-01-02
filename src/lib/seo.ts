import type { Metadata } from "next";
import { locales } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { getDictionary } from "@/lib/i18n/texts";

export const siteUrl = "https://polityra.org";

const socialImage = {
  url: "/images/Polityra-banner.png",
  width: 2172,
  height: 724,
  alt: "Polityra — open source for a better tomorrow",
};

/** The locale-prefixed absolute URL for a canonical path, e.g. "/about" + "fi" → ".../fi/about". */
function localizedUrl(path: string, locale: (typeof locales)[number]): string {
  return new URL(localizedHref(path, locale), siteUrl).toString();
}

/**
 * Locale-aware metadata: the title and description come from the texts of
 * the language actually being served (falling back to the passed strings),
 * the canonical URL is the locale-prefixed one, and hreflang links tell
 * search engines about every language version (x-default → English).
 */
export async function pageMetadata({
  title,
  description,
  path,
  home = false,
}: {
  title: string;
  description: string;
  path: string;
  home?: boolean;
}): Promise<Metadata> {
  const locale = await getLocale();
  const texts = getDictionary(locale);
  const seo = (texts.seo as Record<string, { title: string; description: string } | undefined>)[path];
  const finalTitle = seo?.title ?? title;
  const finalDescription = seo?.description ?? description;

  const socialTitle = home ? finalTitle : `${finalTitle} | Polityra`;
  const languages = Object.fromEntries(
    locales.map((l) => [l, localizedUrl(path, l)]),
  );
  languages["x-default"] = localizedUrl(path, "en");

  return {
    title: home ? { absolute: finalTitle } : finalTitle,
    description: finalDescription,
    alternates: {
      canonical: localizedUrl(path, locale),
      languages,
    },
    openGraph: {
      type: "website",
      locale: locale === "fi" ? "fi_FI" : "en_US",
      siteName: "Polityra",
      url: localizedUrl(path, locale),
      title: socialTitle,
      description: finalDescription,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: finalDescription,
      images: [socialImage],
    },
  };
}
