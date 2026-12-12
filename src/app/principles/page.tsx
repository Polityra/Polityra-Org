
import Link from "next/link";
import {
  ArrowUpRight,
  Accessibility,
  Eye,
  GitBranch,
  HeartHandshake,
  Lightbulb,
  LockKeyhole,
  Scale,
  Users,
} from "lucide-react";

import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/seo";
import { FolderOpenDot } from "lucide-react";

export const metadata = pageMetadata({
  title: "Principles",
  description:
    "Learn about the principles behind Polityra's open-source work, from accessibility and collaboration to security and responsible innovation.",
  path: "/principles",
});

const principles = [
  {
    number: "01",
    icon: GitBranch,
    title: "Open source",
    text: "We build projects transparently and welcome community participation. Shared work should be inspectable and useful beyond its original creators.",
  },
  {
    number: "02",
    icon: Accessibility,
    title: "Accessibility",
    text: "Technology and knowledge should be approachable and useful to a broad audience, not only people who already know how to navigate them.",
  },
  {
    number: "03",
    icon: Eye,
    title: "Transparency",
    text: "Describe what a project does clearly. Be honest about what is available today, what is planned, and what remains uncertain.",
  },
  {
    number: "04",
    icon: Users,
    title: "Collaboration",
    text: "Good work can come from developers, researchers, designers, testers, writers, and people who support communities.",
  },
  {
    number: "05",
    icon: Scale,
    title: "Independence",
    text: "Each project can have its own goals, identity, and technical direction while remaining part of a shared open-source ecosystem.",
  },
  {
    number: "06",
    icon: LockKeyhole,
    title: "Security & responsibility",
    text: "Consider privacy, security, and the wider effects of technology throughout the way projects are designed and developed.",
  },
  {
    number: "07",
    icon: Lightbulb,
    title: "Practical innovation",
    text: "Experiment with new ideas in service of meaningful problems and useful outcomes, not novelty for its own sake.",
  },
];

export default function PrinciplesPage() {
  return (
    <PageShell>
      <Hero />
      <PrinciplesList />
      <FinalCta />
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
          How we work
        </p>

        <h1 className="mt-9 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem]">
          Principles for
          <br />
          <span className="hero-title-accent">building in the open.</span>
        </h1>

        <p className="hero-description mt-8 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
          These commitments shape how Polityra approaches its projects,
          communicates progress, and works with contributors.
        </p>
      </Container>
    </section>
  );
}

function PrinciplesList() {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our principles"
          title="The foundations of how we work."
          description="Seven commitments that guide our approach to open-source development and collaboration."
        />

        <div className="mt-12 divide-y divide-line border-y border-line">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.number}
                className="grid gap-5 py-8 sm:grid-cols-[64px_1fr_1.2fr] sm:items-start sm:gap-8 sm:py-10"
              >
                <span className="pt-1 font-mono text-sm text-cobalt">
                  {principle.number}
                </span>

                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                    {principle.title}
                  </h2>
                </div>

                <p className="max-w-xl text-sm leading-7 text-muted sm:pt-1">
                  {principle.text}
                </p>
              </article>
            );
          })}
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
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]">
            <HeartHandshake className="h-5 w-5 text-lime" />
          </div>

          <p className="mt-7 text-xs font-medium uppercase tracking-[0.2em] text-lime">
            Take part
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            Help shape what comes next.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Open-source development grows through shared ideas, different
            perspectives, and people willing to contribute.
          </p>

          <Link
            href="/community"
            className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
          >
            Ways to contribute
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
