import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { file, links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contribution guide",
  description: "How to contribute a change to a Polityra project.",
  path: "/contribute",
});

const sections: DocSection[] = [
  { id: "pick", title: "Pick a project", text: ["Read the project's README and code of conduct, then search its existing issues so you do not duplicate work."], links: [{ label: "Our projects", href: "/projects" }] },
  { id: "discuss", title: "Discuss larger changes first", text: ["Open an issue or discussion describing the problem, your approach, and the risks. Wait for a maintainer to agree before investing significant time."] },
  { id: "change", title: "Make a focused change", list: ["Work on a branch, with one logical change per pull request", "Add or update tests and documentation", "Never include secrets, personal data, or unlicensed material"] },
  { id: "submit", title: "Open a pull request", text: ["Explain what changed and why, list the checks you actually ran, and include screenshots for interface changes."] },
  { id: "guides", title: "Project guides", links: [{ label: "Atlas", href: file(links.atlas, "CONTRIBUTING.md") }, { label: "Studio", href: file(links.studio, "CONTRIBUTING.md") }, { label: "Not a coder? See other ways", href: "/community" }] },
];

export default function ContributePage() {
  return (
    <>
      <PageHero title="Contribute." accent="Step by step." description="From first idea to merged pull request." />
      <Article sections={sections} />
    </>
  );
}
