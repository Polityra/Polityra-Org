/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import {
  ArrowUpRight,
  GitBranch,
  Globe2,
} from "lucide-react";

import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { pageMetadata } from "@/lib/seo";
import { FolderOpenDot, Mouse } from "lucide-react";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Find the verified public ways to connect with Polityra and its open-source projects.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell>
      <Hero />
      <ContactDestination />
      <MoreInformation />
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
          Contact
        </p>

        <h1 className="mt-9 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem]">
          Connect through
          <br />
          <span className="hero-title-accent">open work.</span>
        </h1>

        <p className="hero-description mt-8 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
          Polityra has not published a general contact address or contact
          form. The public GitHub organization is the verified starting point
          for exploring its projects.
        </p>
      </Container>
    </section>
  );
}

function ContactDestination() {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <GitBranch className="h-5 w-5" />
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-cobalt">
              Public destination / GitHub
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Explore Polityra on GitHub.
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-muted">
              Browse the organization and its public repositories. For
              project-specific questions, use the relevant repository when
              one is available.
            </p>
          </div>

          <a
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
            href="https://github.com/Polityra"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit GitHub organization
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </section>
  );
}

function MoreInformation() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-line bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Globe2 className="h-5 w-5" />
            </div>

            <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
              Looking for a specific project?
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted">
              Explore Polityra's independent projects to find their
              descriptions and available public resources.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-line bg-canvas px-7 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
          >
            Explore projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
