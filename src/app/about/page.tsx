
import Link from "next/link";
import {
  ArrowUpRight,
  Globe2,
  HeartHandshake,
  Layers3,
} from "lucide-react";

import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/seo";
import { FolderOpenDot, MessagesCircle, TableOfContents, MousePointerClick, MoveDown, GitCompareArrows } from "lucide-react";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Learn about Polityra, an independent open-source organization building useful technology and knowledge for everyone.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell>
      <Hero />
      <Purpose />
      <MissionVision />
      <Organization />
      <FinalCta />
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div
        aria-hidden="true"
        className="hero-atmosphere absolute inset-x-0 top-0 -z-10 h-full"
      />

      <Container className="relative">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-dot" />
          About Polityra
        </p>

        <h1 className="mt-9 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem]">
          Open technology.
          <br />
          <span className="hero-title-accent">Built for everyone.</span>
        </h1>

        <p className="hero-description mt-8 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
          Polityra is an independent organization creating open-source
          projects that make useful technology, tools, and knowledge more
          accessible.
        </p>
      </Container>
    </section>
  );
}

function Purpose() {
  return (
    <section className="border-y border-line py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="01 / Our purpose"
            title={
              <>
                Build things people can use, understand, and{" "}
                <span className="text-cobalt">build on.</span>
              </>
            }
          />

          <div className="pt-2">
            <p className="text-xl font-medium leading-8 tracking-tight text-ink sm:text-2xl sm:leading-9">
              Useful technology and knowledge should be approachable to more
              people.
            </p>

            <p className="mt-6 text-[15px] leading-7 text-muted">
              Polityra exists to develop open projects, invite collaboration,
              and make shared work available for others to explore and extend.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function MissionVision() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="02 / What drives us"
          title="A shared purpose. Two guiding ideas."
          description="Our mission and vision shape how we approach technology, collaboration, and open development."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Globe2 className="h-5 w-5" />
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-cobalt">
              Our mission
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Make useful technology more accessible.
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted">
              Build and support open-source projects that make useful
              technology, tools, and knowledge more accessible to everyone.
            </p>

            <div className="mt-8 h-1 w-12 rounded-full bg-cobalt" />
          </article>

          <article className="rounded-3xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <HeartHandshake className="h-5 w-5" />
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-cobalt">
              Our vision
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              A more open, collaborative ecosystem.
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted">
              Help create an ecosystem where people can explore ideas, use
              powerful tools, contribute to development, and build on shared
              work.
            </p>

            <div className="mt-8 h-1 w-12 rounded-full bg-lime" />
          </article>
        </div>
      </Container>
    </section>
  );
}

function Organization() {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="03 / Organization & projects"
            title={
              <>
                One umbrella.
                <br />
                <span className="text-cobalt">Distinct initiatives.</span>
              </>
            }
          />

          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Layers3 className="h-5 w-5" />
            </div>

            <p className="mt-7 text-xl font-medium leading-8 tracking-tight text-ink">
              Independent projects, connected by a shared open-source
              philosophy.
            </p>

            <p className="mt-5 text-[15px] leading-7 text-muted">
              Polityra is the parent organization. Open Polityra and Polityra
              CMS are separate projects, each with its own purpose and
              direction. They are not features of one shared product.
            </p>

            <Link
              href="/projects"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt transition-colors hover:text-ink"
            >
              Meet the projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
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
            Curious about how we work?
          </p>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            Our principles guide every project.
          </h2>

          <Link
            href="/principles"
            className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
          >
            Read our principles
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
