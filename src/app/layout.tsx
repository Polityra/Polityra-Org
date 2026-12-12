import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/universal/navbar";
import { Footer } from "@/components/navigation/universal/footer";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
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
        inLanguage: "en",
      },
    ],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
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
