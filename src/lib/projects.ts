export type Project = {
  slug: string;
  name: string;
  seoTitle?: string;
  category: string;
  description: string;
  fullDescription: string;
  audience: string;
  focusAreas: string[];
  repository?: string;
  website?: string;
  logo?: string;
  note: string;
};

export const projects: Project[] = [
  {
    slug: "polityra-atlas",
    name: "Polityra Atlas",
    seoTitle: "Polityra Atlas: Open-Source Research & Strategic Intelligence",
    category: "Research & strategic intelligence",
    description:
      "An open-source platform for source-grounded analysis of geopolitical and global developments using public data, with scenario comparison, risk analysis, and human review built in.",
    fullDescription:
      "Polityra Atlas is an independent, community-built research and strategic-intelligence platform. It brings together public, lawfully usable data to study economics, geopolitics, security, energy, and resilience. Every material claim should trace back to a source, every model output requires human review, and methods and limitations stay inspectable. It runs on open-weight AI models and does not depend on a single vendor.",
    audience:
      "Researchers, analysts, developers, and public-interest technologists who want transparent, source-grounded analysis of geopolitical, economic, security, and infrastructure questions, and who want to help build it.",
    focusAreas: [
      "Source-grounded geopolitical and economic analysis",
      "Scenario comparison instead of single predictions",
      "Risk analysis for security, energy, and critical infrastructure",
      "News and data ingestion with source provenance",
      "Human review of every AI-generated output",
      "Model evaluation against historical data and bias checks",
    ],
    repository: "https://github.com/Polityra/Polityra-Atlas",
    website: "https://atlas.polityra.org",
    logo: "/images/projects/atlas-logo.png",
    note:
      "Atlas is an early-stage, independent project and not an official government system. Features, datasets, and methods may be incomplete or experimental, and prototype outputs should not be the sole basis for financial, policy, security, or operational decisions.",
  },
  {
    slug: "polityra-studio",
    name: "Polityra Studio",
    seoTitle: "Polityra Studio: Open-Source AI Website Builder",
    category: "AI-assisted website creation",
    description:
      "An open-source AI website builder that turns natural-language prompts into editable websites, which you refine with AI and export as source code you own.",
    fullDescription:
      "Polityra Studio turns natural-language prompts into real, editable websites. You describe what you need, the AI helps create a complete website project, and you keep refining it through live preview, follow-up prompts, and direct editing. The result is a project you own: the source code can be exported and kept running outside the platform.",
    audience:
      "People and teams who want to create and manage websites with AI assistance while keeping ownership of their code, content, and infrastructure.",
    focusAreas: [
      "Prompt-to-website generation with AI-assisted editing",
      "Live preview and project versioning",
      "Source code export, so you own the result",
      "Configurable AI providers, including local models",
      "Next.js, React, Express, and TypeScript",
      "MySQL and SQLite support, plus an Electron desktop app",
    ],
    repository: "https://github.com/Polityra/Polityra-Studio",
    website: "https://studio.polityra.org",
    logo: "/images/projects/studio-logo.png",
    note:
      "Studio is under active development. The areas listed describe the project's scope and direction, not a guarantee that every capability is available in the current version.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}