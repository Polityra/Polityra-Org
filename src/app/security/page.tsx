import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { file, links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Security",
  description: "How to report a vulnerability in Polityra projects.",
  path: "/security",
});

const sections: DocSection[] = [
  { id: "report", title: "How to report", text: ["Use GitHub's private vulnerability reporting on the affected repository, if it is enabled. If it is not, contact a maintainer privately and ask for a secure reporting route. Never open a public issue for an exploitable problem."], links: [{ label: "Atlas security policy", href: file(links.atlas, "SECURITY.md") }, { label: "Studio security policy", href: file(links.studio, "SECURITY.md") }] },
  { id: "include", title: "What to include", list: ["The affected component and version or commit", "What could happen if it were exploited", "Safe steps to reproduce it", "A suggested fix, if you have one"] },
  { id: "rules", title: "Test responsibly", list: ["Only test systems you own or have permission to test", "Do not access, change, or delete other people's data", "Do not disrupt services", "Give maintainers reasonable time before public disclosure"] },
  { id: "expect", title: "What to expect", text: ["Maintainers acknowledge and assess reports as volunteer time allows. There is no guaranteed response or fix timeline, and no paid bug bounty is offered."] },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero title="Security." accent="Report it privately." description="If you find a vulnerability, please tell maintainers before telling the public." />
      <Article sections={sections} />
    </>
  );
}
