import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  Eye,
  FileSearch,
  GitBranch,
  Globe2,
  Handshake,
  Layers3,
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
      <ValuesStrip />
      <Introduction />
      <Projects />
      <Principles />
      <HowItWorks />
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
          Building technology.
          <br />
          <span className="hero-title-accent">Opening possibilities.</span>
        </h1>

        <p className="animate-fade-up mt-7 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8 [animation-delay:80ms]">
          Independent projects. Shared purpose. Polityra brings open-source
          technology together to make research, creation, and digital tools
          more accessible to everyone.
        </p>

        <div className="animate-fade-up mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row [animation-delay:160ms]">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-[var(--accent)] px-7 text-white hover:bg-[var(--accent-hover)]"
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
            className="h-12 rounded-full border-line bg-white/85 px-7 backdrop-blur-sm"
          >
            <Link href="/community">
              Get involved
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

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
      href: "/projects/polityra-atlas",
    },
    {
      icon: Layers3,
      number: "02",
      title: "Website creation",
      description: "Build and refine websites with AI assistance.",
      tag: "Polityra Studio",
      href: "/projects/polityra-studio",
    },
    {
      icon: Code2,
      number: "03",
      title: "Open technology",
      description: "Build, understand, and share digital tools.",
      tag: "Open source",
      href: "/community",
    },
  ];

  return (
    <div className="animate-fade-up mt-16 w-full max-w-5xl text-left [animation-delay:320ms]">
      <div className="overflow-hidden rounded-[24px] border border-line bg-surface/90 p-4 shadow-[0_30px_100px_rgba(20,40,60,0.12)] backdrop-blur-xl sm:rounded-[30px] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl text-white">
              <Image src={"/logo.png"} alt="Logo" width={50} height={50}/>
            </div>

            <div>
              <p className="text-sm font-semibold tracking-tight text-ink">
                POLITYRA
              </p>
              <p className="text-xs text-muted">Open technology ecosystem</p>
            </div>
          </div>

          <span className="rounded-full border border-line bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Independent projects
          </span>
        </div>

        <div className="grid gap-3 pt-5 md:grid-cols-3">
          {previewItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.number}
                href={item.href}
                className="group rounded-2xl border border-line bg-canvas p-5 transition-all hover:-translate-y-0.5 hover:border-cobalt-200 hover:bg-cobalt-50 sm:p-6"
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
              Built around open collaboration.
            </span>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">
            Open source · Shared knowledge
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- */
/* VALUES STRIP                     */
/* -------------------------------- */

function ValuesStrip() {
  const items = [
    { icon: GitBranch, label: "Open source" },
    { icon: Eye, label: "Transparent development" },
    { icon: ShieldCheck, label: "Privacy-minded" },
    { icon: Handshake, label: "Community-built" },
  ];

  return (
    <section className="border-b border-line bg-surface">
      <Container>
        <ul className="grid grid-cols-2 divide-x divide-line md:grid-cols-4">
          {items.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center justify-center gap-3 px-4 py-6 text-sm font-medium text-ink"
            >
              <Icon className="size-4 text-cobalt" />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* INTRODUCTION                     */
/* -------------------------------- */

function Introduction() {
  const points = [
    { value: "Independent", label: "Each project sets its own direction" },
    { value: "Open", label: "Public code and honest limitations" },
    { value: "Shared", label: "One purpose behind different tools" },
  ];

  return (
    <section id="introduction" className="py-24 sm:py-32">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="About Polityra"
            title={
              <>
                Different projects.
                <br />
                <span className="text-cobalt-700">A shared purpose.</span>
              </>
            }
          />

          <div className="pt-2">
            <p className="text-xl font-medium leading-8 tracking-tight text-ink sm:text-2xl sm:leading-9">
              Technology should be something people can understand, use, and
              build upon.
            </p>

            <p className="mt-6 text-[15px] leading-7 text-body">
              Polityra brings independent open-source projects together under
              one organization. Each project addresses a different need and
              follows its own direction.
            </p>

            <p className="mt-4 text-[15px] leading-7 text-body">
              What connects them is a belief that people should be able to
              understand the tools they use, take part in their development,
              and build on shared work.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 transition-colors hover:text-ink"
            >
              More about Polityra
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {points.map((point) => (
            <div key={point.value} className="bg-surface p-7 sm:p-8">
              <dt className="text-2xl font-semibold tracking-tight text-ink">
                {point.value}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-muted">
                {point.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* PROJECTS                         */
/* -------------------------------- */

function Projects() {
  return (
    <section className="border-y border-line bg-canvas py-24 sm:py-32">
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
            className="w-fit shrink-0 rounded-full bg-surface"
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
/* PRINCIPLES (bento)               */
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

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {/* Dark feature card spans the left column on desktop */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-night p-7 text-white sm:p-9 lg:row-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-cobalt/40 blur-3xl"
            />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                Our approach
              </p>

              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight">
                Work others can learn from.
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/75">
                Openness means more than sharing code. It means making
                decisions, limitations, and project direction understandable.
              </p>
            </div>

            <Button
              asChild
              variant="outline"
              className="relative mt-10 w-fit rounded-full border-white/25 bg-white/[0.06] text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/principles">
                Our principles
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 lg:col-span-2 lg:grid-cols-2">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`rounded-3xl border border-line bg-surface p-7 sm:p-8 ${
                    index === 0 ? "lg:col-span-2" : ""
                  }`}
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

                  <p className="mt-3 max-w-xl text-sm leading-7 text-body">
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
/* HOW IT WORKS (3 steps)           */
/* -------------------------------- */

function HowItWorks() {
  const steps = [
    {
      icon: Compass,
      step: "01",
      title: "Explore",
      text: "Browse the projects, read their goals, and see what each one is for.",
      href: "/projects",
      link: "See projects",
    },
    {
      icon: BookOpen,
      step: "02",
      title: "Understand",
      text: "Read the source and documentation. Limitations are stated openly.",
      href: "https://github.com/Polityra",
      link: "Read the code",
      external: true,
    },
    {
      icon: Users,
      step: "03",
      title: "Contribute",
      text: "Pick something that fits your skills and help move it forward.",
      href: "/community",
      link: "Join in",
    },
  ];

  return (
    <section className="border-y border-line bg-surface py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-700">
            How to get started
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl">
            From curiosity to contribution.
          </h2>
          <p className="mt-5 text-base leading-7 text-body">
            Three simple steps, whatever your background.
          </p>
        </div>

        <div className="relative mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            const linkClass =
              "mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 transition-colors hover:text-ink";

            return (
              <article
                key={item.step}
                className="relative rounded-3xl border border-line bg-canvas p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-cobalt text-white">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-body">{item.text}</p>

                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {item.link}
                    <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <Link href={item.href} className={linkClass}>
                    {item.link}
                    <ArrowUpRight className="size-4" />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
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
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Taking part"
              title="Contributions come in many forms."
              description="You don't need to be a developer to make a meaningful contribution to open source."
            />

            <Button asChild variant="dark" className="mt-8 rounded-full px-6">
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
                  className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-cobalt-200 hover:bg-cobalt-50"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-body">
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

        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-lime">
          Explore. Understand. Contribute.
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          Better technology starts with open possibilities.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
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
            className="h-12 rounded-full border-white/25 bg-white/[0.06] px-7 text-white hover:bg-white/10 hover:text-white"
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
          <p className="text-xs tracking-wide text-white/55">
            POLITYRA · OPEN TECHNOLOGY · SHARED POSSIBILITIES
          </p>
        </div>
      </Container>
    </section>
  );
}