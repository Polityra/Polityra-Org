import { links } from "@/lib/links";
import type { Texts } from "@/lib/i18n/texts";

export type Project = {
  slug: string;
  name: string;
  seoTitle?: string;
  category: string;
  description: string;
  fullDescription: string;
  audience: string;
  focusAreas: string[];
  repository?: string;
  website?: string;
  logo?: string;
  note: string;
};

/**
 * Project metadata that is identical in every language (URLs and logo
 * paths). The translatable content lives in the texts dictionaries under
 * project.items[slug].
 */
const projectMeta: Record<
  string,
  Pick<Project, "name" | "repository" | "website" | "logo">
> = {
  "polityra-atlas": {
    name: "Polityra Atlas",
    repository: links.atlas,
    website: "https://atlas.polityra.org",
    logo: "/images/projects/atlas-logo.png",
  },
  "polityra-studio": {
    name: "Polityra Studio",
    repository: links.studio,
    website: "https://studio.polityra.org",
    logo: "/images/projects/studio-logo.png",
  },
};

export const projectSlugs: string[] = Object.keys(projectMeta);

type ProjectTexts = Omit<Project, "slug" | "name" | "repository" | "website" | "logo">;

/** The project with the given slug in the language of `t`, if it exists. */
export function getProject(slug: string, t: Texts): Project | undefined {
  const items = t.project.items as Record<string, ProjectTexts | undefined>;
  const texts = items[slug];
  if (!texts) return undefined;
  return { slug, ...texts, ...projectMeta[slug] };
}

/** All projects in the language of `t`. */
export function getProjects(t: Texts): Project[] {
  return projectSlugs.flatMap((slug) => {
    const project = getProject(slug, t);
    return project ? [project] : [];
  });
}
