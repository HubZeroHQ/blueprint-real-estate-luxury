import type { MetadataRoute } from "next";

import { advisors, articles, neighbourhoods, residences } from "@/content";
import { site } from "@/config/site";
import { residenceCollections } from "@/content/collections";
import { seoDefaults } from "./defaults";

/**
 * The sitemap is generated from the content rather than maintained alongside
 * it. Adding a residence, a neighbourhood, an advisor or an article makes it
 * discoverable without anyone remembering to come back here — the failure
 * mode every hand-written sitemap eventually reaches.
 *
 * Priorities follow the architecture's journey: residences are what the site
 * exists to help people find, the places and people that qualify them come
 * next, and editorial supports both.
 */
function url(path: string): string {
  return new URL(path, seoDefaults.url).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const contentUpdated = new Date(site.contentUpdated);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    {
      url: url(residenceCollections.all.path),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: url(residenceCollections.forSale.path),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: url(residenceCollections.seasonal.path),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: url("/neighbourhoods"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/advisors"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/journal"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/about"), changeFrequency: "yearly", priority: 0.6 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.7 },
    { url: url("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: url("/terms"), changeFrequency: "yearly", priority: 0.2 },
  ];

  const residenceRoutes: MetadataRoute.Sitemap = residences.map((residence) => ({
    url: url(`/residences/${residence.slug}`),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const neighbourhoodRoutes: MetadataRoute.Sitemap = neighbourhoods.map(
    (place) => ({
      url: url(`/neighbourhoods/${place.slug}`),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const advisorRoutes: MetadataRoute.Sitemap = advisors.map((advisor) => ({
    url: url(`/advisors/${advisor.slug}`),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: url(`/journal/${article.slug}`),
    // Articles carry their own publication date; everything else is generated.
    lastModified: new Date(article.publishedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...residenceRoutes,
    ...neighbourhoodRoutes,
    ...advisorRoutes,
    ...articleRoutes,
  ].map((entry) => ({ lastModified: contentUpdated, ...entry }));
}
