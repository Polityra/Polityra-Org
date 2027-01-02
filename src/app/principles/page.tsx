import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { OpenMark, AccessMark, ViewMark, PeopleMark, BalanceMark, SecurityMark, IdeaMark } from "@/components/marketing/marks";
import { pageMetadata } from "@/lib/seo";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Principles",
    description:
      "Learn about the principles behind Polityra's open-source work, from accessibility and collaboration to security and responsible innovation.",
    path: "/principles",
  });
}

// Anchors and icons are not translatable; titles and texts come from the dictionary.
const principleMeta = [
  { id: "open-source", icon: OpenMark },
  { id: "accessibility", icon: AccessMark },
  { id: "transparency", icon: ViewMark },
  { id: "collaboration", icon: PeopleMark },
  { id: "independence", icon: BalanceMark },
  { id: "security", icon: SecurityMark },
  { id: "innovation", icon: IdeaMark },
];

export default async function PrinciplesPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.principles.hero;
  const list = t.pages.principles.list;
  const inPractice = t.pages.principles.inPractice;
  const finalCta = t.pages.principles.finalCta;

  const principles = list.items.map((item, i) => ({
    ...principleMeta[i],
    number: String(i + 1).padStart(2, "0"),
    title: item.title,
    text: item.text,
  }));

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div
          aria-hidden="true"
          className="hero-atmosphere hero-atmosphere-masked absolute inset-0 -z-10"
        />

        <Container className="relative">
          <h1 className="mt-7 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.055em] text-[#1b1f33] sm:text-[5.5rem] lg:text-[6.5rem]">
            {hero.titleLine1}
            <br />
            <span className="hero-title-accent">{hero.titleLine2}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
            {hero.description}
          </p>
        </Container>
      </section>

      {/* PRINCIPLES LIST */}
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.4fr] lg:gap-16">
            <SectionHeading
              eyebrow={list.eyebrow}
              title={list.title}
              description={list.description}
            />

            <nav
              aria-label={list.navAria}
              className="mt-10 hidden border-l border-line lg:block"
            >
              {principles.map((p) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="group -ml-px flex items-center gap-3 border-l border-transparent py-2 pl-4 text-sm text-muted transition-colors hover:border-cobalt hover:text-cobalt-700"
                >
                  <span className="font-mono text-xs">{p.number}</span>
                  {p.title}
                </a>
              ))}
            </nav>
          </div>

          {/* List */}
          <div className="mt-12 border-t border-line">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.id}
                  id={principle.id}
                  className="scroll-mt-28 grid gap-6 border-b border-line py-10 md:grid-cols-[3rem_1fr_auto] md:gap-8"
                >
                  <span className="text-3xl font-light tabular-nums text-cobalt">
                    {Number(principle.number)}
                  </span>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                      {principle.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-[15px] leading-7 text-body">
                      {principle.text}
                    </p>
                  </div>
                  <Icon className="order-first md:order-none" />
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* IN PRACTICE */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-700">
              {inPractice.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl">
              {inPractice.title}
            </h2>
          </div>

          <div className="mt-12 grid border-t border-line md:grid-cols-3 md:gap-10">
            {inPractice.items.map((item) => (
              <div key={item.title} className="border-b border-line py-8 md:border-b-0">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-body">{item.text}</p>
              </div>
            ))}
          </div>

          <Link
            href={localizedHref("/projects", locale)}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 transition-colors hover:text-ink"
          >
            {inPractice.link}
            <ArrowRight className="size-4" />
          </Link>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="hero-atmosphere-dark relative isolate overflow-hidden py-20 text-white sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">
              {finalCta.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {finalCta.title}
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              {finalCta.text}
            </p>

            <Link
              href={localizedHref("/community", locale)}
              className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
            >
              {finalCta.link}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}