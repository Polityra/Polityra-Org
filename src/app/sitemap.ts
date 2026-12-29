import type { MetadataRoute } from "next";
import { docs } from "@/lib/docs";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/projects",
    "/principles",
    "/community",
    "/contact",
    "/docs",
    "/contribute",
    "/support",
    "/donate",
    "/faq",
    "/roadmap",
    "/governance",
    "/code-of-conduct",
    "/security",
    "/license",
    "/brand",
    "/accessibility",
  ];

  return [
    ...pages.map((page) => ({
      url: `${siteUrl}${page}`,
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...docs.map((doc) => ({
      url: `${siteUrl}/docs/${doc.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
