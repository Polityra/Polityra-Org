import type { Metadata } from "next";

import Link from "next/link";
import {
  ArrowUpRight,
} from "lucide-react";

import {
  Container,
  PageShell,
} from "@/components/marketing/primitives";
import { OpenMark, AtlasMark } from "@/components/marketing/marks";
import { pageMetadata } from "@/lib/seo";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Contact",
    description:
      "Find the verified public ways to connect with Polityra and its open-source projects.",
    path: "/contact",
  });
}

export default async function ContactPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.contact.hero;
  const destination = t.pages.contact.destination;
  const more = t.pages.contact.more;

  return (
    <PageShell>
      <section className="relative isolate overflow-hidden pb-6 pt-20 sm:pb-8 sm:pt-28">
        <div
          aria-hidden="true"
          className="hero-atmosphere absolute inset-0 -z-10"
        />

        <Container className="relative">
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

      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <OpenMark />

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-cobalt">
                {destination.eyebrow}
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {destination.title}
              </h2>

              <p className="mt-5 text-[15px] leading-7 text-muted">
                {destination.text}
              </p>
            </div>

            <a
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
              href="https://github.com/Polityra"
              target="_blank"
              rel="noopener noreferrer"
            >
              {destination.button}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-8 border-y border-line py-10 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <AtlasMark />

              <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
                {more.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted">
                {more.text}
              </p>
            </div>

            <Link
              href={localizedHref("/projects", locale)}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-line bg-canvas px-7 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              {t.shared.exploreProjects}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}