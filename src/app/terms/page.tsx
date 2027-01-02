import type { Metadata } from "next";
import { Article, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { LEGAL_APPROVED } from "@/lib/legal";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await pageMetadata({
    title: "Terms and conditions",
    description: "Terms for using the Polityra website.",
    path: "/terms",
  })),
    robots: { index: LEGAL_APPROVED, follow: true },
  };
}

export default async function TermsPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.terms.hero;

  return (
    <>
      <PageHero
        title={hero.title}
        accent={hero.accent}
        description={hero.description}
      />
      <Article
        sections={localizedSections(t.pages.terms.sections, locale)}
        notice={LEGAL_APPROVED ? t.shared.draftNotice : undefined}
        onThisPage={t.shared.onThisPage}
      />
    </>
  );
}
