import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Accessibility",
    description: "Our approach to an accessible Polityra website.",
    path: "/accessibility",
  });
}

export default async function AccessibilityPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.accessibility.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.accessibility.sections, locale)}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
