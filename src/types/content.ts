/**
 * Domain types for the Real Estate architecture.
 *
 * These describe the shape of a property practice's content rather than
 * anything specific to Velora, so the same structures survive being
 * repopulated for a different client without touching a component.
 */

export interface ContentImage {
  src: string;
  /** Describes the subject, not the file. Never left empty. */
  alt: string;
  /** Optional editorial crop for contexts that use `object-fit: cover`. */
  focalPoint?: string;
}

/**
 * How a residence is currently offered. `reserved` is shown rather than
 * hidden: on a practice that completes a handful of houses a year, evidence
 * of demand is a trust signal, and removing it would misrepresent the
 * portfolio's size.
 */
export type Availability = "for-sale" | "seasonal" | "reserved";

export interface SpecificationEntry {
  label: string;
  value: string;
}

export interface Residence {
  slug: string;
  name: string;
  /** Short positioning line: what the building is and where it stands. */
  subtitle: string;
  /** Slug of the neighbourhood this residence belongs to. */
  neighbourhood: string;
  availability: Availability;
  /** Guide price in pounds sterling. Absent on seasonal residences. */
  price?: number;
  /** Weekly rate in pounds sterling. Present only on seasonal residences. */
  weeklyRate?: number;
  bedrooms: number;
  bathrooms: number;
  /** Internal floor area in square metres. */
  interiorArea: number;
  /** Plot in hectares. Absent for apartments. */
  plotArea?: number;
  yearCompleted: number;
  architect: string;
  tenure: string;
  /** One-sentence summary, used on cards and in metadata descriptions. */
  summary: string;
  /** The long-form description on the detail page. */
  story: string[];
  highlights: string[];
  specification: SpecificationEntry[];
  hero: ContentImage;
  gallery: ContentImage[];
  /** Slug of the advisor who represents this residence. */
  advisor: string;
}

export interface Neighbourhood {
  slug: string;
  name: string;
  /** Where it sits on the coast, in plain language. */
  position: string;
  summary: string;
  story: string[];
  /** What the place is like to live in — three to five short lines. */
  character: string[];
  /** Journey times and distances, as a buyer would ask about them. */
  connections: SpecificationEntry[];
  hero: ContentImage;
}

export interface Advisor {
  slug: string;
  name: string;
  role: string;
  /** The part of the coast or the type of enquiry this advisor covers. */
  focus: string;
  /** Year they joined the practice. */
  joined: number;
  email: string;
  phone: string;
  bio: string[];
  /** Neighbourhood slugs this advisor represents. */
  neighbourhoods: string[];
  portrait: ContentImage;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] };

export type ArticleCategory =
  | "Market"
  | "Buying"
  | "Selling"
  | "Architecture"
  | "Land";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  /** ISO 8601 date. Formatted for display by `formatDate`. */
  publishedAt: string;
  readingMinutes: number;
  /** Slug of the advisor who wrote it. */
  author: string;
  hero: ContentImage;
  body: ArticleBlock[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  /** Which residence or transaction the quote relates to. */
  context: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}
