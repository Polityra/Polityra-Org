import { BookOpen, GitPullRequest, Globe2, Layers3 } from "lucide-react";
import { CardSection, Cta, PageHero } from "@/components/content/blocks";
import { docs } from "@/lib/docs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Documentation",
  description: "Setup guides and architecture notes for Polityra Atlas and Polityra Studio.",
  path: "/docs",
});

export default function DocsPage() {
  return (
    <>
      <PageHero title="Documentation." accent="Start building." description="Short guides to get each project running, with links to the full documentation in its repository." />
      <CardSection
        eyebrow="Project guides"
        title="Choose a project."
        cards={[
          ...docs.map((d, i) => ({ icon: i ? Layers3 : Globe2, title: d.name, text: d.summary, href: `/docs/${d.slug}`, link: "Read the guide" })),
          { icon: GitPullRequest, title: "Contributing", text: "How to propose, make, and submit a change.", href: "/contribute", link: "Contribution guide" },
          { icon: BookOpen, title: "Common questions", text: "What Polityra is, what is free, and where to get help.", href: "/faq", link: "Read the FAQ" },
        ]}
      />
      <Cta title="Found a gap in the docs?" text="Documentation fixes are contributions too." href="/contribute" label="Help improve them" />
    </>
  );
}
