import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { file, links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Code of conduct",
  description: "Expectations for taking part in Polityra project spaces.",
  path: "/code-of-conduct",
});

const sections: DocSection[] = [
  { id: "expected", title: "Expected behavior", list: ["Be respectful and considerate", "Discuss ideas and evidence without attacking people", "Make room for different viewpoints", "Give credit and correct mistakes", "Respect privacy"] },
  { id: "unacceptable", title: "Unacceptable behavior", list: ["Harassment, discrimination, or threats", "Sustained personal attacks", "Doxxing or publishing private messages without permission", "Deliberately disrupting project spaces", "Submitting fabricated sources or results"] },
  { id: "report", title: "Reporting", text: ["Report concerns privately to the maintainers of the project. Do not put sensitive details in a public issue."] },
  { id: "full", title: "Full policies", links: [{ label: "Atlas", href: file(links.atlas, "CODE_OF_CONDUCT.md") }, { label: "Studio", href: file(links.studio, "CODE_OF_CONDUCT.md") }] },
];

export default function ConductPage() {
  return (
    <>
      <PageHero title="Be kind." accent="Be constructive." description="A summary of the expectations shared across Polityra projects. Each repository's own code of conduct is the full text." />
      <Article sections={sections} />
    </>
  );
}
