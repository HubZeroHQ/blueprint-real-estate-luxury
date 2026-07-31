import type { Metadata } from "next";

import { site } from "./site";

/**
 * Root metadata.
 *
 * Page-level metadata is composed from this by `createMetadata`, so the title
 * template, the social card, and the icon declarations are stated once. Every
 * value is read from `site` — nothing about the brand is written twice.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },

  description: site.description,

  applicationName: site.name,

  authors: [
    {
      name: site.author.name,
      url: site.author.url,
    },
  ],

  creator: site.author.name,
  publisher: site.legalEntity.registeredName,

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      { url: site.icon, sizes: "any" },
      { url: site.brand.mark, type: "image/svg+xml" },
    ],
    apple: [{ url: site.brand.appleTouchIcon, sizes: "180x180" }],
  },

  openGraph: {
    type: "website",
    locale: site.editorial.openGraphLocale,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    images: [
      {
        url: site.brand.openGraph,
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [site.brand.openGraph],
  },

  robots: {
    index: true,
    follow: true,
  },

  /** Telephone numbers are linked deliberately; browsers should not guess. */
  formatDetection: {
    telephone: false,
  },
};
