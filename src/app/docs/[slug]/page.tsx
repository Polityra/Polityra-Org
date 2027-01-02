import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article, PageHero } from "@/components/content/blocks";
import { docSlugs, getDoc } from "@/lib/docs";
import { getLocale, getTexts } from "@/lib/i18n/server";
import { localizedHref } from "@/lib/i18n/routes";
import { format } from "@/lib/i18n/texts";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return docSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = await getTexts();
  const doc = getDoc(slug, t);
  if (!doc) return { title: "Guide not found", robots: { index: false } };
  return await pageMetadata({
    title: format(t.doc.metaTitle, { name: doc.name }),
    description: doc.summary,
    path: `/docs/${slug}`,
  });
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const t = await getTexts();
  const locale = await getLocale();
  const doc = getDoc(slug, t);
  if (!doc) notFound();

  return (
    <>
      <PageHero title={doc.name} accent={t.pages.docDetail.accent} description={doc.summary} action={{ label: t.pages.docDetail.allDocs, href: localizedHref("/docs", locale) }} />
      <Article sections={doc.sections} onThisPage={t.shared.onThisPage} />
    </>
  );
}
