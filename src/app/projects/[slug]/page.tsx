import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

import {
  Container,
  PageShell,
} from "@/components/marketing/primitives";
import {
  AtlasMark,
  StudioMark,
} from "@/components/marketing/marks";
import { getProject, projectSlugs, type Project } from "@/lib/projects";
import type { Locale } from "@/lib/i18n/config";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import type { Texts } from "@/lib/i18n/texts";
import { pageMetadata, siteUrl } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const t = await getTexts();
  const project = getProject(slug, t);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  return await pageMetadata({
    title: project.seoTitle ?? project.name,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const t = await getTexts();
  const locale = await getLocale();
  const project = getProject(slug, t);

  if (!project) {
    notFound();
  }

  const projectStructuredData = project.repository
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.description,
        url: new URL(localizedHref(`/projects/${project.slug}`, locale), siteUrl).toString(),
        codeRepository: project.repository,
        author: { "@id": `${siteUrl}/#organization` },
      }
    : null;

  return (
    <PageShell>
      {projectStructuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(projectStructuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <Hero project={project} t={t} locale={locale} />
      <ProjectDetails project={project} t={t} />
      <FinalCta t={t} locale={locale} />
    </PageShell>
  );
}

function Hero({ project, t, locale }: { project: Project; t: Texts; locale: Locale }) {
  const page = t.pages.project;

  return (
    <section className="relative isolate overflow-hidden pb-6 pt-16 sm:pb-8 sm:pt-24">
      <div
        aria-hidden="true"
        className="hero-atmosphere absolute inset-0 -z-10"
      />

      <Container className="relative">
        <Link
          href={localizedHref("/projects", locale)}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-cobalt"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.shared.allProjects}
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
                {project.slug === "polityra-studio" ? <StudioMark /> : <AtlasMark />}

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
                {page.viewRepository}
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <span className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-lime" />
                {page.notYetAvailable}
              </span>
            )}

            <Link
              href={localizedHref("/projects", locale)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-7 text-sm font-semibold text-ink transition-colors hover:border-cobalt"
            >
              {t.shared.allProjects}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** One row of the page: heading on the left, content on the right. */
function Row({
  eyebrow,
  start,
  accent,
  children,
}: {
  eyebrow: string;
  start: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-8 border-t border-line py-12 first:border-t-0 sm:py-16 lg:grid-cols-[18rem_1fr] lg:gap-16">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-sm text-muted">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink">
          {start}
          <span className="text-cobalt-700">{accent}</span>
        </h2>
      </div>
      <div className="min-w-0 max-w-2xl">{children}</div>
    </div>
  );
}

function ProjectDetails({ project, t }: { project: Project; t: Texts }) {
  const { overview, focus, audience } = t.pages.project;

  return (
    <section className="border-t border-line bg-surface">
      <Container>
        <Row eyebrow={overview.eyebrow} start={overview.titleStart} accent={overview.titleAccent}>
          <p className="text-xl leading-8 text-ink">{project.description}</p>
          <p className="mt-6 rounded-2xl bg-canvas p-5 text-sm leading-7 text-body">
            {project.note}
          </p>
        </Row>

        <Row eyebrow={focus.eyebrow} start={focus.titleStart} accent={focus.titleAccent}>
          <p className="text-base leading-7 text-body">{focus.intro}</p>
          <ul className="mt-6 border-t border-line">
            {project.focusAreas.map((area) => (
              <li key={area} className="flex gap-4 border-b border-line py-4">
                <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 bg-cobalt" />
                <span className="text-base leading-7 text-ink">{area}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted">{focus.disclaimer}</p>
        </Row>

        <Row eyebrow={audience.eyebrow} start={audience.titleStart} accent={audience.titleAccent}>
          <p className="text-lg leading-8 text-ink">{project.audience}</p>

          <div className="mt-8 flex flex-col items-start gap-4 border-t border-line pt-6">
            <p className="text-sm leading-6 text-muted">
              {project.repository ? audience.sourcePublic : audience.noRepo}
            </p>
            {project.repository ? (
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
              >
                {audience.exploreRepo}
                <ArrowUpRight className="size-4" />
              </a>
            ) : (
              <span className="text-sm font-medium text-ink">{audience.notAvailable}</span>
            )}
          </div>
        </Row>
      </Container>
    </section>
  );
}

function FinalCta({ t, locale }: { t: Texts; locale: Locale }) {
  const page = t.pages.project;

  return (
    <section className="hero-atmosphere-dark relative isolate overflow-hidden py-20 text-white sm:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime">
            {page.finalCta.eyebrow}
          </p>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            {page.finalCta.title}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            {page.finalCta.text}
          </p>

          <Link
            href={localizedHref("/projects", locale)}
            className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
          >
            {page.finalCta.browse}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}