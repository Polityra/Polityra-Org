import type { Metadata } from "next";
import { Container } from "@/components/marketing/primitives";
import { Cta, PageHero, SmartLink } from "@/components/content/blocks";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "FAQ",
    description: "Common questions about Polityra and its open-source projects.",
    path: "/faq",
  });
}

export default async function FaqPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.faq.hero;
  const finalCta = t.pages.faq.finalCta;

  return (
    <>
      <PageHero title={hero.title} accent={hero.accent} description={hero.description} />
      <section className="border-t border-line bg-surface py-16 sm:py-24">
        <Container className="max-w-3xl space-y-3">
          {t.pages.faq.items.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-canvas p-6 open:border-cobalt-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold tracking-tight text-ink">
                {f.q}
                <span aria-hidden="true" className="text-cobalt transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-[15px] leading-7 text-body">{f.a}</p>
              <SmartLink href={localizedHref(f.href, locale)} className="mt-3 inline-block text-sm font-semibold text-cobalt-700 hover:text-ink">{f.link} →</SmartLink>
            </details>
          ))}
        </Container>
      </section>
      <Cta title={finalCta.title} text={finalCta.text} href={localizedHref("/support", locale)} label={finalCta.label} />
    </>
  );
}
