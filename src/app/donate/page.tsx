import type { Metadata } from "next";
import { Cloud, Cpu, GraduationCap, Server } from "lucide-react";
import { Article, CardSection, Cta, PageHero } from "@/components/content/blocks";
import { localizedSections } from "@/lib/i18n/content";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Donate and sponsor",
    description: "Polityra Atlas does not accept money. See how to support it with compute, credits, hosting, or expertise.",
    path: "/donate",
  });
}

export default async function DonatePage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.donate.hero;
  const needs = t.pages.donate.needs;
  const finalCta = t.pages.donate.finalCta;
  const needsIcons = [Cloud, Cpu, Server, GraduationCap];

  return (
    <>
      <PageHero title={hero.title} accent={hero.accent} description={hero.description} action={{ label: hero.action, href: links.atlasEmail }} />
      <Article sections={localizedSections(t.pages.donate.sections, locale)} onThisPage={t.shared.onThisPage} />
      <CardSection
        eyebrow={needs.eyebrow}
        title={needs.title}
        cards={needs.cards.map((card, i) => ({ icon: needsIcons[i], title: card.title, text: card.text }))}
      />
      <Cta title={finalCta.title} text={finalCta.text} href={localizedHref("/community", locale)} label={finalCta.label} />
    </>
  );
}
