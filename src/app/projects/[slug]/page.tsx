/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from "next";
import Image from "next/image";
import { FolderOpenDot, MousePointer, ArrowLeft } from "lucide-react";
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
    <section className="relative isolate overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="hero-atmosphere absolute inset-x-0 top-0 -z-10 h-full"
      />

      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-cobalt"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        <div className="mt-12">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            {project.category}
          </p>

          <div className="mt-9 flex min-h-20 items-center">
            {project.logo ? (
              <Image
                className="h-auto max-h-24 w-auto max-w-[280px] object-contain object-left"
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

          <h1 className="mt-7 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-6xl">
            {project.name}
          </h1>

          <p className="hero-description mt-7 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            {project.fullDescription}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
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
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="01 / Project overview"
            title={
              <>
                Understanding the
                <br />
                <span className="text-cobalt">bigger picture.</span>
              </>
            }
          />

          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Code2 className="h-5 w-5" />
            </div>

            <h2 className="mt-7 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              What it explores
            </h2>

            <p className="mt-5 text-[15px] leading-8 text-muted">
              {project.note}
            </p>

            <p className="mt-5 text-[15px] leading-8 text-muted">
              {project.description}
            </p>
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
        <SectionHeading
          eyebrow="02 / Focus areas"
          title="What the project focuses on."
          description="The following areas describe the project's scope and intended direction."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {project.focusAreas.map((area, index) => (
            <div
              key={area}
              className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-6"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                <CheckCircle2 className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <span className="font-mono text-[10px] tracking-wider text-muted">
                  AREA {String(index + 1).padStart(2, "0")}
                </span>

                <p className="mt-2 text-sm font-medium leading-6 text-ink">
                  {area}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-7 max-w-2xl text-xs leading-6 text-muted">
          These items describe the project's focus and intended scope. They
          should not be interpreted as confirmation that every capability is
          currently implemented.
        </p>
      </Container>
    </section>
  );
}

function ProjectAudience({ project }: { project: Project }) {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Users className="h-5 w-5" />
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-cobalt">
              03 / Intended audience
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Who it is for.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-muted">
              {project.audience}
            </p>

            {!project.repository && (
              <div className="mt-8 rounded-2xl border border-line bg-canvas p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">
                  Public destination
                </p>

                <p className="mt-3 text-sm leading-7 text-muted">
                  A public repository, demo, or documentation link has not
                  been supplied for this project.
                </p>
              </div>
            )}

            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt transition-colors hover:text-ink"
              >
                Explore the source repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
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
