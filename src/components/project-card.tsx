import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";

import type { Project } from "@/lib/projects";
import type { Locale } from "@/lib/i18n/config";
import { localizedHref } from "@/lib/i18n/routes";
import { format, type Texts } from "@/lib/i18n/texts";

export function ProjectCard({
  project,
  labels,
  locale,
}: {
  project: Project;
  labels: Texts["project"]["labels"];
  locale: Locale;
}) {
  const extraAreas = project.focusAreas.length - 4;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line-strong bg-surface transition-colors hover:border-cobalt focus-within:border-cobalt focus-within:ring-2 focus-within:ring-cobalt/30">
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line">
            {project.logo ? (
              <Image
                src={project.logo}
                alt=""
                width={44}
                height={44}
                className="size-full object-contain p-1.5"
              />
            ) : (
              <Layers3 className="size-5 text-muted" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-semibold tracking-tight text-ink">
              {/* Stretched link: makes the whole card clickable */}
              <Link
                href={localizedHref(`/projects/${project.slug}`, locale)}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {project.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-sm text-muted">{project.category}</p>
          </div>

          <ArrowUpRight
            aria-hidden="true"
            className="size-5 shrink-0 self-start text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt-700"
          />
        </div>

        <p className="mt-5 text-sm leading-7 text-body">
          {project.description}
        </p>

        <ul
          aria-label={labels.focusAria}
          className="mt-6 border-t border-line text-sm text-ink"
        >
          {project.focusAreas.slice(0, 4).map((area) => (
            <li key={area} className="border-b border-line py-2.5">
              {area}
            </li>
          ))}
        </ul>

        {extraAreas > 0 && (
          <p className="mt-2.5 text-xs text-muted">
            {format(labels.more, { count: extraAreas })}
          </p>
        )}
      </div>

      <div className="flex min-h-14 items-center border-t border-line bg-canvas px-6 py-3 sm:px-7">
        {project.repository ? (
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={format(labels.repoAria, { name: project.name })}
            className="relative z-10 inline-flex items-center gap-1.5 font-mono text-xs text-ink underline-offset-4 hover:text-cobalt-700 hover:underline"
          >
            {labels.viewSource}
            <ArrowUpRight className="size-3.5" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 font-mono text-xs text-warn">
            <span className="size-1.5 rounded-full bg-warn" />
            {labels.inDevelopment}
          </span>
        )}
      </div>
    </article>
  );
}
