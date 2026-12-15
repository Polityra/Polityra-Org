import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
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

export const metadata = pageMetadata({
  title: "Principles",
  description:
    "Learn about the principles behind Polityra's open-source work, from accessibility and collaboration to security and responsible innovation.",
  path: "/principles",
});

const principles = [
  {
    id: "open-source",
    number: "01",
    icon: GitBranch,
    title: "Open source",
    text: "We build projects transparently and welcome community participation. Shared work should be inspectable and useful beyond its original creators.",
  },
  {
    id: "accessibility",
    number: "02",
    icon: Accessibility,
    title: "Accessibility",
    text: "Technology and knowledge should be approachable and useful to a broad audience, not only people who already know how to navigate them.",
  },
  {
    id: "transparency",
    number: "03",
    icon: Eye,
    title: "Transparency",
    text: "Describe what a project does clearly. Be honest about what is available today, what is planned, and what remains uncertain.",
  },
  {
    id: "collaboration",
    number: "04",
    icon: Users,
    title: "Collaboration",
    text: "Good work can come from developers, researchers, designers, testers, writers, and people who support communities.",
  },
  {
    id: "independence",
    number: "05",
    icon: Scale,
    title: "Independence",
    text: "Each project can have its own goals, identity, and technical direction while remaining part of a shared open-source ecosystem.",
  },
  {
    id: "security",
    number: "06",
    icon: LockKeyhole,
    title: "Security & responsibility",
    text: "Consider privacy, security, and the wider effects of technology throughout the way projects are designed and developed.",
  },
  {
    id: "innovation",
    number: "07",
    icon: Lightbulb,
    title: "Practical innovation",
    text: "Experiment with new ideas in service of meaningful problems and useful outcomes, not novelty for its own sake.",
  },
];

const practice = [
  {
    title: "Say what is real",
    text: "Project pages separate what exists today from what is planned.",
  },
  {
    title: "Keep the door open",
    text: "Code, research, testing, writing, and design all count as contributions.",
  },
  {
    title: "Respect each project",
    text: "Every project keeps its own direction under shared values.",
  },
];

export default function PrinciplesPage() {
  return (
    <PageShell>
      <Hero />
      <PrinciplesList />
      <InPractice />
      <FinalCta />
    </PageShell>
  );
}

/* -------------------------------- */
/* HERO                             */
/* -------------------------------- */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div
        aria-hidden="true"
        className="hero-atmosphere hero-atmosphere-masked absolute inset-0 -z-10"
      />

      <Container className="relative">

        <h1 className="mt-7 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.055em] text-[#1b1f33] sm:text-[5.5rem] lg:text-[6.5rem]">
          Principles for
          <br />
          <span className="hero-title-accent">building in the open.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
          These commitments shape how Polityra approaches its projects,
          communicates progress, and works with contributors.
        </p>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* PRINCIPLES                       */
/* -------------------------------- */

function PrinciplesList() {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Sticky intro with jump links */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Our principles"
              title="The foundations of how we work."
              description="Seven commitments that guide our approach to open-source development and collaboration."
            />

            <nav
              aria-label="Jump to a principle"
              className="mt-10 hidden border-l border-line lg:block"
            >
              {principles.map((p) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="group -ml-px flex items-center gap-3 border-l border-transparent py-2 pl-4 text-sm text-muted transition-colors hover:border-cobalt hover:text-cobalt-700"
                >
                  <span className="font-mono text-xs">{p.number}</span>
                  {p.title}
                </a>
              ))}
            </nav>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.id}
                  id={principle.id}
                  className="scroll-mt-28 rounded-3xl border border-line bg-canvas p-6 transition-colors hover:border-cobalt-200 hover:bg-cobalt-50 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-cobalt text-white">
                      <Icon className="size-5" />
                    </div>

                    <span className="font-mono text-sm text-muted">
                      {principle.number}
                    </span>
                  </div>

                  <h2 className="mt-7 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {principle.title}
                  </h2>

                  <p className="mt-3 max-w-xl text-[15px] leading-7 text-body">
                    {principle.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* IN PRACTICE                      */
/* -------------------------------- */

function InPractice() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-700">
            In practice
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-5xl">
            What this looks like day to day.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {practice.map((item, index) => (
            <div key={item.title} className="bg-surface p-7 sm:p-8">
              <span className="font-mono text-xs text-cobalt-700">
                0{index + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-body">{item.text}</p>
            </div>
          ))}
        </div>

        <Link
          href="/projects"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 transition-colors hover:text-ink"
        >
          See the projects
          <ArrowRight className="size-4" />
        </Link>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* FINAL CTA                        */
/* -------------------------------- */

function FinalCta() {
  return (
    <section className="hero-atmosphere-dark relative isolate overflow-hidden py-20 text-white sm:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]">
            <HeartHandshake className="h-5 w-5 text-lime" />
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-lime">
            Take part
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            Help shape what comes next.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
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