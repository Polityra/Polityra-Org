/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Home,
  SearchX,
} from "lucide-react";

import { PageShell, Container } from "@/components/marketing/primitives";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden py-20 sm:py-28">
        {/* Background atmosphere */}
        <div
          aria-hidden="true"
          className="hero-atmosphere absolute inset-0 opacity-70"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt/[0.07] blur-[110px]"
        />

        <Container>
          <div className="relative mx-auto max-w-3xl text-center">
            {/* Eyebrow */}
            <div className="animate-fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-2 backdrop-blur">
              <span className="size-1.5 rounded-full bg-cobalt" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Navigation error
              </span>
            </div>

            {/* 404 visual */}
            <div className="animate-fade-up relative mx-auto mb-8 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute size-64 rounded-full border border-cobalt/[0.08] sm:size-80"
              />
              <div
                aria-hidden="true"
                className="absolute size-48 rounded-full border border-dashed border-cobalt/[0.15] sm:size-64"
              />

              <div className="relative flex items-center gap-2 sm:gap-4">
                <span className="text-[104px] font-semibold leading-none tracking-[-0.09em] text-ink/15 sm:text-[160px]">
                  4
                </span>

                <div className="relative flex size-24 items-center justify-center rounded-full border border-cobalt/20 bg-cobalt/[0.07] shadow-[0_0_70px_rgba(37,99,235,0.12)] sm:size-36">
                  <div className="absolute inset-3 rounded-full border border-cobalt/15" />
                  <Compass className="size-10 text-cobalt sm:size-16" />
                  <span className="absolute -right-1 top-2 size-3 rounded-full border-2 border-canvas bg-lime" />
                </div>

                <span className="text-[104px] font-semibold leading-none tracking-[-0.09em] text-ink/15 sm:text-[160px]">
                  4
                </span>
              </div>

              <span className="absolute -right-2 top-4 text-cobalt/40 sm:right-12">
                <SearchX className="size-6 sm:size-8" />
              </span>
            </div>

            {/* Message */}
            <div className="animate-fade-up">
              <p className="hero-eyebrow justify-center">
                <span className="hero-eyebrow-dot" />
                Off the map
              </p>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
                This page
                <br />
                <span className="hero-title-accent">doesn't exist.</span>
              </h1>

              <p className="hero-description mx-auto mt-6 max-w-lg">
                The page you're looking for may have moved, been removed,
                or never existed. Let's get you back on track.
              </p>
            </div>

            {/* Actions */}
            <div className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                variant="dark"
                className="w-full rounded-full px-7 sm:w-auto"
              >
                <Link href="/">
                  <Home className="mr-2 size-4" />
                  Back to homepage
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full rounded-full bg-transparent px-7 sm:w-auto"
              >
                <Link href="/projects">
                  Explore projects
                  <ArrowUpRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>

            {/* Additional navigation */}
            <div className="animate-fade-up mt-16 border-t border-line pt-8">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                You might be looking for
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-cobalt"
                >
                  About Polityra
                  <ArrowUpRight className="size-3.5" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-cobalt"
                >
                  Projects
                  <ArrowUpRight className="size-3.5" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-cobalt"
                >
                  Contact
                  <ArrowUpRight className="size-3.5" />
                </Link>

                <a
                  href="https://github.com/Polityra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-cobalt"
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-3.5" />
              Return to Polityra
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
