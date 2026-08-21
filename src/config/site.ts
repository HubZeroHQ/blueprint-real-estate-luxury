/**
 * Velora Properties — site configuration.
 *
 * Everything that identifies the business lives here or in a module under
 * `src/content/`. No component hardcodes a brand name, a telephone number, an
 * asset path, or an office address, so replacing the fictional company with a
 * real one is a configuration change rather than a refactor.
 *
 * Velora Properties is a fictional company created for this HubZero
 * Blueprint. Every name, address, telephone number, price and testimonial in
 * this repository is invented. Telephone numbers are drawn from the ranges
 * reserved for fictional use, and the Vellan Coast does not exist.
 */

const locale = "en-GB";

export const site = {
  name: "Velora Properties",
  shortName: "Velora",

  tagline: "Architecture for the long view.",

  description:
    "Velora Properties designs, builds and represents a small number of coastal residences each year on the Vellan Coast.",

  url: "https://velora.properties",

  /** The single editorial locale used by HTML, metadata, and formatters. */
  locale,
  /** Open Graph uses the underscored form of the same locale. */
  ogLocale: locale.replace("-", "_"),

  /** Authored date of the last meaningful content change (YYYY-MM-DD). */
  contentUpdated: "2026-07-31",

  themeColor: "#121211",
  icon: "/favicon.ico",

  /**
   * Brand assets. Referenced by configuration everywhere they are used —
   * metadata, navigation, footer, manifest — so a rebrand replaces the files
   * and these paths, and nothing else.
   */
  brand: {
    /**
     * The identity is monochrome by design, so the logo and mark are drawn
     * once and tinted at the point of use rather than shipped as separate
     * light and dark files. See `src/components/brand/Wordmark.tsx`.
     */
    logo: "/brand/velora-logo.svg",
    /** Simplified mark for compact contexts. */
    mark: "/brand/velora-mark.svg",
    /** Intrinsic proportions, so the lockup never has to be measured twice. */
    logoAspectRatio: 736 / 108,
    markAspectRatio: 1,
    /** Raster, for social platforms that do not render SVG reliably. */
    openGraph: "/brand/velora-og.png",
    appleTouchIcon: "/brand/velora-apple-touch-icon.png",
    icon192: "/brand/velora-icon-192.png",
    icon512: "/brand/velora-icon-512.png",
  },

  /**
   * Editorial conventions, held constant across every page.
   * See `src/utils/format.ts` for the formatters that consume them.
   */
  editorial: {
    locale,
    currency: "GBP",
    /** Metric throughout: square metres for interiors, hectares for land. */
    measurement: "metric",
  },

  contact: {
    email: "enquiries@velora.properties",
    pressEmail: "press@velora.properties",
    /** Reserved fictional range (Ofcom 020 7946 0xxx). */
    phone: "+44 20 7946 0114",
  },

  offices: [
    {
      id: "london",
      name: "London",
      role: "Head office",
      street: "18 Ferrers Yard",
      locality: "London",
      region: "Greater London",
      postalCode: "W1Z 7DL",
      country: "United Kingdom",
      countryCode: "GB",
      phone: "+44 20 7946 0114",
      email: "london@velora.properties",
      hours: "Monday to Friday, 9.00am to 6.00pm",
      /** Approximate, for structured data only. */
      latitude: 51.5094,
      longitude: -0.1441,
    },
    {
      id: "wynstowe",
      name: "Wynstowe",
      role: "Coastal atelier",
      street: "The Bond Store, Wynstowe Quay",
      locality: "Wynstowe",
      region: "Vellan Coast",
      postalCode: "VL12 4AR",
      country: "United Kingdom",
      countryCode: "GB",
      /** Reserved fictional range (Ofcom 01632 960xxx). */
      phone: "+44 1632 960 118",
      email: "wynstowe@velora.properties",
      hours: "Monday to Saturday, 9.30am to 5.30pm",
      latitude: 50.1042,
      longitude: -5.3117,
    },
  ],

  /** Company registration details, surfaced on the legal pages. */
  legalEntity: {
    registeredName: "Velora Properties Limited",
    registrationNumber: "09441207",
    registeredOffice: "18 Ferrers Yard, London W1Z 7DL, United Kingdom",
    vatNumber: "GB 284 5519 07",
    founded: "2009",
  },

  social: [
    { label: "Instagram", href: "https://instagram.com/veloraproperties" },
    { label: "LinkedIn", href: "https://linkedin.com/company/veloraproperties" },
  ],

  author: {
    name: "HubZero",
    url: "https://hubzero.in",
  },

  /**
   * Provenance. Rendered in the footer and expanded on the About page so a
   * visitor can tell the company is fictional without the disclosure
   * competing with the brand it accompanies.
   */
  attribution: {
    label: "A HubZero Blueprint demonstration",
    note: "Velora Properties is a fictional company built to demonstrate the HubZero Real Estate blueprint. Every residence, person, price and location on this site is invented.",
  },
} as const;

export type Office = (typeof site.offices)[number];
