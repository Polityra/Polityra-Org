import { Cloud, Cpu, GraduationCap, Server } from "lucide-react";
import { Article, CardSection, Cta, PageHero } from "@/components/content/blocks";
import { file, links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Donate and sponsor",
  description: "Polityra Atlas does not accept money. See how to support it with compute, credits, hosting, or expertise.",
  path: "/donate",
});

export default function DonatePage() {
  return (
    <>
      <PageHero title="Support the work." accent="Not with money, yet." description="We do not currently collect monetary donations. Polityra Atlas is unfunded and welcomes in-kind support." action={{ label: "Offer support", href: links.atlasEmail }} />
      <Article
        sections={[
          { id: "money", title: "No financial donations", text: ["Polityra Atlas has no legal entity, so it does not accept monetary donations. Please do not send funds to anyone claiming to collect money for it. This page will change if that does."] },
          { id: "independence", title: "Support does not buy influence", text: ["Sponsors have no say over analysis outputs, source selection, evaluation results, or conclusions, and get no early or exclusive access."] },
          { id: "offer", title: "How to offer support", text: ["Tell us what you can provide, any limits or terms, and how you would like to be credited."], links: [{ label: "Full sponsor information", href: file(links.atlas, "SPONSORS.md") }] },
        ]}
      />
      <CardSection eyebrow="What Atlas needs" title="In-kind support." cards={[
        { icon: Cloud, title: "Model access", text: "Inference credits or API access for open-weight models." },
        { icon: Cpu, title: "GPU compute", text: "For evaluation, backtesting, and benchmarking." },
        { icon: Server, title: "Hosting", text: "A small environment for demo, staging, and CI." },
        { icon: GraduationCap, title: "Expertise", text: "Advice on inference, deployment, and evaluation." },
      ]} />
      <Cta title="Contributing time counts." text="You do not need a budget to make a difference." href="/community" label="Ways to contribute" />
    </>
  );
}
