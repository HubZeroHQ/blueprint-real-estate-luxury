import type { Availability, ContentImage } from "@/types/content";

export interface ResidenceCollection {
  path: string;
  title: string;
  eyebrow: string;
  lead: string;
  /** The editorial passage beneath the listing, unique to each collection. */
  note: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  hero: ContentImage;
  availability?: Availability;
}

/**
 * The three ways into the portfolio.
 *
 * Each collection answers a different intent — browse everything, buy, or
 * take a residence for a season — and each is written to satisfy that intent
 * on its own rather than repeating the listing above it. Three pages that
 * differed only in their filter would be three thin pages.
 */
export const residenceCollections = {
  all: {
    path: "/residences",
    eyebrow: "The portfolio",
    title: "Nine residences on twenty miles of coast",
    lead: "Everything Velora currently represents, whether it is for sale, offered for a season, or already reserved. Roughly half of what we sell never appears here.",
    note: [
      "A practice completing four to six houses a year has a short list by definition. What is shown here is the whole of it — we do not hold back a second, longer list for people who telephone.",
      "What we do hold is a register. Around half of Velora's sales are placed privately with buyers whose requirements we already know, usually several months before a house is finished. If nothing here is right, that is the more useful conversation.",
    ],
    metaTitle: "Residences on the Vellan Coast",
    metaDescription:
      "Nine coastal residences represented by Velora Properties across Trevance Head, Carrowen Bay, Wynstowe, the Alderleigh Valley and Penhallow Point.",
    keywords: [
      "Vellan Coast property",
      "coastal residences",
      "luxury coastal homes",
      "architect-designed houses",
    ],
    hero: {
      src: "/images/collections/residences.jpg",
      alt: "A stretch of coastline in evening light with a low modern house on the headland above it.",
    },
  },
  forSale: {
    path: "/residences/for-sale",
    eyebrow: "For sale",
    title: "Houses and apartments available to buy",
    lead: "Freehold houses on the headland, the dune and in the valley, and share-of-freehold apartments in the bonded quarter at Wynstowe.",
    note: [
      "Every residence offered for sale here was built or rebuilt by Velora, and comes with its complete construction record: drawings, specifications, commissioning certificates, the maintenance schedule, and the trades who did the work.",
      "A purchase on this coast takes between fourteen and twenty-two weeks. The three things that decide which end of that range you land at are coastal searches, private drainage consents and access rights, and all three can be started on the first day.",
    ],
    metaTitle: "Coastal houses for sale",
    metaDescription:
      "Architect-designed houses and apartments for sale on the Vellan Coast, each with its full construction record, represented by Velora Properties.",
    keywords: [
      "coastal houses for sale",
      "Vellan Coast homes for sale",
      "buy a coastal house",
      "architect designed house for sale",
    ],
    hero: {
      src: "/images/collections/for-sale.jpg",
      alt: "A granite and glass house on a level shelf above the sea, photographed in clear afternoon light.",
    },
    availability: "for-sale",
  },
  seasonal: {
    path: "/residences/seasonal",
    eyebrow: "Seasonal residences",
    title: "Three houses available by the week",
    lead: "Owned by clients who use them for part of the year and let them through Velora for the rest, with the same housekeeping and the same linen the family uses.",
    note: [
      "A seasonal residence is the most reliable way to find out whether you want this coast. Most people who eventually buy here took a house for a week first, usually in a month nobody would choose for a holiday.",
      "Rates are quoted per week and exclude any deposit. The Salt Rooms is available from April to October; Marren and The Bond Loft are let year-round.",
    ],
    metaTitle: "Seasonal residences to let by the week",
    metaDescription:
      "Three Vellan Coast residences available by the week: a dune-line house at Carrowen Bay, a restored glasshouse in the Alderleigh Valley, and a loft on Wynstowe Quay.",
    keywords: [
      "coastal house to rent",
      "weekly rental Vellan Coast",
      "seasonal residence",
      "luxury holiday let coast",
    ],
    hero: {
      src: "/images/collections/seasonal.jpg",
      alt: "A timber terrace at beach level with open doors and low evening light across the sand.",
    },
    availability: "seasonal",
  },
} satisfies Record<string, ResidenceCollection>;

/**
 * The heroes for the index pages that are not part of the portfolio.
 *
 * They live here rather than in the route files for the same reason every
 * other image in the blueprint does: every photograph the site asks for can
 * be found by reading `src/content/`, which is what makes the photography
 * manifest a complete account of what has to exist.
 */
export const pageHeroes = {
  neighbourhoods: {
    src: "/images/collections/neighbourhoods.jpg",
    alt: "The Vellan Coast seen from the air in flat morning light, headland, bay and estuary in one frame.",
  },
  advisors: {
    src: "/images/collections/advisors.jpg",
    alt: "The map room of the Velora atelier, flat files and rolled drawings lit by a tall quayside window.",
  },
  journal: {
    src: "/images/collections/journal.jpg",
    alt: "A desk with survey drawings, a stone sample and a notebook, lit by flat north light.",
  },
} satisfies Record<string, ContentImage>;
