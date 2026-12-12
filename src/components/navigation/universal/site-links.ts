const GH = "https://github.com/Polityra/";

export interface SiteLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export const productLinks: SiteLink[] = [
  { label: "About", href: "/about", description: "About Polityra" },
  { label: "Projects", href: "/projects", description: "Our projects" },
];

export const solutionLinks: SiteLink[] = [
  { label: "Community", href: "/community", description: "Our Community and info" },
  { label: "Principles", href: "/principles", description: "Our Principles" },
];

export const resourceLinks: SiteLink[] = [
  { label: "Documentation", href: GH, description: "Setup and architecture", external: true },
  { label: "Contact", href: "/contact", description: "Reach the team" },
];



export const footerColumns: { title: string; links: SiteLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "About", href: "/about" },
      { label: "Projects", href: "/Projects" },
    ],
  },
  {
    title: "Solutions",
    links: solutionLinks.map(({ label, href }) => ({ label, href })),
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: GH, external: true },
      { label: "Support", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
