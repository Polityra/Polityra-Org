import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Roadmap",
    description: "Where Polityra projects are heading.",
    path: "/roadmap",
  });
}

export default async function RoadmapPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.roadmap.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.roadmap.sections, locale)}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
