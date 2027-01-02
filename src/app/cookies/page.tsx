import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { LEGAL_APPROVED } from "@/lib/legal";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await pageMetadata({
    title: "Cookie notice",
    description: "How the Polityra website uses cookies.",
    path: "/cookies",
  })),
    robots: { index: LEGAL_APPROVED, follow: true },
  };
}

export default async function CookiesPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.cookies.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.cookies.sections, locale)}
        notice={LEGAL_APPROVED ? t.shared.draftNotice : undefined}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
