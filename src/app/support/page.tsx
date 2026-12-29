import { Bug, HandHeart, Mail, MessageCircle, MessagesSquare, ShieldCheck } from "lucide-react";
import { CardSection, Cta, PageHero } from "@/components/content/blocks";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Support",
  description: "Get help with Polityra projects: questions, bugs, security reports, and contacts.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <>
      <PageHero title="Need help?" accent="Start here." description="Support is provided by volunteers, so there is no guaranteed response time." />
      <CardSection
        eyebrow="Get help"
        title="Pick the right place."
        cards={[
          { icon: MessageCircle, title: "Community chat", text: "Quick questions and day-to-day conversation.", href: links.chat, link: "Join the chat" },
          { icon: MessagesSquare, title: "Atlas questions", text: "Ideas, questions, and proposals about Atlas.", href: `${links.atlas}/discussions`, link: "Open Discussions" },
          { icon: Bug, title: "Atlas bugs", text: "Report a problem or request a feature.", href: `${links.atlas}/issues`, link: "Open an issue" },
          { icon: Bug, title: "Studio bugs", text: "Report a problem or request a feature.", href: `${links.studio}/issues`, link: "Open an issue" },
          { icon: ShieldCheck, title: "Security", text: "Report vulnerabilities privately, never in a public issue.", href: "/security", link: "How to report" },
          { icon: Mail, title: "Sponsors and press", text: "For Polityra Atlas sponsorship, partnerships, and press.", href: links.atlasEmail, link: "polityraatlas@gmail.com" },
        ]}
      />
      <CardSection surface={false} eyebrow="Support us" title="Want to help the projects?" cards={[
        { icon: HandHeart, title: "Donations and in-kind support", text: "See what the projects need and what they cannot accept.", href: "/donate", link: "How to support" },
        { icon: MessagesSquare, title: "Common questions", text: "Answers about the organization and its projects.", href: "/faq", link: "Read the FAQ" },
      ]} />
      <Cta title="Give time instead." text="Code, research, testing, design, and writing all help." href="/contribute" label="Contribution guide" />
    </>
  );
}
