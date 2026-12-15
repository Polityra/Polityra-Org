import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, GitBranch, Layers3 } from "lucide-react";

import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-200 hover:shadow-[var(--shadow-panel)] focus-within:border-cobalt-200">
      {/* Hover wash, same cobalt tint as the hero preview cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cobalt-50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex flex-1 flex-col p-7 sm:p-8">
        {/* Top row */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div className="flex size-14 items-center justify-center overflow-hidden rounded-2xl border border-cobalt-200 bg-cobalt-50">
            {project.logo ? (
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                width={56}
                height={56}
                className="size-full bg-surface object-contain p-2"
              />
            ) : (
              <Layers3 className="size-6 text-cobalt" />
            )}
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-ok/20 bg-ok-soft px-3 py-1.5 text-xs font-medium text-ok">
            <span className="size-1.5 rounded-full bg-ok" />
            Open source
          </span>
        </div>

        {/* Project information */}
        <div className="mb-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-700">
            {project.category}
          </p>

          <h3 className="mb-3 text-2xl font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-cobalt-700 sm:text-3xl">
            {/* Stretched link: makes the whole card clickable */}
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {project.name}
            </Link>
          </h3>

          <p className="max-w-xl text-sm leading-7 text-body sm:text-base">
            {project.description}
          </p>
        </div>

        {/* Focus areas */}
        <div className="mb-8 rounded-2xl border border-line bg-canvas p-5">
          <div className="mb-4 flex items-center gap-2">
            <Code2 className="size-4 text-cobalt" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
              Project focus
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.focusAreas.slice(0, 4).map((area) => (
              <span
                key={area}
                className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs leading-5 text-body"
              >
                {area}
              </span>
            ))}

            {project.focusAreas.length > 4 && (
              <span className="rounded-full border border-dashed border-line-strong px-3 py-1.5 text-xs leading-5 text-muted">
                +{project.focusAreas.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Bottom actions */}
        <div className="mt-auto flex min-h-14 flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-cobalt-700">
            Explore project
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>

          {project.repository ? (
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="relative z-10 inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-cobalt-200 hover:bg-cobalt-50 hover:text-cobalt-700"
            >
              <GitBranch className="size-4" />
              GitHub
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : (
            <span className="inline-flex h-10 items-center gap-2 rounded-full border border-warn/20 bg-warn-soft px-4 text-xs font-medium text-warn">
              <span className="size-1.5 rounded-full bg-warn" />
              In development
            </span>
          )}
        </div>
      </div>
    </article>
  );
}