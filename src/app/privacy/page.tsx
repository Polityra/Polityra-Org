import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { draftNotice, LEGAL_APPROVED } from "@/lib/legal";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Privacy policy",
    description: "How the Polityra website handles information.",
    path: "/privacy",
  }),
  robots: { index: LEGAL_APPROVED, follow: true },
};

const sections: DocSection[] = [
  { id: "scope", title: "Scope", text: ["This notice covers polityra.org. Project services, such as hosted versions of Atlas or Studio, handle data separately."] },
  { id: "site", title: "What the website collects", text: ["The website has no contact form, newsletter sign-up, or analytics scripts. To show sign-in status, the server may pass cookies your browser sends to a Polityra backend service."], links: [{ label: "Cookie notice", href: "/cookies" }] },
  { id: "logs", title: "Server logs", text: ["Hosting and network providers may process technical data such as IP address, browser type, and request time to deliver and protect the site."] },
  { id: "contact", title: "When you contact us", text: ["If you write by email, post on GitHub, or join the community chat, we see what you send. GitHub issues and discussions are public. Do not post sensitive information there."] },
  { id: "rights", title: "Your choices and rights", text: ["Depending on where you live, you may have rights to access, correct, or delete personal data about you, and to complain to a data protection authority."], links: [{ label: "Email the Atlas team", href: links.atlasEmail }] },
  { id: "changes", title: "Changes", text: ["This notice will be updated when the website starts handling information differently."] },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy," accent="in plain words." description="What this website does and does not do with information about you." />
      <Article sections={sections} notice={draftNotice} />
    </>
  );
}
