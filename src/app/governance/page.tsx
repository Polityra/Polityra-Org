import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { file, links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Governance",
  description: "How decisions are made in Polityra projects.",
  path: "/governance",
});

const sections: DocSection[] = [
  { id: "structure", title: "Organization and projects", text: ["Polityra is the home of independent projects. Each project has its own goals, maintainers, and governance document."] },
  { id: "decisions", title: "How decisions are made", text: ["Substantial changes are discussed in issues, discussions, or pull requests. Projects prefer consensus. When that is not practical, maintainers decide and explain why."] },
  { id: "roles", title: "Roles", list: ["Maintainers review changes, manage releases, and enforce policies", "Contributors submit work and join discussions", "Reviewers give technical or research feedback"] },
  { id: "independence", title: "Independence", text: ["Support for a project does not buy influence over its outputs, sources, or conclusions."] },
  { id: "documents", title: "Project documents", links: [{ label: "Atlas governance", href: file(links.atlas, "GOVERNANCE.md") }, { label: "Studio governance", href: file(links.studio, "GOVERNANCE.md") }] },
];

export default function GovernancePage() {
  return (
    <>
      <PageHero title="Governance." accent="Decisions in the open." description="Who is responsible for what, and how changes get agreed." />
      <Article sections={sections} />
    </>
  );
}
