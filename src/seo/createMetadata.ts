import type { Metadata } from "next";

import { seoDefaults } from "./defaults";

interface CreateMetadataOptions {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  canonical?: string;
  keywords?: string[];
  /** Overrides the Open Graph type for article-shaped pages. */
  type?: "website" | "article";
  /** ISO 8601. Only meaningful when `type` is "article". */
  publishedTime?: string;
}

/**
 * Composes page metadata from the site defaults.
 *
 * The title is returned as an absolute value rather than a plain string: the
 * root layout already declares a `%s | Velora Properties` template, and a
 * plain string would have it applied on top of the site name this function
 * has already added.
 */
export function createMetadata({
  title,
  description,
  image = seoDefaults.image,
  imageAlt,
  canonical,
  keywords = [],
  type = "website",
  publishedTime,
}: CreateMetadataOptions = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${seoDefaults.siteName}`
    : seoDefaults.title;

  const pageDescription = description ?? seoDefaults.description;

  const url = canonical
    ? new URL(canonical, seoDefaults.url).toString()
    : seoDefaults.url;

  const alt = imageAlt ?? title ?? seoDefaults.imageAlt;

  return {
    title: {
      absolute: pageTitle,
    },

    description: pageDescription,

    keywords,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type,
      locale: seoDefaults.locale,
      url,
      siteName: seoDefaults.siteName,
      title: pageTitle,
      description: pageDescription,
      publishedTime,
      images: [
        {
          url: image,
          alt,
        },
      ],
    },

    twitter: {
      card: seoDefaults.twitterCard,
      title: pageTitle,
      description: pageDescription,
      images: [image],
    },
  };
}
