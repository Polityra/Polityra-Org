import type { Metadata } from "next";
import { BookOpen, GitPullRequest, Globe2, Layers3 } from "lucide-react";
import { CardSection, Cta, PageHero } from "@/components/content/blocks";
import { getDocs } from "@/lib/docs";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Documentation",
    description: "Setup guides and architecture notes for Polityra Atlas and Polityra Studio.",
    path: "/docs",
  });
}

export default async function DocsPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.docs.hero;
  const cards = t.pages.docs.cards;
  const finalCta = t.pages.docs.finalCta;
  const docs = getDocs(t);

  return (
    <>
      <PageHero title={hero.title} accent={hero.accent} description={hero.description} />
      <CardSection
        eyebrow={cards.eyebrow}
        title={cards.title}
        cards={[
          ...docs.map((d, i) => ({ icon: i ? Layers3 : Globe2, title: d.name, text: d.summary, href: localizedHref(`/docs/${d.slug}`, locale), link: cards.readGuide })),
          { icon: GitPullRequest, title: cards.contributing.title, text: cards.contributing.text, href: localizedHref("/contribute", locale), link: cards.contributing.link },
          { icon: BookOpen, title: cards.questions.title, text: cards.questions.text, href: localizedHref("/faq", locale), link: cards.questions.link },
        ]}
      />
      <Cta title={finalCta.title} text={finalCta.text} href={localizedHref("/contribute", locale)} label={finalCta.label} />
    </>
  );
}
