import Image from "next/image";
import { Download } from "lucide-react";
import { Container, SectionHeading } from "@/components/marketing/primitives";
import { Cta, PageHero } from "@/components/content/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Brand",
  description: "Polityra logos, colors, and naming.",
  path: "/brand",
});

const logos = [
  { name: "Polityra symbol", src: "/images/symbol.png" },
  { name: "Polityra Atlas", src: "/images/projects/atlas-logo.png" },
  { name: "Polityra Studio", src: "/images/projects/studio-logo.png" },
];

const colors = [
  { name: "Cobalt", value: "#4F5EFF" },
  { name: "Lime", value: "#D7F36A" },
  { name: "Ink", value: "#151827" },
  { name: "Canvas", value: "#F7F8F5" },
];

export default function BrandPage() {
  return (
    <>
      <PageHero title="Brand." accent="Use it with care." description="Logos and colors for writing about Polityra. Please keep proportions and do not imply endorsement." />
      <section className="border-y border-line bg-surface py-20">
        <Container>
          <SectionHeading eyebrow="Logos" title="Download the marks." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {logos.map((l) => (
              <figure key={l.name} className="rounded-3xl border border-line bg-canvas p-7">
                <div className="flex h-32 items-center justify-center">
                  <Image src={l.src} alt={`${l.name} logo`} width={200} height={100} className="max-h-24 w-auto object-contain" />
                </div>
                <figcaption className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-ink">
                  {l.name}
                  <a href={l.src} download aria-label={`Download ${l.name} logo`} className="text-cobalt-700"><Download className="size-4" /></a>
                </figcaption>
              </figure>
            ))}
          </div>
          <SectionHeading className="mt-20" eyebrow="Colors" title="The palette." />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {colors.map((c) => (
              <div key={c.name} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="h-24" style={{ background: c.value }} />
                <p className="p-4 text-sm font-semibold text-ink">{c.name}<span className="block font-mono text-xs font-normal text-muted">{c.value}</span></p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <Cta title="Names and trademarks." text="The software license does not grant general rights to the Polityra name or logos." href="/license" label="Licensing" />
    </>
  );
}
