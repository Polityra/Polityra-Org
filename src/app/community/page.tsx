import type { Metadata } from "next";

import {
  ArrowUpRight,
} from "lucide-react";

import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { CodeMark, ResearchMark, DesignMark, DocsMark, SecurityMark, SupportMark } from "@/components/marketing/marks";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Get involved",
    description:
      "Explore ways to contribute to Polityra projects through development, research, design, documentation, testing, and community support.",
    path: "/community",
  });
}

// Numbers and icons are not translatable; the texts come from the dictionary.
const pathIcons = [CodeMark, ResearchMark, DesignMark, DocsMark, SecurityMark, SupportMark];

export default async function CommunityPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.community.hero;
  const paths = t.pages.community.paths;
  const nextStep = t.pages.community.nextStep;

  return (
    <PageShell>
      <section className="relative isolate overflow-hidden pb-6 pt-20 sm:pb-8 sm:pt-28">
        <div
          aria-hidden="true"
          className="hero-atmosphere absolute inset-0 -z-10"
        />

        <Container>
          <h1 className="max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem]">
            {hero.titleLine1}
            <br />
            <span className="hero-title-accent">{hero.titleLine2}</span>
          </h1>

          <p className="hero-description mt-6 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            {hero.description}
          </p>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={paths.eyebrow}
            title={paths.title}
            description={paths.description}
          />

          <ul className="mt-12 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {paths.items.map((path, i) => {
              const Icon = pathIcons[i];

              return (
                <li key={path.title} className="border-b border-line py-9">
                  <Icon />
                  <h2 className="mt-6 text-xl font-semibold tracking-tight text-ink">
                    {path.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{path.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="relative isolate overflow-hidden rounded-3xl bg-night p-8 text-white sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-cobalt/40 blur-3xl"
            />

            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime">
                  {nextStep.eyebrow}
                </p>

                <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {nextStep.title}
                </h2>

                <p className="mt-5 text-sm leading-7 text-white/65">
                  {nextStep.text}
                </p>
              </div>

              <Link
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
                href={localizedHref("/contribute", locale)}
              >
                {nextStep.link}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}