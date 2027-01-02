import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GitBranch,
} from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { AtlasMark, StudioMark, OpenMark, CodeMark, DocsMark, ResearchMark, PeopleMark, SecurityMark } from "@/components/marketing/marks";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n/config";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import type { Texts } from "@/lib/i18n/texts";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Polityra — Open-Source Projects for Research & Technology",
    description:
      "Polityra is an independent open-source organization building projects for geopolitical research, strategic analysis, AI-assisted websites, and accessible technology.",
    path: "/",
    home: true,
  });
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Polityra",
  url: "https://github.com/Polityra",
  description:
    "An open-source organization creating tools for research, website building, and accessible technology.",
  sameAs: ["https://github.com/Polityra"],
};

export default async function Home() {
  const t = await getTexts();
  const locale = await getLocale();

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Hero t={t} locale={locale} />
      <Introduction t={t} locale={locale} />
      <Projects t={t} locale={locale} />
      <Principles t={t} locale={locale} />
      <HowItWorks t={t} locale={locale} />
      <Community t={t} locale={locale} />
      <FinalCta t={t} locale={locale} />
    </PageShell>
  );
}

/* -------------------------------- */
/* HERO                             */
/* -------------------------------- */

function Hero({ t, locale }: { t: Texts; locale: Locale }) {
  const hero = t.pages.home.hero;

  return (
    <section className="relative -mt-16 isolate overflow-hidden">
      {/* Glow is masked so the top of the hero stays light and the text readable */}
      <div
        aria-hidden="true"
        className="hero-atmosphere hero-atmosphere-masked animate-drift absolute -inset-x-[5%] inset-y-0 -z-10"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-b from-transparent to-background"
      />

      <Container className="flex min-h-[760px] flex-col items-center pb-20 pt-36 text-center sm:min-h-[860px] sm:pt-44">

        <h1 className="animate-fade-up mt-8 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.055em] text-[#1b1f33] sm:text-[5.5rem] lg:text-[6.5rem]">
          {hero.titleLine1}
          <br />
          <span className="hero-title-accent">{hero.titleLine2}</span>
        </h1>

        <p className="animate-fade-up mt-7 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8 [animation-delay:80ms]">
          {hero.description}
        </p>

        <div className="animate-fade-up mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row [animation-delay:160ms]">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-[var(--accent)] px-7 text-white hover:bg-[var(--accent-hover)]"
          >
            <Link href={localizedHref("/projects", locale)}>
              {t.shared.exploreProjects}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-full border-line bg-white/85 px-7 backdrop-blur-sm"
          >
            <Link href={localizedHref("/community", locale)}>
              {t.shared.getInvolved}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <HeroPreview t={t} locale={locale} />
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* HERO PREVIEW                     */
/* -------------------------------- */

function HeroPreview({ t, locale }: { t: Texts; locale: Locale }) {
  const preview = t.pages.home.hero.preview;
  // Illustrations and target hrefs are not translatable.
  const previewMeta = [
    { art: AtlasMark, href: "/projects/polityra-atlas" },
    { art: StudioMark, href: "/projects/polityra-studio" },
    { art: OpenMark, href: "/community" },
  ];

  return (
    <div className="animate-fade-up mt-16 w-full max-w-5xl text-left [animation-delay:320ms]">
      <div className="overflow-hidden rounded-[24px] border border-line bg-surface/90 p-4 shadow-[0_30px_100px_rgba(20,40,60,0.12)] backdrop-blur-xl sm:rounded-[30px] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl text-white">
              <Image src={"/logo.png"} alt="Logo" width={50} height={50} />
            </div>

            <div>
              <p className="text-sm font-semibold tracking-tight text-ink">
                POLITYRA
              </p>
              <p className="text-xs text-muted">{preview.tagline}</p>
            </div>
          </div>

          <span className="rounded-full border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {preview.badge}
          </span>
        </div>

        <div className="grid gap-3 pt-5 md:grid-cols-3">
          {preview.items.map((item, i) => {
            const Art = previewMeta[i].art;

            return (
              <Link
                key={item.title}
                href={localizedHref(previewMeta[i].href, locale)}
                className="group rounded-2xl border border-line bg-canvas p-5 transition-all hover:-translate-y-0.5 hover:border-cobalt-200 hover:bg-cobalt-50 sm:p-6"
              >
                <Art />

                <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-xs font-semibold text-cobalt-700">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt-700" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-night px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <GitBranch className="h-4 w-4 text-lime" />
            <span className="text-sm font-medium">
              {preview.footerBar}
            </span>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">
            {preview.footerRight}
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- */
/* INTRODUCTION                     */
/* -------------------------------- */

function Introduction({ t, locale }: { t: Texts; locale: Locale }) {
  const intro = t.pages.home.introduction;

  return (
    <section id="introduction" className="py-24 sm:py-32">
      <Container>
        <p className="text-sm font-medium text-muted">{intro.eyebrow}</p>

        <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-6xl">
          {intro.titleLine1}{" "}
          <span className="text-cobalt-700">{intro.titleLine2}</span>
        </h2>

        <div className="mt-14 grid gap-12 border-t border-line pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="text-2xl font-medium leading-9 tracking-tight text-ink sm:text-3xl sm:leading-10">
              {intro.lead}
            </p>

            <div className="mt-8 grid gap-6 text-[15px] leading-7 text-body sm:grid-cols-2">
              <p>{intro.paragraph1}</p>
              <p>{intro.paragraph2}</p>
            </div>

            <Link
              href={localizedHref("/about", locale)}
              className="mt-10 inline-flex items-center gap-2 border-b border-cobalt-700 pb-1 text-sm font-semibold text-cobalt-700 transition-colors hover:border-line hover:text-ink"
            >
              {intro.link}
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <dl className="divide-y divide-line border-b border-line lg:border-b-0">
            {intro.points.map((point) => (
              <div key={point.value} className="py-6 first:pt-0">
                <dt className="text-xl font-semibold tracking-tight text-ink">
                  {point.value}
                </dt>
                <dd className="mt-1.5 text-sm leading-6 text-muted">
                  {point.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* PROJECTS                         */
/* -------------------------------- */

function Projects({ t, locale }: { t: Texts; locale: Locale }) {
  const section = t.pages.home.projects;
  const projects = getProjects(t);

  return (
    <section className="border-y border-line bg-canvas py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
          />

          <Button
            asChild
            variant="outline"
            className="w-fit shrink-0 rounded-full bg-surface"
          >
            <Link href={localizedHref("/projects", locale)}>
              {t.shared.allProjects}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              labels={t.project.labels}
              locale={locale}
            />
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">
          {section.note}
        </p>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* PRINCIPLES (bento)               */
/* -------------------------------- */

function Principles({ t, locale }: { t: Texts; locale: Locale }) {
  const section = t.pages.home.principles;
  // Icons are not translatable.
  const icons = [AtlasMark, OpenMark, SecurityMark];

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-12">
          {/* Dark feature card spans the left column on desktop */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-night p-7 text-white sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-cobalt/40 blur-3xl"
            />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                {section.approachEyebrow}
              </p>

              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight">
                {section.approachTitle}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/75">
                {section.approachText}
              </p>
            </div>

            <Button
              asChild
              variant="outline"
              className="relative mt-10 w-fit rounded-full border-white/25 bg-white/[0.06] text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={localizedHref("/principles", locale)}>
                {t.shared.ourPrinciples}
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <ul className="border-t border-line lg:col-span-2">
            {section.items.map((item, index) => {
              const Icon = icons[index];

              return (
                <li key={item.title} className="flex flex-col gap-5 border-b border-line py-8 sm:flex-row sm:gap-8">
                  <Icon />
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-7 text-body">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* HOW IT WORKS (3 steps)           */
/* -------------------------------- */

function HowItWorks({ t, locale }: { t: Texts; locale: Locale }) {
  const section = t.pages.home.howItWorks;
  // Target hrefs are not translatable.
  const stepMeta = [
    { href: "/projects" },
    { href: "https://github.com/Polityra", external: true },
    { href: "/community" },
  ];
  const linkClass =
    "inline-flex w-fit items-center gap-2 text-sm font-semibold text-cobalt-700 transition-colors hover:text-ink md:justify-self-end";

  return (
    <section className="border-y border-line bg-surface py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium text-muted">{section.eyebrow}</p>
            <h2 className="mt-5 hyphens-auto text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl">
              {section.title}
            </h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-body">
              {section.description}
            </p>
          </div>

          <ol className="border-t border-line">
            {section.steps.map((item, i) => (
              <li
                key={item.title}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-4 border-b border-line py-8 md:grid-cols-[3.5rem_1fr_auto] md:gap-x-6"
              >
                <span aria-hidden="true" className="text-3xl font-light leading-8 tabular-nums text-cobalt">
                  {i + 1}
                </span>

                <div>
                  <h3 className="text-2xl font-semibold leading-8 tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-7 text-body">
                    {item.text}
                  </p>
                </div>

                <div className="col-start-2 md:col-start-3 md:pt-1.5">
                  {stepMeta[i].external ? (
                    <a
                      href={stepMeta[i].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {item.link}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : (
                    <Link
                      href={localizedHref(stepMeta[i].href, locale)}
                      className={linkClass}
                    >
                      {item.link}
                      <ArrowRight className="size-4" />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* COMMUNITY                        */
/* -------------------------------- */

function Community({ t, locale }: { t: Texts; locale: Locale }) {
  const section = t.pages.home.community;
  // Icons are not translatable.
  const icons = [CodeMark, DocsMark, ResearchMark, PeopleMark];

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title}
              description={section.description}
            />

            <Button asChild variant="dark" className="mt-8 rounded-full px-6">
              <Link href={localizedHref("/community", locale)}>
                {section.join}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <ul className="grid gap-x-10 sm:grid-cols-2">
            {section.items.map((item, i) => {
              const Icon = icons[i];

              return (
                <li key={item.title} className="border-t border-line py-8">
                  <Icon />
                  <h3 className="mt-5 text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* FINAL CTA                        */
/* -------------------------------- */

function FinalCta({ t, locale }: { t: Texts; locale: Locale }) {
  const section = t.pages.home.finalCta;

  return (
    <section className="hero-atmosphere-dark relative isolate overflow-hidden py-24 text-center text-white sm:py-32">
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">
          {section.eyebrow}
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          {section.title}
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
          {section.text}
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-lime px-7 text-ink hover:bg-lime/90"
          >
            <Link href={localizedHref("/projects", locale)}>
              {t.shared.exploreProjects}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-full border-white/25 bg-white/[0.06] px-7 text-white hover:bg-white/10 hover:text-white"
          >
            <a
              href="https://github.com/Polityra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch className="mr-2 h-4 w-4" />
              {section.visitGithub}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6">
          <p className="text-xs tracking-wide text-white/55">
            {section.bottom}
          </p>
        </div>
      </Container>
    </section>
  );
}