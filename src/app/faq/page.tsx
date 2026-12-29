import { Container } from "@/components/marketing/primitives";
import { Cta, PageHero, SmartLink } from "@/components/content/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ",
  description: "Common questions about Polityra and its open-source projects.",
  path: "/faq",
});

const faqs = [
  { q: "What is Polityra?", a: "An independent, open-source-first organization that brings together projects with their own goals.", href: "/about", link: "About Polityra" },
  { q: "What are the projects?", a: "Polityra Atlas, for source-grounded research and analysis, and Polityra Studio, for AI-assisted website creation.", href: "/projects", link: "See the projects" },
  { q: "Is the code free to use?", a: "The source is available under the Apache License 2.0. Third-party services you connect, such as AI providers or hosting, may cost money.", href: "/license", link: "Licensing" },
  { q: "Are the projects ready for production?", a: "Both are still developing. Atlas is early-stage and Studio is under active development, so check each project's status before relying on it.", href: "/roadmap", link: "Roadmap" },
  { q: "Is Atlas a government service?", a: "No. It is an independent project, not an official government system or public authority.", href: "/docs/polityra-atlas", link: "Atlas guide" },
  { q: "Can I contribute without coding?", a: "Yes. Research, design, documentation, testing, translation, and community help are all useful.", href: "/community", link: "Ways to contribute" },
  { q: "Can I donate money?", a: "Not at present. Atlas accepts in-kind support only.", href: "/donate", link: "How to support" },
];

export default function FaqPage() {
  return (
    <>
      <PageHero title="Questions," accent="answered." description="The short version of what people usually ask." />
      <section className="border-t border-line bg-surface py-16 sm:py-24">
        <Container className="max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-canvas p-6 open:border-cobalt-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold tracking-tight text-ink">
                {f.q}
                <span aria-hidden="true" className="text-cobalt transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-[15px] leading-7 text-body">{f.a}</p>
              <SmartLink href={f.href} className="mt-3 inline-block text-sm font-semibold text-cobalt-700 hover:text-ink">{f.link} →</SmartLink>
            </details>
          ))}
        </Container>
      </section>
      <Cta title="Still have a question?" text="Ask the community or open a discussion." href="/support" label="Get support" />
    </>
  );
}
