
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  FlaskConical,
  HeartHandshake,
  Palette,
  ShieldCheck,
} from "lucide-react";

import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

import { FolderOpenDot } from "lucide-react";

export const metadata = pageMetadata({
  title: "Get involved",
  description:
    "Explore ways to contribute to Polityra projects through development, research, design, documentation, testing, and community support.",
  path: "/community",
});

const contributionPaths = [
  {
    number: "01",
    icon: Code2,
    title: "Software development",
    text: "Help build, improve, and maintain open-source project code.",
  },
  {
    number: "02",
    icon: FlaskConical,
    title: "Research & analysis",
    text: "Contribute careful research, source review, and analytical thinking.",
  },
  {
    number: "03",
    icon: Palette,
    title: "UI/UX & visual design",
    text: "Make project experiences clearer, more usable, and more accessible.",
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Documentation & writing",
    text: "Help people understand a project's purpose, use, and development.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Testing & quality",
    text: "Find rough edges, report issues, and help projects become more reliable.",
  },
  {
    number: "06",
    icon: HeartHandshake,
    title: "Community support",
    text: "Welcome contributors, share knowledge, and help conversations stay constructive.",
  },
];

export default function CommunityPage() {
  return (
    <PageShell>
      <Hero />
      <ContributionPaths />
      <NextStep />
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
          Get involved
        </p>

        <h1 className="mt-9 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem]">
          There is more than
          <br />
          <span className="hero-title-accent">one way to contribute.</span>
        </h1>

        <p className="hero-description mt-8 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
          Open projects benefit from many kinds of experience. Find a way to
          take part that fits your skills and interests.
        </p>
      </Container>
    </section>
  );
}

function ContributionPaths() {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Ways to contribute"
          title="Different skills. Shared progress."
          description="Open-source projects benefit from people with different backgrounds, interests, and experience."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contributionPaths.map((path) => {
            const Icon = path.icon;

            return (
              <article
                key={path.number}
                className="group rounded-3xl border border-line bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="font-mono text-xs text-muted">
                    / {path.number}
                  </span>
                </div>

                <h2 className="mt-8 text-xl font-semibold tracking-tight text-ink">
                  {path.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {path.text}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-cobalt transition-all duration-300 group-hover:w-16" />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function NextStep() {
  return (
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
                A practical first step
              </p>

              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Start with the project you care about.
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/65">
                Open Polityra has a public repository where you can explore the
                project and its current contribution guidance. For Polityra
                CMS, a public repository or community destination has not been
                supplied.
              </p>
            </div>

            <a
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
              href="https://github.com/Polityra/Open-Polityra"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Open Polityra on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
