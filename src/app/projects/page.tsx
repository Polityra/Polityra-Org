/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { ArrowUpRight, Layers3, GitBranch } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";
import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Explore Polityra's independent open-source projects, including Polityra Atlas for research and Polityra Studio for website creation.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageShell>
      <Hero />
      <ProjectList />
      <ProjectsNote />
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div
        aria-hidden="true"
        className="hero-atmosphere absolute inset-x-0 top-0 -z-10 h-full"
      />

      <Container>
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-dot" />
          The Polityra ecosystem
        </p>

        <h1 className="mt-9 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem]">
          Independent ideas.
          <br />
          <span className="hero-title-accent">Shared openness.</span>
        </h1>

        <p className="hero-description mt-8 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
          Every Polityra project has its own purpose and direction. Explore
          what each initiative is working toward and discover the ideas behind
          them.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="#current-projects"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
          >
            Explore projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <Link
            href="/community"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-7 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:border-cobalt"
          >
            Get involved
          </Link>
        </div>
      </Container>
    </section>
  );
}

function ProjectList() {
  return (
    <section
      id="current-projects"
      className="scroll-mt-24 border-y border-line bg-surface py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Current initiatives"
            title="Ideas turned into projects."
            description="Independent initiatives exploring different areas of technology, connected by a shared open-source philosophy."
          />

          <div className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2">
            <Layers3 className="h-4 w-4 text-cobalt" />
            <span className="font-mono text-xs text-muted">
              {String(projects.length).padStart(2, "0")} PROJECTS
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectsNote() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
            <GitBranch className="h-5 w-5" />
          </div>

          <div className="flex-1">
            <h2 className="text-base font-semibold text-ink">
              Transparency about project status
            </h2>

            <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">
              Project descriptions distinguish intended scope from verified
              availability. Follow each project's listed links for its public
              destination.
            </p>
          </div>

          <Link
            href="/community"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cobalt transition-colors hover:text-ink"
          >
            Contribute
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
