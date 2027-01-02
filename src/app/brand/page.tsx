import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { Container, SectionHeading } from "@/components/marketing/primitives";
import { Cta, PageHero } from "@/components/content/blocks";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { format } from "@/lib/i18n/texts";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Brand",
    description: "Polityra logos, colors, and naming.",
    path: "/brand",
  });
}

// Asset paths and color values are the same in every language.
const logos = [
  { src: "/images/symbol.png" },
  { src: "/images/projects/atlas-logo.png" },
  { src: "/images/projects/studio-logo.png" },
];

const colors = [
  { name: "Cobalt", value: "#4F5EFF" },
  { name: "Lime", value: "#D7F36A" },
  { name: "Ink", value: "#151827" },
  { name: "Canvas", value: "#F7F8F5" },
];

export default async function BrandPage() {
  const t = await getTexts();
  const locale = await getLocale();
  const hero = t.pages.brand.hero;
  const logoTexts = t.pages.brand.logos;
  const colorTexts = t.pages.brand.colors;
  const finalCta = t.pages.brand.finalCta;

  return (
    <>
      <PageHero title={hero.title} accent={hero.accent} description={hero.description} />
      <section className="border-y border-line bg-surface py-20">
        <Container>
          <SectionHeading eyebrow={logoTexts.eyebrow} title={logoTexts.title} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {logos.map((l, i) => {
              const name = logoTexts.names[i];
              return (
                <figure key={l.src} className="rounded-3xl border border-line bg-canvas p-7">
                  <div className="flex h-32 items-center justify-center">
                    <Image src={l.src} alt={`${name} logo`} width={200} height={100} className="max-h-24 w-auto object-contain" />
                  </div>
                  <figcaption className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-ink">
                    {name}
                    <a href={l.src} download aria-label={format(logoTexts.downloadAria, { name })} className="text-cobalt-700"><Download className="size-4" /></a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <SectionHeading className="mt-20" eyebrow={colorTexts.eyebrow} title={colorTexts.title} />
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
      <Cta title={finalCta.title} text={finalCta.text} href={localizedHref("/license", locale)} label={finalCta.label} />
    </>
  );
}
