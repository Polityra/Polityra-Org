import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { file, links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roadmap",
  description: "Where Polityra projects are heading.",
  path: "/roadmap",
});

const sections: DocSection[] = [
  { id: "atlas-now", title: "Atlas: foundation and first prototype", text: ["Baseline project policies are in place, and a first analysis pipeline on Finland's fiscal balance has been implemented. External review and independent reproduction are still pending (status recorded 4 November 2026)."] },
  { id: "atlas-next", title: "Atlas: what comes next", text: ["Planned work includes a provider adapter for OpenAI-compatible APIs, and broader scope only once research and evaluation show the current capability is reliable."], links: [{ label: "Atlas roadmap", href: file(links.atlas, "ROADMAP.md") }] },
  { id: "studio", title: "Studio", text: ["Under active development, with no versioned release yet. Areas such as production hosting, custom domains, and data integrations may be incomplete."], links: [{ label: "Studio changelog", href: file(links.studio, "CHANGELOG.md") }] },
  { id: "shape", title: "Help shape it", text: ["Suggest ideas in a project's issues or in the community chat."], links: [{ label: "Community chat", href: links.chat }] },
];

export default function RoadmapPage() {
  return (
    <>
      <PageHero title="Roadmap." accent="Direction, not promises." description="These are intentions of early-stage projects, without delivery dates." />
      <Article sections={sections} />
    </>
  );
}
