import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Governance",
    description: "How decisions are made in Polityra projects.",
    path: "/governance",
  });
}

export default async function GovernancePage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.governance.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.governance.sections, locale)}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
