import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/universal/navbar";
import { Footer } from "@/components/navigation/universal/footer";
import { LocaleProvider } from "@/lib/i18n/provider";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/texts";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Polityra — Open-Source Projects for Research & Technology",
    template: "%s | Polityra",
  },
  description:
    "Polityra is an independent open-source organization building projects for geopolitical research, strategic analysis, AI-assisted websites, and accessible technology.",
};

/**
 * The locale is request-bound (URL prefix, cookie + Accept-Language), so
 * every route in this app renders per-request. Allow these routes to
 * render dynamically instead of insisting on instant/static prerenders.
 */
export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const texts = getDictionary(locale);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Polityra",
        url: siteUrl,
        logo: `${siteUrl}/images/Polityra-logo.png`,
        description:
          "An independent open-source organization building projects for research, technology, and accessible knowledge.",
        sameAs: ["https://github.com/Polityra"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Polityra",
        url: siteUrl,
        description: metadata.description,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: locale,
      },
    ],
  };

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <LocaleProvider locale={locale} texts={texts}>
        {/* Persistent shell: the navbar and footer live in the root layout so
            they stay mounted and never flash while pages stream in. The
            navbar's async auth check is wrapped in its own <Suspense>
            boundary inside Navbar, so it doesn't block this shell. */}
        <div className="flex min-h-screen flex-col bg-canvas text-ink">
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        </LocaleProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
