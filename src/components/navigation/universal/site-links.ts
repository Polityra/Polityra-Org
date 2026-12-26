export interface SiteLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export const productLinks: SiteLink[] = [
  { label: "About", href: "/about", description: "About Polityra" },
  { label: "Projects", href: "/projects", description: "Our projects" },
  { label: "Roadmap", href: "/roadmap", description: "Where the projects are heading" },
];

export const solutionLinks: SiteLink[] = [
  { label: "Community", href: "/community", description: "Ways to take part" },
  { label: "Contribute", href: "/contribute", description: "From idea to pull request" },
  { label: "Principles", href: "/principles", description: "Our principles" },
  { label: "Governance", href: "/governance", description: "How decisions are made" },
];

export const resourceLinks: SiteLink[] = [
  { label: "Documentation", href: "/docs", description: "Setup and architecture" },
  { label: "Support", href: "/support", description: "Get help" },
  { label: "Donate", href: "/donate", description: "Support the work" },
  { label: "Contact", href: "/contact", description: "Reach the team" },
];

const plain = ({ label, href }: SiteLink) => ({ label, href });

export const footerColumns: { title: string; links: SiteLink[] }[] = [
  {
    title: "Organization",
    links: [...productLinks.map(plain), { label: "Brand", href: "/brand" }],
  },
  {
    title: "Community",
    links: [...solutionLinks.map(plain), { label: "Code of conduct", href: "/code-of-conduct" }],
  },
  {
    title: "Resources",
    links: [...resourceLinks.map(plain), { label: "FAQ", href: "/faq" }],
  },
  {
    title: "Trust",
    links: [
      { label: "Security", href: "/security" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Licensing", href: "/license" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
];
