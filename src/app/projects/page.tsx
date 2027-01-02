import type { Metadata } from "next";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/projects";
import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { OpenMark } from "@/components/marketing/marks";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Projects",
    description:
      "Explore Polityra's independent open-source projects, including Polityra Atlas for research and Polityra Studio for website creation.",
    path: "/projects",
  });
}

export default async function ProjectsPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const projects = getProjects(t);
  const hero = t.pages.projects.hero;
  const list = t.pages.projects.list;
  const note = t.pages.projects.note;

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

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#current-projects"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
            >
              {t.shared.exploreProjects}
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href={localizedHref("/community", locale)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-7 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:border-cobalt"
            >
              {t.shared.getInvolved}
            </Link>
          </div>
        </Container>
      </section>

      <section
        id="current-projects"
        className="scroll-mt-24 border-y border-line bg-surface py-20 sm:py-28"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={list.eyebrow}
              title={list.title}
              description={list.description}
            />

            <p className="shrink-0 text-sm text-muted">
              {String(projects.length).padStart(2, "0")} {list.badge}
            </p>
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
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-5 border-y border-line py-8 sm:flex-row sm:items-center">
            <OpenMark />

            <div className="flex-1">
              <h2 className="text-base font-semibold text-ink">
                {note.title}
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">
                {note.text}
              </p>
            </div>

            <Link
              href={localizedHref("/community", locale)}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cobalt transition-colors hover:text-ink"
            >
              {note.link}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}