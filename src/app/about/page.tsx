import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe2,
  HeartHandshake,
  Layers3,
  Share2,
  Users,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import {
  Container,
  PageShell,
  SectionHeading,
} from "@/components/marketing/primitives";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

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
          Open technology.
          <br />
          <span className="hero-title-accent">Built for everyone.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
          Polityra is an independent organization creating open-source
          projects that make useful technology, tools, and knowledge more
          accessible.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
          >
            Meet the projects
            <ArrowUpRight className="size-4" />
          </Link>

          <Link
            href="/principles"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white/85 px-7 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:border-cobalt-200 hover:bg-cobalt-50"
          >
            Our principles
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* PURPOSE                          */
/* -------------------------------- */

function Purpose() {
  const pillars = [
    {
      icon: Wrench,
      title: "Develop open projects",
      text: "Build tools and knowledge resources in the open.",
    },
    {
      icon: Users,
      title: "Invite collaboration",
      text: "Make it easy for others to take part.",
    },
    {
      icon: Share2,
      title: "Share the work",
      text: "Keep results available to explore and extend.",
    },
  ];

  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="01 / Our purpose"
            title={
              <>
                Build things people can use, understand, and{" "}
                <span className="text-cobalt-700">build on.</span>
              </>
            }
          />

          <div className="pt-2">
            <p className="text-xl font-medium leading-8 tracking-tight text-ink sm:text-2xl sm:leading-9">
              Useful technology and knowledge should be approachable to more
              people.
            </p>

            <p className="mt-6 text-[15px] leading-7 text-body">
              Polityra exists to develop open projects, invite collaboration,
              and make shared work available for others to explore and extend.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-canvas p-7 sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-body">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* MISSION & VISION                 */
/* -------------------------------- */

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
          {/* Mission: light card */}
          <article className="flex flex-col rounded-3xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-200 hover:shadow-[var(--shadow-panel)] sm:p-10">
            <div className="flex items-center justify-between">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-cobalt text-white">
                <Globe2 className="size-5" />
              </div>
              <span className="font-mono text-xs text-muted">Mission</span>
            </div>

            <h2 className="mt-10 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Make useful technology more accessible.
            </h2>

            <p className="mt-5 text-sm leading-7 text-body">
              Build and support open-source projects that make useful
              technology, tools, and knowledge more accessible to everyone.
            </p>

            <div className="mt-auto pt-8">
              <div className="h-1 w-12 rounded-full bg-cobalt" />
            </div>
          </article>

          {/* Vision: dark card */}
          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-night p-8 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-cobalt/40 blur-3xl"
            />

            <div className="relative flex items-center justify-between">
              <div className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-lime">
                <HeartHandshake className="size-5" />
              </div>
              <span className="font-mono text-xs text-white/60">Vision</span>
            </div>

            <h2 className="relative mt-10 text-2xl font-semibold tracking-tight sm:text-3xl">
              A more open, collaborative ecosystem.
            </h2>

            <p className="relative mt-5 text-sm leading-7 text-white/75">
              Help create an ecosystem where people can explore ideas, use
              powerful tools, contribute to development, and build on shared
              work.
            </p>

            <div className="relative mt-auto pt-8">
              <div className="h-1 w-12 rounded-full bg-lime" />
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- */
/* ORGANIZATION                     */
/* -------------------------------- */

function Organization() {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="03 / Organization & projects"
              title={
                <>
                  One umbrella.
                  <br />
                  <span className="text-cobalt-700">Distinct initiatives.</span>
                </>
              }
            />

            <p className="mt-8 text-xl font-medium leading-8 tracking-tight text-ink">
              Independent projects, connected by a shared open-source
              philosophy.
            </p>

            <p className="mt-5 text-[15px] leading-7 text-body">
              Polityra is the parent organization. Polityra Atlas and Polityra
              Studio are separate projects, each with its own purpose and
              direction. They are not features of one shared product.
            </p>

            <Link
              href="/projects"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 transition-colors hover:text-ink"
            >
              Meet the projects
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Umbrella diagram */}
          <div>
            <div className="flex items-center gap-3 rounded-2xl bg-night p-5 text-white">
              <div className="flex size-10 items-center justify-center rounded-xl">
              <Image src={"/logo.png"} alt="Logo" width={50} height={50}/>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-tight">
                  POLITYRA
                </p>
                <p className="text-xs text-white/60">Parent organization</p>
              </div>
            </div>

            {/* Connector */}
            <div aria-hidden="true" className="mx-auto h-6 w-px bg-line-strong" />

            <div className="grid gap-3 sm:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group rounded-2xl border border-line bg-canvas p-5 transition-all hover:-translate-y-0.5 hover:border-cobalt-200 hover:bg-cobalt-50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                      <Layers3 className="size-5" />
                    </div>
                    <ArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt-700" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                    {project.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-cobalt-700">
                    {project.category}
                  </p>
                </Link>
              ))}
            </div>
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
    <section className="hero-atmosphere-dark relative isolate overflow-hidden py-20 text-white sm:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">
            Curious about how we work?
          </p>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            Our principles guide every project.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Seven commitments shape how we build, communicate, and work with
            contributors.
          </p>

          <Link
            href="/principles"
            className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition-colors hover:bg-lime/90"
          >
            Read our principles
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}