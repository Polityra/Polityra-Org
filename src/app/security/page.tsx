import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Security",
    description: "How to report a vulnerability in Polityra projects.",
    path: "/security",
  });
}

export default async function SecurityPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.security.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.security.sections, locale)}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
