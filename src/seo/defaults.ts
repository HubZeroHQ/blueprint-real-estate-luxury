import { site } from "@/config/site";

export const seoDefaults = {
  title: `${site.name} — ${site.tagline}`,

  description: site.description,

  siteName: site.name,

  url: site.url,

  locale: site.editorial.openGraphLocale,

  type: "website",

  twitterCard: "summary_large_image",

  /** Raster share image, so every social platform can render it. */
  image: site.brand.openGraph,

  imageAlt: `${site.name} — ${site.tagline}`,

  robots: {
    index: true,
    follow: true,
  },
} as const;
