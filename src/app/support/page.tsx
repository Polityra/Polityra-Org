import type { Metadata } from "next";
import { Bug, HandHeart, Mail, MessageCircle, MessagesSquare, ShieldCheck } from "lucide-react";
import { CardSection, Cta, PageHero } from "@/components/content/blocks";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Support",
    description: "Get help with Polityra projects: questions, bugs, security reports, and contacts.",
    path: "/support",
  });
}

export default async function SupportPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.support.hero;
  const getHelp = t.pages.support.getHelp;
  const supportUs = t.pages.support.supportUs;
  const finalCta = t.pages.support.finalCta;

  // Card hrefs stay in code; internal ones get the locale prefix.
  const helpHrefs = [
    links.chat,
    `${links.atlas}/discussions`,
    `${links.atlas}/issues`,
    `${links.studio}/issues`,
    localizedHref("/security", locale),
    links.atlasEmail,
  ];
  const supportUsHrefs = [
    localizedHref("/donate", locale),
    localizedHref("/faq", locale),
  ];

  return (
    <>
      <PageHero title={hero.title} accent={hero.accent} description={hero.description} />
      <CardSection
        eyebrow={getHelp.eyebrow}
        title={getHelp.title}
        cards={getHelp.cards.map((card, i) => ({ icon: [MessageCircle, MessagesSquare, Bug, Bug, ShieldCheck, Mail][i], title: card.title, text: card.text, href: helpHrefs[i], link: card.link }))}
      />
      <CardSection surface={false} eyebrow={supportUs.eyebrow} title={supportUs.title} cards={supportUs.cards.map((card, i) => ({ icon: [HandHeart, MessagesSquare][i], title: card.title, text: card.text, href: supportUsHrefs[i], link: card.link }))} />
      <Cta title={finalCta.title} text={finalCta.text} href={localizedHref("/contribute", locale)} label={finalCta.label} />
    </>
  );
}
