
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  FileSearch,
  GitBranch,
  Globe2,
  Layers3,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/seo";

import { FolderOpenDot, MessagesCircle, TableOfContents, MousePointerClick, MoveDown, GitCompareArrows } from "lucide-react";

export const metadata = pageMetadata({
  title: "Polityra — Open-Source Projects for Research & Technology",
  description:
    "Polityra is an independent open-source organization building projects for geopolitical research, strategic analysis, AI-assisted websites, and accessible technology.",
  path: "/",
  home: true,
});

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Polityra",
  url: "https://github.com/Polityra",
  description:
    "An open-source organization creating tools for research, website building, and accessible technology.",
  sameAs: ["https://github.com/Polityra"],
};

export default function Home() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Hero />
      <Introduction />
      <Projects />
      <Principles />
      <FocusAreas />
      <Community />
      <FinalCta />
    </PageShell>
  );
}

/* -------------------------------- */
/* HERO                             */
/* -------------------------------- */

function Hero() {
  return (
    <section className="relative -mt-16 isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="hero-atmosphere animate-drift absolute -inset-x-[5%] inset-y-0 -z-10"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-gradient-to-b from-transparent to-background"
      />

      <Container className="flex min-h-[760px] flex-col items-center pb-24 pt-40 text-center sm:min-h-[850px] sm:pt-48">
        <div className="animate-fade-up hero-eyebrow">
          <span className="hero-eyebrow-dot" />
          Independent open-source organization
        </div>

        <h1 className="animate-fade-up mt-9 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem]">
          Building technology.
          <br />
          <span className="hero-title-accent">
            Opening possibilities.
          </span>
        </h1>

        <p className="animate-fade-up hero-description mt-7 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 [animation-delay:80ms]">
          Independent projects. Shared purpose. Polityra brings open-source
          technology together to make research, creation, and digital tools
          more accessible to everyone.
        </p>

        <div className="animate-fade-up mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row [animation-delay:160ms]">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-[var(--accent)] px-7 text-[#101016] hover:bg-[var(--accent-hover)]"
          >
            <Link href="/projects">
              Explore projects
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-full border-line bg-surface/70 px-7 backdrop-blur-sm"
          >
            <Link href="/community">
              Get involved
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <a
          href="#introduction"
          className="hero-discover animate-fade-up mt-14 inline-flex items-center gap-2 text-xs font-medium tracking-wide [animation-delay:240ms]"
        >
          Discover Polityra
          <span aria-hidden="true">↓</span>
        </a>

        <HeroPreview />
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* HERO PREVIEW                     */
/* -------------------------------- */

function HeroPreview() {
  const previewItems = [
    {
      icon: FileSearch,
      number: "01",
      title: "Research and analysis",
      description: "Explore complex global developments.",
      tag: "Polityra Atlas",
    },
    {
      icon: Layers3,
      number: "02",
      title: "Website creation",
      description: "Explore accessible website-building tools.",
      tag: "Polityra Studio",
    },
    {
      icon: Code2,
      number: "03",
      title: "Open technology",
      description: "Build, understand, and share digital tools.",
      tag: "Open source",
    },
  ];

  return (
    <div className="animate-fade-up mt-20 w-full max-w-5xl text-left [animation-delay:320ms]">
      <div className="overflow-hidden rounded-[24px] border border-line bg-surface/90 p-4 shadow-[0_30px_100px_rgba(20,40,60,0.10)] backdrop-blur-xl sm:rounded-[30px] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt text-white">
              <Compass className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-semibold tracking-tight text-ink">
                POLITYRA
              </p>
              <p className="text-xs text-muted">Open technology ecosystem</p>
            </div>
          </div>

          <span className="rounded-full border border-line bg-canvas px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Independent projects
          </span>
        </div>

        <div className="grid gap-3 pt-5 md:grid-cols-3">
          {previewItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="rounded-2xl border border-line bg-canvas p-5 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="font-mono text-xs text-muted">
                    / {item.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-line pt-4">
                  <span className="text-xs font-medium text-cobalt">
                    {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-night px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <GitBranch className="h-4 w-4 text-lime" />
            <span className="text-sm font-medium">
              Built around open collaboration.
            </span>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-wider text-white/45">
            Open source · Shared knowledge
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- */
/* INTRODUCTION                     */
/* -------------------------------- */

function Introduction() {
  return (
    <section id="introduction" className="py-24 sm:py-32">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="About Polityra"
              title={
                <>
                  Different projects.
                  <br />
                  <span className="text-cobalt">A shared purpose.</span>
                </>
              }
            />
          </div>

          <div className="pt-2">
            <p className="text-xl font-medium leading-8 tracking-tight text-ink sm:text-2xl sm:leading-9">
              Technology should be something people can understand, use, and
              build upon.
            </p>

            <p className="mt-6 text-[15px] leading-7 text-muted">
              Polityra brings independent open-source projects together under
              one organization. Each project addresses a different need and
              follows its own direction.
            </p>

            <p className="mt-4 text-[15px] leading-7 text-muted">
              What connects them is a belief that people should be able to
              understand the tools they use, take part in their development,
              and build on shared work.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt transition-colors hover:text-ink"
            >
              More about Polityra
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* PROJECTS                         */
/* -------------------------------- */

function Projects() {
  return (
    <section className="border-y border-line bg-surface py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our projects"
            title="Ideas turned into projects."
            description="Independent initiatives exploring different areas of technology."
          />

          <Button
            asChild
            variant="outline"
            className="w-fit shrink-0 rounded-full"
          >
            <Link href="/projects">
              All projects
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">
          These are separate initiatives with different goals. Their project
          pages describe their intended direction and link to public resources
          where available.
        </p>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* PRINCIPLES                       */
/* -------------------------------- */

function Principles() {
  const principles = [
    {
      icon: Globe2,
      title: "Accessible technology",
      text: "Useful technology should be accessible to people, not limited by unnecessary barriers.",
    },
    {
      icon: GitBranch,
      title: "Open development",
      text: "Public code and transparent development make it easier to understand and improve projects.",
    },
    {
      icon: ShieldCheck,
      title: "Responsible development",
      text: "Security, privacy, and honest communication belong throughout the development process.",
    },
  ];

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why open source"
          title="Technology should be open to possibility."
          description="We believe in building things that others can understand, learn from, and improve."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-line bg-surface p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-5 rounded-3xl bg-night p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-lime">
              Our approach
            </p>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              Work others can learn from.
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/60">
              Openness means more than sharing code. It means making decisions,
              limitations, and project direction understandable.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="w-fit shrink-0 rounded-full border-white/20 bg-white/[0.05] text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/principles">
              Our principles
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* FOCUS AREAS                      */
/* -------------------------------- */

function FocusAreas() {
  const areas = [
    {
      icon: FileSearch,
      number: "01",
      title: "Research and analysis",
      description:
        "Open Polityra is intended to support research into complex developments, including geopolitical and economic analysis, security, and resilience.",
      details:
        "Scenarios, forecasting, reports, and source management.",
      href: "/projects/polityra-atlas",
      link: "Explore Polityra Atlas",
    },
    {
      icon: Layers3,
      number: "02",
      title: "Website creation",
      description:
        "Polityra Studio is a separate project focused on making websites easier to create and manage through AI-assisted workflows.",
      details:
        "Website management, AI-assisted workflows, and infrastructure ownership.",
      href: "/projects/polityra-studio",
      link: "Explore Polityra Studio",
    },
  ];

  return (
    <section className="border-y border-line bg-canvas py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Areas of exploration"
              title="Different questions need different tools."
              description="Our projects explore different areas of technology while sharing Polityra's open-source approach."
            />
          </div>

          <div className="space-y-4">
            {areas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.number}
                  className="rounded-3xl border border-line bg-surface p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="font-mono text-xs text-muted">
                      {area.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {area.description}
                  </p>

                  <p className="mt-4 border-l-2 border-cobalt/40 pl-3 text-xs leading-6 text-muted">
                    {area.details}
                  </p>

                  <Link
                    href={area.href}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cobalt transition-colors hover:text-ink"
                  >
                    {area.link}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-6 text-muted">
          Project descriptions explain intended direction and scope. They do
          not imply that every planned capability is currently available.
        </p>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* COMMUNITY                        */
/* -------------------------------- */

function Community() {
  const contributions = [
    {
      icon: Code2,
      title: "Development",
      text: "Help build features, improve code, and solve technical problems.",
    },
    {
      icon: BookOpen,
      title: "Documentation",
      text: "Make projects easier to understand through clear documentation.",
    },
    {
      icon: Search,
      title: "Research and testing",
      text: "Investigate ideas, test functionality, and identify improvements.",
    },
    {
      icon: Users,
      title: "Community",
      text: "Share knowledge, discuss ideas, and help others get involved.",
    },
  ];

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Taking part"
              title="Contributions come in many forms."
              description="You don't need to be a developer to make a meaningful contribution to open source."
            />

            <Button
              asChild
              variant="dark"
              className="mt-8 rounded-full px-6"
            >
              <Link href="/community">
                Join the community
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {contributions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-line bg-surface p-5"
                >
                  <Icon className="h-5 w-5 text-cobalt" />

                  <h3 className="mt-5 text-base font-semibold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* FINAL CTA                        */
/* -------------------------------- */

function FinalCta() {
  return (
    <section className="hero-atmosphere-dark relative isolate overflow-hidden py-24 text-center text-white sm:py-32">
      <Container>
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]">
          <Sparkles className="h-5 w-5 text-lime" />
        </div>

        <p className="mt-7 text-xs font-medium uppercase tracking-[0.2em] text-lime">
          Explore. Understand. Contribute.
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          Better technology starts with open possibilities.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
          Discover what Polityra is building, explore independent projects,
          and find your own way to take part.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-lime px-7 text-ink hover:bg-lime/90"
          >
            <Link href="/projects">
              Explore projects
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-full border-white/20 bg-white/[0.05] px-7 text-white hover:bg-white/10 hover:text-white"
          >
            <a
              href="https://github.com/Polityra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch className="mr-2 h-4 w-4" />
              Visit GitHub
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6">
          <p className="text-xs tracking-wide text-white/35">
            POLITYRA · OPEN TECHNOLOGY · SHARED POSSIBILITIES
          </p>
        </div>
      </Container>
    </section>
  );
}
