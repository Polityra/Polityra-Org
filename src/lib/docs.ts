import type { DocSection } from "@/components/content/blocks";
import type { Texts } from "@/lib/i18n/texts";

export type Doc = {
  slug: string;
  name: string;
  summary: string;
  sections: DocSection[];
};

export const docSlugs: string[] = ["polityra-atlas", "polityra-studio"];

type DocTexts = Omit<Doc, "slug" | "sections"> & {
  sections: readonly unknown[];
};

/** The documentation guide with the given slug in the language of `t`. */
export function getDoc(slug: string, t: Texts): Doc | undefined {
  const items = t.doc.items as Record<string, DocTexts | undefined>;
  const texts = items[slug];
  if (!texts) return undefined;
  return {
    slug,
    name: texts.name,
    summary: texts.summary,
    sections: texts.sections as unknown as DocSection[],
  };
}

/** All documentation guides in the language of `t`. */
export function getDocs(t: Texts): Doc[] {
  return docSlugs.flatMap((slug) => {
    const doc = getDoc(slug, t);
    return doc ? [doc] : [];
  });
}
