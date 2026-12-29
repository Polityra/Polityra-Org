/**
 * The legal pages are drafts. After the maintainers have reviewed them, set this
 * to true: the draft notice disappears and search engines may index them.
 * Also add the three paths to src/app/sitemap.ts.
 */
export const LEGAL_APPROVED = false;

export const draftNotice = LEGAL_APPROVED
  ? undefined
  : "Draft for review. This text has not yet been approved by the Polityra maintainers and is not a final policy.";
