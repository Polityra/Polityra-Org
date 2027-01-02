import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Code of conduct",
    description: "Expectations for taking part in Polityra project spaces.",
    path: "/code-of-conduct",
  });
}

export default async function ConductPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.codeOfConduct.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.codeOfConduct.sections, locale)}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
