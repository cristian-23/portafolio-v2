import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { portfolioData } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioData.profile.siteUrl;
  const lastModified = new Date("2026-11-28T00:00:00Z");

  const homeEntries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 1,
  }));

  const projectEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    portfolioData.projects.map((project) => ({
      url: `${baseUrl}/${locale}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: project.featured ? 0.9 : 0.8,
    }))
  );

  return [...homeEntries, ...projectEntries];
}
