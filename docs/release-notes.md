# Polityra Website — Release Notes

> **Purpose of this file:** Release history and version notes for the
> official Polityra organization website. Newest releases first. Update
> this file whenever a version is released.

## Version 0.2.0 — Multilingual release

**Released:** 2027-01-02

Version 0.2.0 is the multilingual release. Every page of the website is
now available in English and Finnish at locale-specific URLs, all page
content is maintained in translation dictionaries, and the project
received a security hardening pass.

### What's new

#### Multilingual website (English / Finnish)

-   **Locale-prefixed URLs.** Every page lives right after the domain:
    `polityra.org/en/about` and `polityra.org/fi/about`. The language is
    the first path segment, not a translated route slug.
-   **Automatic language routing.** Unprefixed URLs (for example
    `/about`) redirect to the locale-prefixed version. The language is
    decided by the `lang` cookie, then the browser's `Accept-Language`
    header, then the default language (English).
-   **Language switcher in the navbar.** The switcher stays on the same
    page and only swaps the locale prefix, preserving the rest of the
    path.
-   **Translated content for every page.** All page bodies — home,
    about, principles, projects, project details, docs, docs details,
    community, contribute, support, donate, FAQ, roadmap, governance,
    contact, brand, accessibility, code of conduct, security, license,
    terms, privacy, cookies — render fully in the selected language,
    including the 404 not-found page and the error boundary.
-   **Translation dictionaries.** Texts live in `src/texts/en.json` and
    `src/texts/fi.json`. Both files must keep an identical key shape;
    the TypeScript `Texts` type is derived from the English file, so a
    missing or extra Finnish key fails the type check and the build.

#### SEO for multiple languages

-   **Localized metadata.** Titles, descriptions, Open Graph and
    X/Twitter metadata come from the dictionary of the language being
    served (`pageMetadata` in `src/lib/seo.ts`).
-   **Canonical and hreflang URLs.** Each page declares its canonical
    locale-prefixed URL plus `hreflang` alternates for `en`, `fi`, and
    `x-default` (English).
-   **Multilingual sitemap.** `sitemap.xml` lists every page once per
    language with hreflang alternates, including project and doc detail
    pages.

#### Security hardening

-   **Dependency audit fixed.** Resolved three known advisories via
    `npm audit fix` (one high in `js-yaml`, two moderate in
    `minimatch` / glob dependencies). `npm audit` now reports zero
    vulnerabilities.
-   **Security response headers.** All routes now send
    `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
    `Referrer-Policy: strict-origin-when-cross-origin`,
    `X-DNS-Prefetch-Control`, a `Permissions-Policy` restricting
    camera/microphone/geolocation, and
    `Strict-Transport-Security` (two years, subdomains, preload)
    configured in `next.config.ts`.
-   **Safe structured data.** All JSON-LD blocks escape `<` as
    `\u003c` before injection, preventing markup breakout.

### Changed

-   Project catalog (`src/lib/projects.ts`) and docs catalog
    (`src/lib/docs.ts`) now expose slug lists plus
    `getProjects` / `getProject` / `getDocs` / `getDoc` functions that
    take the active texts dictionary; URLs and logos stay non-
    translatable in code.
-   Internal links across all pages go through `localizedHref` so they
    always stay in the visitor's language.
-   Error boundary and not-found page consume the translation
    dictionaries instead of hardcoded strings.

### Fixed

-   Finnish translation quality pass: corrected all known mistranslations
    in `src/texts/fi.json`.
-   Removed unused code paths and lint warnings introduced during the
    multilingual migration.

## Version 0.1.0 — Initial website

**Released:** 2026-12

-   Initial public website for the Polityra organization.
-   Pages: home, about, principles, projects, project details, docs,
    community, contribute, contact, and the legal set (terms, privacy,
    cookies, security, license, code of conduct).
-   SEO metadata, sitemap, robots.txt, organization structured data.
-   Responsive navigation with mobile menu and reusable marketing
    components.
