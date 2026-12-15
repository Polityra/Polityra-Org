/* eslint-disable react/jsx-no-undef */
/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from "next";
import Image from "next/image";
import { FolderOpenDot, Info, MousePointer } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers3,
  Users,
} from "lucide-react";

import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { getProject, projects } from "@/lib/projects";
import { pageMetadata, siteUrl } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: project.seoTitle ?? project.name,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const projectStructuredData = project.repository
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.description,
        url: `${siteUrl}/projects/${project.slug}`,
        codeRepository: project.repository,
        author: { "@id": `${siteUrl}/#organization` },
      }
    : null;

  return (
    <PageShell>
      <Hero project={project} />
      <ProjectOverview project={project} />
      <FocusAreas project={project} />
      <ProjectAudience project={project} />
      <FinalCta />
    </PageShell>
  );
}

type Project = NonNullable<ReturnType<typeof getProject>>;

function Hero({ project }: { project: Project }) {
  return (
    <section className="relative isolate overflow-hidden pb-6 pt-16 sm:pb-8 sm:pt-24">
      <div
        aria-hidden="true"
        className="hero-atmosphere absolute inset-0 -z-10"
      />

      <Container className="relative">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-cobalt"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        <div className="mt-7">
          <div className="flex min-h-16 items-center">
            {project.logo ? (
              <Image
                className="h-auto max-h-20 w-auto max-w-[280px] object-contain object-left"
                src={project.logo}
                alt={`${project.name} logo`}
                width={320}
                height={150}
                priority
              />
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cobalt text-white">
                  <Layers3 className="h-6 w-6" />
                </div>

                <span className="text-2xl font-semibold tracking-tight text-ink">
                  {project.name}
                </span>
              </div>
            )}
          </div>

          <h1 className="mt-5 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-6xl">
            {project.name}
          </h1>

          <p className="hero-description mt-6 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            {project.fullDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.repository ? (
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
              >
                View repository
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <span className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-lime" />
                Public destination not yet available
              </span>
            )}

            <Link
              href="/projects"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-7 text-sm font-semibold text-ink transition-colors hover:border-cobalt"
            >
              All projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ProjectOverview({ project }: { project: Project }) {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] border border-line bg-gradient-to-br from-cobalt-50 via-white to-white p-8 sm:p-12 lg:p-16">
          {/* soft glow in the corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cobalt/10 blur-3xl"
          />

          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt text-white">
                <Code2 className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-cobalt-200 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-700">
                01 / Project overview
              </span>
            </div>

            <h2 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
              Understanding the{" "}
              <span className="text-cobalt-700">bigger picture.</span>
            </h2>

            <p className="mt-8 max-w-4xl text-lg leading-8 text-[#3f4557] sm:text-xl sm:leading-9">
              {project.description}
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-white/80 p-5 backdrop-blur-sm">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-700" />
              <p className="text-sm leading-7 text-[#5b6275]">
                {project.note}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FocusAreas({ project }: { project: Project }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        {/* Header, same pattern as 01 and 03 */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt text-white">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-cobalt-200 bg-cobalt-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-700">
                02 / Focus areas
              </span>
            </div>

            <h2 className="mt-8 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl">
              What the project{" "}
              <span className="text-cobalt-700">focuses on.</span>
            </h2>
          </div>

          <p className="max-w-sm text-base leading-7 text-body">
            The following areas describe the project's scope and intended
            direction.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.focusAreas.map((area, index) => (
            <article
              key={area}
              className="group flex min-h-[200px] flex-col justify-between rounded-3xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-200 hover:shadow-[var(--shadow-panel)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt transition-colors group-hover:bg-cobalt group-hover:text-white">
                  <CheckCircle2 className="size-5" />
                </div>

                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="mt-10 text-lg font-semibold leading-snug tracking-tight text-ink">
                {area}
              </p>
            </article>
          ))}
        </div>

        {/* Disclaimer, same callout style as 01 */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-surface p-5">
          <Info className="mt-0.5 size-5 shrink-0 text-cobalt-700" />
          <p className="text-sm leading-7 text-muted">
            These items describe the project's focus and intended scope. They
            should not be interpreted as confirmation that every capability is
            currently implemented.
          </p>
        </div>
      </Container>
    </section>
  );
}

function ProjectAudience({ project }: { project: Project }) {
  return (
    <section className="border-y border-line bg-canvas py-20 sm:py-28">
      <Container>
        <div className="overflow-hidden rounded-[32px] border border-line bg-surface shadow-[0_24px_60px_-30px_rgb(21_24_39/0.18)]">
          <div className="p-8 sm:p-12 lg:p-16">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt text-white">
                <Users className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-cobalt-200 bg-cobalt-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-700">
                03 / Intended audience
              </span>
            </div>

            <h2 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl">
              Who it is <span className="text-cobalt-700">for.</span>
            </h2>

            <p className="mt-6 max-w-4xl text-lg leading-8 text-[#3f4557] sm:text-xl sm:leading-9">
              {project.audience}
            </p>
          </div>

          {/* Bottom strip: action or status */}
          <div className="flex flex-col gap-4 border-t border-line bg-night px-8 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:px-16">
            {project.repository ? (
              <>
                <p className="text-sm text-white/75">
                  The source code is public. Read it, follow along, or contribute.
                </p>
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-lime px-6 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
                >
                  Explore the repository
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </>
            ) : (
              <>
                <p className="text-sm text-white/75">
                  A public repository, demo, or documentation link has not
                  been supplied for this project.
                </p>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/80">
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  Not yet available
                </span>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="hero-atmosphere-dark relative isolate overflow-hidden py-20 text-white sm:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime">
            The wider ecosystem
          </p>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            Explore what else Polityra is building.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Discover other independent initiatives and find out how you can
            contribute to their development.
          </p>

          <Link
            href="/projects"
            className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
          >
            Browse all projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
