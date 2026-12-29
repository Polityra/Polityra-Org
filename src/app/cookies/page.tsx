import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { draftNotice, LEGAL_APPROVED } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Cookie notice",
    description: "How the Polityra website uses cookies.",
    path: "/cookies",
  }),
  robots: { index: LEGAL_APPROVED, follow: true },
};

const sections: DocSection[] = [
  { id: "use", title: "Cookies on this site", text: ["The website's own code does not set advertising or analytics cookies. If your browser already holds a sign-in cookie for this site, the server uses it to check whether you are signed in."] },
  { id: "third", title: "Other services", text: ["Sites you reach through our links, including GitHub and Discord, set cookies under their own policies."] },
  { id: "control", title: "Your control", text: ["You can block or delete cookies in your browser settings. You can still read this website without them."] },
];

export default function CookiesPage() {
  return (
    <>
      <PageHero title="Cookie" accent="notice." description="A short explanation of cookies on polityra.org." />
      <Article sections={sections} notice={draftNotice} />
    </>
  );
}
