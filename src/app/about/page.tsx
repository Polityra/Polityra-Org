import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { AtlasMark, StudioMark, BuildMark, PeopleMark, ShareMark, HorizonMark } from "@/components/marketing/marks";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "About",
    description:
      "Learn about Polityra, an independent open-source organization building useful technology and knowledge for everyone.",
    path: "/about",
  });
}

export default async function AboutPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.about.hero;
  const purpose = t.pages.about.purpose;
  const missionVision = t.pages.about.missionVision;
  const organization = t.pages.about.organization;
  const finalCta = t.pages.about.finalCta;
  const projects = getProjects(t);

  // Pillar and organization card icons are not translatable.
  const pillarIcons = [BuildMark, PeopleMark, ShareMark];

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div
          aria-hidden="true"
          className="hero-atmosphere hero-atmosphere-masked absolute inset-0 -z-10"
        />

        <Container className="relative">
          <h1 className="mt-7 max-w-4xl text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.055em] text-[#1b1f33] sm:text-[5.5rem] lg:text-[6.5rem]">
            {hero.titleLine1}
            <br />
            <span className="hero-title-accent">{hero.titleLine2}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={localizedHref("/projects", locale)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
            >
              {t.shared.meetTheProjects}
              <ArrowUpRight className="size-4" />
            </Link>

            <Link
              href={localizedHref("/principles", locale)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white/85 px-7 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:border-cobalt-200 hover:bg-cobalt-50"
            >
              {t.shared.ourPrinciples}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* PURPOSE */}
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              eyebrow={purpose.eyebrow}
              title={
                <>
                  {purpose.titleStart}{" "}
                  <span className="text-cobalt-700">{purpose.titleAccent}</span>
                </>
              }
            />

            <div className="pt-2">
              <p className="text-xl font-medium leading-8 tracking-tight text-ink sm:text-2xl sm:leading-9">
                {purpose.lead}
              </p>

              <p className="mt-6 text-[15px] leading-7 text-body">
                {purpose.text}
              </p>
            </div>
          </div>

          <ul className="mt-14 grid border-t border-line md:grid-cols-3 md:gap-10">
            {purpose.pillars.map((pillar, i) => {
              const Icon = pillarIcons[i];
              return (
                <li key={pillar.title} className="border-b border-line py-8 md:border-b-0">
                  <Icon />
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-body">{pillar.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={missionVision.eyebrow}
            title={missionVision.title}
            description={missionVision.description}
          />

          <div className="mt-12 grid border-t border-line md:grid-cols-2 md:divide-x md:divide-line">
            {[
              { Art: AtlasMark, label: missionVision.missionLabel, title: missionVision.missionTitle, text: missionVision.missionText },
              { Art: HorizonMark, label: missionVision.visionLabel, title: missionVision.visionTitle, text: missionVision.visionText },
            ].map(({ Art, label, title, text }) => (
              <article key={title} className="border-b border-line py-10 md:border-b-0 md:pr-12 md:last:pl-12 md:last:pr-0">
                <Art />
                <p className="mt-8 text-sm font-medium text-muted">{label}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h2>
                <p className="mt-4 text-sm leading-7 text-body">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ORGANIZATION */}
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow={organization.eyebrow}
                title={
                  <>
                    {organization.titleLine1}
                    <br />
                    <span className="text-cobalt-700">{organization.titleLine2}</span>
                  </>
                }
              />

              <p className="mt-8 text-xl font-medium leading-8 tracking-tight text-ink">
                {organization.lead}
              </p>

              <p className="mt-5 text-[15px] leading-7 text-body">
                {organization.text}
              </p>

              <Link
                href={localizedHref("/projects", locale)}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 transition-colors hover:text-ink"
              >
                {t.shared.meetTheProjects}
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            {/* Umbrella diagram */}
            <div>
              <div className="flex items-center gap-3 rounded-2xl bg-night p-5 text-white">
                <div className="flex size-10 items-center justify-center rounded-xl">
                  <Image src={"/logo.png"} alt="Logo" width={50} height={50} />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-tight">
                    POLITYRA
                  </p>
                  <p className="text-xs text-white/60">{organization.parent}</p>
                </div>
              </div>

              {/* Connector */}
              <div aria-hidden="true" className="mx-auto h-6 w-px bg-line-strong" />

              <div className="grid gap-3 sm:grid-cols-2">
                {projects.map((project) => {
                  const Art = project.slug === "polityra-studio" ? StudioMark : AtlasMark;

                  return (
                    <Link
                      key={project.slug}
                      href={localizedHref(`/projects/${project.slug}`, locale)}
                      className="group rounded-2xl border border-line bg-canvas p-5 transition-colors hover:border-cobalt-200 hover:bg-cobalt-50"
                    >
                      <Art />
                      <h3 className="mt-5 flex items-center justify-between text-lg font-semibold tracking-tight text-ink">
                        {project.name}
                        <ArrowUpRight className="size-4 text-muted group-hover:text-cobalt-700" />
                      </h3>
                      <p className="mt-1 text-xs font-medium text-cobalt-700">{project.category}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="hero-atmosphere-dark relative isolate overflow-hidden py-20 text-white sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">
              {finalCta.eyebrow}
            </p>

            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              {finalCta.title}
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              {finalCta.text}
            </p>

            <Link
              href={localizedHref("/principles", locale)}
              className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
            >
              {finalCta.link}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}