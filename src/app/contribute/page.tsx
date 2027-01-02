import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Contribution guide",
    description: "How to contribute a change to a Polityra project.",
    path: "/contribute",
  });
}

export default async function ContributePage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.contribute.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.contribute.sections, locale)}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
