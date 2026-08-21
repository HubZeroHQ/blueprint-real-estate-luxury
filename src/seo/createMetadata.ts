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
 * HTML page titles pass through the root layout's title template, so this
 * returns a bare page title. Open Graph and Twitter titles do not use that
 * template and are composed in full here.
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
  const socialTitle = title
    ? `${title} | ${seoDefaults.siteName}`
    : seoDefaults.title;

  const pageDescription = description ?? seoDefaults.description;

  const url = canonical
    ? new URL(canonical, seoDefaults.url).toString()
    : seoDefaults.url;

  const alt = imageAlt ?? title ?? seoDefaults.imageAlt;

  return {
    title: title ?? { absolute: seoDefaults.title },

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
      title: socialTitle,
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
      title: socialTitle,
      description: pageDescription,
      images: [image],
    },
  };
}
