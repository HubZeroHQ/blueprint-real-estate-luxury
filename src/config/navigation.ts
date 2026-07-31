export interface NavigationItem {
  label: string;
  href: string;
  /** Shown beneath the label in the mobile drawer, where there is room to explain. */
  description?: string;
  /** Match this route exactly rather than treating nested routes as active. */
  exact?: boolean;
}

export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}

/**
 * Primary navigation.
 *
 * Properties are the architecture's primary destination, so Residences comes
 * first and everything after it exists to help a visitor evaluate what they
 * found there: where it is, who represents it, and what the practice knows.
 */
export const navigation: NavigationItem[] = [
  {
    label: "Residences",
    href: "/residences",
    description: "Houses and apartments currently represented",
  },
  {
    label: "Neighbourhoods",
    href: "/neighbourhoods",
    description: "The five places we build along the Vellan Coast",
  },
  {
    label: "Advisors",
    href: "/advisors",
    description: "The people who will answer your enquiry",
  },
  {
    label: "Journal",
    href: "/journal",
    description: "Market notes, guides and material studies",
  },
  {
    label: "About",
    href: "/about",
    description: "How Velora works, and why we build slowly",
  },
];

/** The single conversion action, held constant across header, footer and drawer. */
export const primaryAction: NavigationItem = {
  label: "Make an enquiry",
  href: "/contact",
};

/**
 * Route segments beneath `/residences` that belong to collections rather than
 * to an individual residence. A static segment always wins over the dynamic
 * one in Next.js routing, so these are reserved and asserted against every
 * residence slug in `src/content/residences.ts`.
 */
export const reservedResidenceSegments = ["for-sale", "seasonal"] as const;

export const footerNavigation: NavigationGroup[] = [
  {
    title: "Residences",
    items: [
      { label: "All residences", href: "/residences", exact: true },
      { label: "For sale", href: "/residences/for-sale" },
      { label: "Seasonal residences", href: "/residences/seasonal" },
      { label: "Neighbourhoods", href: "/neighbourhoods" },
    ],
  },
  {
    title: "Practice",
    items: [
      { label: "About Velora", href: "/about" },
      { label: "Advisors", href: "/advisors" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalNavigation: NavigationItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
