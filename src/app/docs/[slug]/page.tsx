import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article, PageHero } from "@/components/content/blocks";
import { docs } from "@/lib/docs";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return docs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) return { title: "Guide not found", robots: { index: false } };
  return pageMetadata({ title: `${doc.name} documentation`, description: doc.summary, path: `/docs/${slug}` });
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) notFound();

  return (
    <>
      <PageHero title={doc.name} accent="Getting started." description={doc.summary} action={{ label: "All documentation", href: "/docs" }} />
      <Article sections={doc.sections} />
    </>
  );
}
