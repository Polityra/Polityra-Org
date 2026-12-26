import { Article, PageHero } from "@/components/content/blocks";
import type { DocSection } from "@/components/content/blocks";
import { file, links } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Licensing",
  description: "Licenses for Polityra code, content, and brand.",
  path: "/license",
});

const sections: DocSection[] = [
  { id: "code", title: "Software", text: ["The website, Atlas, and Studio code is released under the Apache License 2.0. You may use, modify, and distribute it if you follow the license, including keeping required notices."], links: [{ label: "Read the license", href: file(links.website, "LICENSE") }] },
  { id: "other", title: "Documentation, data, and models", text: ["Some Atlas documentation is intended to be CC BY 4.0 where marked. Datasets, model weights, and third-party materials keep their own terms."], links: [{ label: "Atlas licensing guide", href: file(links.atlas, "LICENSES.md") }] },
  { id: "brand", title: "Names and logos", text: ["The software license does not grant rights to use the Polityra name, logos, or trademarks beyond what the license describes."], links: [{ label: "Brand page", href: "/brand" }] },
];

export default function LicensePage() {
  return (
    <>
      <PageHero title="Licensing." accent="Know what you can reuse." description="A plain summary. The license files in each repository are what count." />
      <Article sections={sections} />
    </>
  );
}
