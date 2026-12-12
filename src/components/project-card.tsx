
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Layers3,
} from "lucide-react";

import type { Project } from "@/lib/projects";
import { FolderOpenDot, GitCompareArrows } from "lucide-react";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-[0_20px_60px_-25px_rgba(37,99,235,0.22)]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cobalt/[0.045] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-1 flex-col p-7 sm:p-8">
        {/* Top row */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div className="flex size-14 items-center justify-center overflow-hidden rounded-2xl border border-line bg-canvas shadow-sm">
            {project.logo ? (
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                width={56}
                height={56}
                className="size-full object-contain p-2"
              />
            ) : (
              <Layers3 className="size-6 text-cobalt" />
            )}
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-muted">
            <span className="size-1.5 rounded-full bg-lime" />
            Open source
          </span>
        </div>

        {/* Project information */}
        <div className="mb-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-cobalt">
            {project.category}
          </p>

          <h3 className="mb-3 text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-cobalt sm:text-3xl">
            {project.name}
          </h3>

          <p className="max-w-xl text-sm leading-7 text-muted sm:text-base">
            {project.description}
          </p>
        </div>

        {/* Focus areas */}
        <div className="mb-8 rounded-2xl border border-line/80 bg-canvas/70 p-5">
          <div className="mb-4 flex items-center gap-2">
            <Code2 className="size-4 text-cobalt" />
            <span className="text-xs font-semibold uppercase tracking-wider text-ink">
              Project focus
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.focusAreas.slice(0, 4).map((area) => (
              <span
                key={area}
                className="rounded-lg border border-line bg-surface px-3 py-2 text-xs leading-5 text-muted"
              >
                {area}
              </span>
            ))}

            {project.focusAreas.length > 4 && (
              <span className="rounded-lg border border-dashed border-line px-3 py-2 text-xs text-muted">
                +{project.focusAreas.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Bottom actions */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-cobalt"
          >
            Explore project
          </Link>

          {project.repository ? (
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-muted transition-all hover:border-cobalt/40 hover:bg-cobalt/5 hover:text-cobalt"
            >
              GitHub
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : (
            <span className="text-xs text-muted">In development</span>
          )}
        </div>
      </div>
    </article>
  );
}
