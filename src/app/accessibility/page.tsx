import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Accessibility",
  description: "Our approach to an accessible Polityra website.",
  path: "/accessibility",
});

const sections: DocSection[] = [
  { id: "built", title: "What is built in", list: ["Visible keyboard focus styles", "Reduced motion when your system asks for it", "Layouts that adapt from phones to desktops", "Headings and landmarks for navigation"] },
  { id: "status", title: "Current status", text: ["The site has not had a formal accessibility audit, so we do not claim conformance with a particular standard."] },
  { id: "report", title: "Report a barrier", text: ["Tell us which page, what happened, and what browser or assistive technology you used."], links: [{ label: "Open an issue", href: `${links.website}/issues` }] },
];

export default function AccessibilityPage() {
  return (
    <>
      <PageHero title="Accessibility." accent="For everyone." description="We want this website to work for as many people as possible." />
      <Article sections={sections} />
    </>
  );
}
