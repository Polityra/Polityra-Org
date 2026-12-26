import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { draftNotice, LEGAL_APPROVED } from "@/lib/legal";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Terms and conditions",
    description: "Terms for using the Polityra website.",
    path: "/terms",
  }),
  robots: { index: LEGAL_APPROVED, follow: true },
};

const sections: DocSection[] = [
  { id: "scope", title: "What these terms cover", text: ["These terms cover the polityra.org website. Each project's software is covered by its own license, and hosted project services may have their own terms."] },
  { id: "use", title: "Using the website", text: ["You may browse, link to, and share this website. Please do not:"], list: ["Disrupt the site or try to gain unauthorized access", "Impersonate Polityra, its projects, or its maintainers", "Use the site for anything unlawful"] },
  { id: "software", title: "Open-source software", text: ["Code in Polityra repositories is made available under the license in each repository, mainly Apache License 2.0. Where these terms and a software license differ, the license governs the software."], links: [{ label: "Licensing", href: "/license" }] },
  { id: "information", title: "No professional advice", text: ["Content about research, analysis, or technology is general information. It is not legal, financial, security, or policy advice. Verify important information independently."] },
  { id: "warranty", title: "No warranty", text: ["The website is provided as is. To the extent the law allows, Polityra gives no warranty that it is accurate, complete, or always available, and is not liable for loss arising from its use. Rights you have by law are not affected."] },
  { id: "external", title: "External links", text: ["The site links to services such as GitHub and Discord. Their own terms and privacy policies apply."] },
  { id: "changes", title: "Changes", text: ["These terms may be updated. Changes are visible in the public history of the website repository."], links: [{ label: "Website repository", href: links.website }] },
];

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms and" accent="conditions." description="The basic terms for using polityra.org." />
      <Article sections={sections} notice={draftNotice} />
    </>
  );
}
