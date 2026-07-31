import { site, type Office } from "@/config/site";
import type {
  Advisor,
  Article,
  FaqEntry,
  Neighbourhood,
  Residence,
} from "@/types/content";

export type JsonLdObject = Record<string, unknown>;

function absolute(path: string): string {
  return new URL(path, site.url).toString();
}

/**
 * Organization schema applies to every HubZero blueprint regardless of
 * architecture. Architecture-specific schema (Product, Article, LocalBusiness,
 * etc.) belongs in the blueprint that needs it, not here.
 */
export function organizationJsonLd(
  overrides: JsonLdObject = {}
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    ...overrides,
  };
}

function postalAddress(office: Office): JsonLdObject {
  return {
    "@type": "PostalAddress",
    streetAddress: office.street,
    addressLocality: office.locality,
    addressRegion: office.region,
    postalCode: office.postalCode,
    addressCountry: office.countryCode,
  };
}

/**
 * The practice itself. `RealEstateAgent` is the type search engines associate
 * with a business that represents property, and it carries the office
 * locations and contact routes that make a local result useful.
 */
export function realEstateAgentJsonLd(): JsonLdObject {
  const [head, ...branches] = site.offices;

  return organizationJsonLd({
    "@type": "RealEstateAgent",
    "@id": `${site.url}#organization`,
    legalName: site.legalEntity.registeredName,
    description: site.description,
    slogan: site.tagline,
    foundingDate: site.legalEntity.founded,
    logo: absolute(site.brand.mark),
    image: absolute(site.brand.openGraph),
    email: site.contact.email,
    telephone: site.contact.phone,
    vatID: site.legalEntity.vatNumber,
    address: postalAddress(head),
    sameAs: site.social.map((channel) => channel.href),
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Vellan Coast",
    },
    department: branches.map((office) => ({
      "@type": "RealEstateAgent",
      name: `${site.name} — ${office.name}`,
      telephone: office.phone,
      email: office.email,
      address: postalAddress(office),
    })),
  });
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}#website`,
    name: site.name,
    url: site.url,
    inLanguage: site.editorial.locale,
    publisher: { "@id": `${site.url}#organization` },
  };
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(entries: BreadcrumbEntry[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: absolute(entry.path),
    })),
  };
}

/**
 * A residence and the terms on which it is offered.
 *
 * Availability is mapped to the schema.org vocabulary so a reserved house is
 * described as reserved rather than quietly presented as available, and a
 * seasonal residence advertises a weekly rate rather than a sale price.
 */
export function residenceJsonLd(
  residence: Residence,
  neighbourhood: Neighbourhood
): JsonLdObject {
  const offer: JsonLdObject = {
    "@type": "Offer",
    availability:
      residence.availability === "reserved"
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
    priceCurrency: site.editorial.currency,
    seller: { "@id": `${site.url}#organization` },
    ...(residence.price === undefined ? {} : { price: residence.price }),
    ...(residence.weeklyRate === undefined
      ? {}
      : {
          price: residence.weeklyRate,
          description: "Weekly rate for a seasonal residence",
        }),
  };

  return {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: residence.name,
    description: residence.summary,
    url: absolute(`/residences/${residence.slug}`),
    image: absolute(residence.hero.src),
    numberOfRooms: residence.bedrooms,
    numberOfBathroomsTotal: residence.bathrooms,
    yearBuilt: residence.yearCompleted,
    floorSize: {
      "@type": "QuantitativeValue",
      value: residence.interiorArea,
      unitCode: "MTK",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: neighbourhood.name,
      addressRegion: "Vellan Coast",
      addressCountry: "GB",
    },
    containedInPlace: {
      "@type": "Place",
      name: neighbourhood.name,
      url: absolute(`/neighbourhoods/${neighbourhood.slug}`),
    },
    offers: offer,
  };
}

export function placeJsonLd(neighbourhood: Neighbourhood): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    name: neighbourhood.name,
    description: neighbourhood.summary,
    url: absolute(`/neighbourhoods/${neighbourhood.slug}`),
    image: absolute(neighbourhood.hero.src),
    address: {
      "@type": "PostalAddress",
      addressLocality: neighbourhood.name,
      addressRegion: "Vellan Coast",
      addressCountry: "GB",
    },
  };
}

export function advisorJsonLd(advisor: Advisor): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: advisor.name,
    jobTitle: advisor.role,
    description: advisor.focus,
    url: absolute(`/advisors/${advisor.slug}`),
    image: absolute(advisor.portrait.src),
    email: advisor.email,
    telephone: advisor.phone,
    worksFor: { "@id": `${site.url}#organization` },
  };
}

export function articleJsonLd(article: Article, author: Advisor): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    url: absolute(`/journal/${article.slug}`),
    image: absolute(article.hero.src),
    datePublished: article.publishedAt,
    articleSection: article.category,
    inLanguage: site.editorial.locale,
    author: {
      "@type": "Person",
      name: author.name,
      url: absolute(`/advisors/${author.slug}`),
    },
    publisher: { "@id": `${site.url}#organization` },
  };
}

export function faqJsonLd(entries: FaqEntry[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}
