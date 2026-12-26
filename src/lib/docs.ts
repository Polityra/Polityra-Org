import type { DocSection } from "@/components/content/blocks";
import { file, links } from "@/lib/links";

export type Doc = {
  slug: string;
  name: string;
  summary: string;
  sections: DocSection[];
};

export const docs: Doc[] = [
  {
    slug: "polityra-atlas",
    name: "Polityra Atlas",
    summary: "Set up the research platform locally and understand how its parts fit together.",
    sections: [
      {
        id: "status",
        title: "Before you start",
        text: [
          "Atlas is early-stage. Features, datasets, and methods may be incomplete or experimental. Do not rely on prototype output alone for financial, policy, security, or operational decisions.",
        ],
      },
      {
        id: "requirements",
        title: "Requirements",
        list: [
          "Git",
          "Node.js 22 or later",
          "pnpm, matching the root packageManager version",
          "Python 3.11 or later for the analysis service",
          "Rust stable with Cargo for the pipeline worker",
          "PostgreSQL 16 or later, or Docker Compose from infra/",
          "Ollama for local AI models",
        ],
      },
      {
        id: "install",
        title: "Install",
        text: ["Clone the repository, install dependencies, and create your environment file."],
        code: `git clone https://github.com/Polityra/Polityra-Atlas.git
cd Polityra-Atlas
corepack enable
pnpm install
cp .env.example .env`,
      },
      {
        id: "configure",
        title: "Configure and run",
        text: [
          "Set strong values for JWT_SECRET, CRON_SECRET, and INTERNAL_SERVICE_TOKEN, and prepare the database, Python worker, and model as described in the README. Then start the development services.",
        ],
        code: `pnpm dev`,
        links: [{ label: "Full setup guide", href: file(links.atlas, "README.md") }],
      },
      {
        id: "architecture",
        title: "Architecture",
        list: [
          "apps/web: Next.js dashboard, reports, and human review",
          "apps/api: Express backend API",
          "services/analysis-worker: Python extraction and analysis",
          "services/rust: durable queue worker and ingestion",
          "packages: shared contracts, API client, UI, and database",
        ],
      },
    ],
  },
  {
    slug: "polityra-studio",
    name: "Polityra Studio",
    summary: "Run the AI website builder locally and learn how the code is organized.",
    sections: [
      {
        id: "status",
        title: "Before you start",
        text: [
          "Studio is under active development. Some planned capabilities, such as production hosting and custom-domain workflows, may not be fully implemented.",
        ],
      },
      {
        id: "requirements",
        title: "Requirements",
        list: ["Node.js 22.5 or later", "npm", "MySQL, or SQLite for local mode"],
      },
      {
        id: "install",
        title: "Install and run",
        text: [
          "Configure the environment variables described in app/api and app/web first. The web app then runs on port 3000 and the API on port 4000.",
        ],
        code: `git clone https://github.com/Polityra/Polityra-Studio.git
cd Polityra-Studio
npm install
npm run dev`,
        links: [{ label: "Full setup guide", href: file(links.studio, "README.md") }],
      },
      {
        id: "architecture",
        title: "Architecture",
        list: [
          "app/web: Next.js web application",
          "app/api: Express API and persistence",
          "app/desktop: Electron desktop shell",
          "packages/component-library: shared website components and editor bridge",
        ],
      },
      {
        id: "security",
        title: "Keep secrets safe",
        text: ["Never commit .env files, API keys, cookies, tokens, or private keys."],
        links: [{ label: "Security policy", href: file(links.studio, "SECURITY.md") }],
      },
    ],
  },
];
