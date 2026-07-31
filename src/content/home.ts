import type { ContentImage, Testimonial } from "@/types/content";
import { spellCount } from "@/utils/format";

/**
 * Home page content.
 *
 * The home page is a single journey rather than a set of blocks: an
 * establishing view, one residence examined in full, the coast it stands on,
 * the practice behind it, and an invitation. Each section below supplies the
 * copy for one movement of that sequence.
 */

export const hero = {
  eyebrow: "The Vellan Coast",
  /** Set as separate lines so the display type breaks where it was designed to. */
  lines: ["Architecture", "for the long view"],
  lead: "Velora designs, builds and represents a small number of coastal residences each year. Four to six houses, on one coast, built to be worth inheriting.",
  primaryAction: { label: "View the residences", href: "/residences" },
  secondaryAction: { label: "About the practice", href: "/about" },
  media: {
    src: "/images/home/hero.jpg",
    alt: "A granite and glass house on a headland at dusk, seen from the air with the Atlantic beyond it.",
  } satisfies ContentImage,
  /** Read aloud by the scroll cue beneath the hero. */
  scrollCue: "Scroll to begin",
};

/**
 * The second beat: what the practice is, stated once, before anything is sold.
 */
export const statement = {
  eyebrow: "Velora Properties",
  text: "We buy one site in nine, complete four houses a year, and represent them ourselves. Everything the practice has built stands within twenty miles of a single harbour.",
  note: "Founded 2009. Offices in London and Wynstowe.",
};

/**
 * The signature sequence: one residence, examined by a camera that circles it
 * as the visitor scrolls. Each annotation belongs to a span of that orbit and
 * appears when the camera reaches the part of the building it describes.
 *
 * `from` and `to` are positions within the pinned sequence, expressed as a
 * fraction of its total scroll length.
 */
/**
 * The residence the signature sequence describes. Declared once here and used
 * for both the copy and the link, so the section can never end up describing
 * one house and linking to another. `content/index.ts` checks that it
 * resolves.
 */
const signatureResidence = "vellan-house";

export const orbit = {
  eyebrow: "Residence in focus",
  title: "Vellan House, examined",
  lead: "A complete circuit of the largest house we have built, from the western glazing to the quarry shelf behind it.",
  residence: signatureResidence,
  annotations: [
    {
      id: "west-elevation",
      from: 0,
      to: 0.22,
      label: "West elevation",
      detail:
        "Nine metres of oak-framed glazing, opening along its full length in summer.",
    },
    {
      id: "granite-spine",
      from: 0.22,
      to: 0.44,
      label: "The granite spine",
      detail:
        "A single dry-jointed wall, quarried on the headland, that the whole plan is arranged around.",
    },
    {
      id: "eastern-courtyard",
      from: 0.44,
      to: 0.64,
      label: "Eastern courtyard",
      detail:
        "Out of the prevailing weather entirely, and usable in every month of the year.",
    },
    {
      id: "quarry-shelf",
      from: 0.64,
      to: 0.84,
      label: "The quarry shelf",
      detail:
        "A twenty-metre lap pool cut into the level ground the quarry left behind.",
    },
    {
      id: "approach",
      from: 0.84,
      to: 1,
      label: "The approach",
      detail:
        "Three hundred and forty metres of private drive, and two years of groundwork before it.",
    },
  ],
  /** Shown in place of the three-dimensional sequence on capable-but-quiet devices. */
  still: {
    src: "/images/home/orbit-still.jpg",
    alt: "An aerial view of Vellan House on its granite shelf, the lap pool and courtyard visible beside it.",
  } satisfies ContentImage,
  action: {
    label: "See the residence in full",
    href: `/residences/${signatureResidence}`,
  },
};

/** A spelled count opening a heading is capitalised like any other word. */
function sentenceCase(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/**
 * The portfolio and the coast, as the home page introduces them.
 *
 * Both headings state a count, and both counts are written by the page from
 * the content itself rather than typed here. A practice that completes one
 * more house should not be able to leave the home page describing a portfolio
 * it no longer has.
 */
export const portfolio = {
  eyebrow: "Available now",
  /** `shown` and `total` are supplied by the page from the portfolio itself. */
  title: (shown: number, total: number) =>
    `${sentenceCase(spellCount(shown))} of the ${spellCount(
      total
    )} residences we currently represent`,
  action: { label: "All residences", href: "/residences" },
};

export const coast = {
  eyebrow: "The coast",
  title: (places: number) =>
    `${sentenceCase(spellCount(places))} places, twenty miles, one practice`,
  action: { label: "All neighbourhoods", href: "/neighbourhoods" },
};

/**
 * The horizontal chapter. Six panels, read left to right as the visitor
 * scrolls down — one continuous thought about what living here involves,
 * rather than six independent sections.
 */
export const chapters = {
  eyebrow: "Six chapters",
  title: "What a house on this coast actually involves",
  panels: [
    {
      id: "architecture",
      index: "01",
      title: "Architecture",
      lead: "Shelter is bought before glass.",
      body: "Every plan begins with the weather rather than the view. A wall on the south-west, an opening to the west, and a courtyard that works in February — the drawings follow from those three decisions.",
      image: {
        src: "/images/chapters/architecture.jpg",
        alt: "A granite spine wall meeting an oak-framed opening, photographed against a bright coastal sky.",
      } satisfies ContentImage,
    },
    {
      id: "interior",
      index: "02",
      title: "Interior",
      lead: "Three materials, used properly.",
      body: "Honed granite underfoot, oiled oak above, and lime plaster that takes the light without reflecting it. Nothing in a Velora interior needs a specialist to maintain it in twenty years.",
      image: {
        src: "/images/chapters/interior.jpg",
        alt: "A calm interior of oiled oak, lime plaster and honed granite, lit by a single tall opening.",
      } satisfies ContentImage,
    },
    {
      id: "lifestyle",
      index: "03",
      title: "Lifestyle",
      lead: "A coast that is used, not looked at.",
      body: "Boots by the door, a tender at Wynstowe, and a bay that is swimmable from May. The houses are built around wet returns and long tables, because that is what actually happens in them.",
      image: {
        src: "/images/chapters/lifestyle.jpg",
        alt: "A boot room with wet oilskins, a stone floor and a door open onto a windy dune path.",
      } satisfies ContentImage,
    },
    {
      id: "amenities",
      index: "04",
      title: "Amenities",
      lead: "Quiet infrastructure, properly specified.",
      body: "Ground-source heating, mechanical ventilation with heat recovery, and a plant room laid out so an engineer can work in it. The parts of a house nobody photographs are the parts that decide how it feels in January.",
      image: {
        src: "/images/chapters/amenities.jpg",
        alt: "A well-ordered plant room with copper pipework and labelled valves, lit by a high window.",
      } satisfies ContentImage,
    },
    {
      id: "neighbourhood",
      index: "05",
      title: "Neighbourhood",
      lead: "Five places, each with a different answer.",
      body: "Headland, bay, harbour, valley and point. The right one depends on how much weather you want, how far you are willing to drive for bread, and whether you would rather have land or a horizon.",
      image: {
        src: "/images/chapters/neighbourhood.jpg",
        alt: "A coastal lane between granite walls, leading toward the sea between wind-shaped hedgerows.",
      } satisfies ContentImage,
    },
    {
      id: "investment",
      index: "06",
      title: "Investment",
      lead: "Eleven completions a year, on the whole coast.",
      body: "Consent on open ground has not been granted here since 2019. Supply is structurally capped, which is a more durable argument than any forecast we could offer — and we would rather offer the argument than the forecast.",
      image: {
        src: "/images/chapters/investment.jpg",
        alt: "A wide winter view along an undeveloped coastline, headlands receding into pale light.",
      } satisfies ContentImage,
    },
  ],
};

export const practice = {
  eyebrow: "The practice",
  title: "Four to six houses a year, on one coast",
  body: [
    "Velora was founded in 2009 to build slowly in a single place. Seventeen years later the practice has completed forty-one residences, all of them within twenty miles of Wynstowe harbour, and turned down roughly eight sites for every one it has bought.",
    "We are a developer and a broker at once, which is unusual and occasionally awkward. It means the person selling you a house can tell you what is behind its walls, and that we live with the consequences of anything we get wrong.",
  ],
  action: { label: "How Velora works", href: "/about" },
  image: {
    src: "/images/home/practice.jpg",
    alt: "A workbench in a coastal atelier with drawings, stone samples and oak offcuts under a north window.",
  } satisfies ContentImage,
};

/**
 * Four numbers that describe the practice honestly. Each one counts up as it
 * is reached, which is the only place in the blueprint where motion is used
 * to make a value legible rather than to reveal it.
 */
export const measures = [
  {
    value: 41,
    label: "Residences completed",
    detail: "Every one within twenty miles of Wynstowe",
  },
  {
    value: 17,
    label: "Years on one coast",
    detail: "Founded in 2009, and never expanded",
  },
  {
    value: 20,
    suffix: " miles",
    label: "Of coastline",
    detail: "Trevance Head in the north to Penhallow Point",
  },
  {
    value: 6,
    label: "Houses a year, at most",
    detail: "Usually four, and occasionally three",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "hallam",
    quote:
      "We were shown the house in a gale, which I now understand was deliberate. Three winters in, nothing has surprised us — including the heating bill, which Velora had estimated to within a few pounds.",
    name: "Adele and Tomas Hallam",
    context: "Coreen Ridge, purchased 2023",
  },
  {
    id: "ferreira",
    quote:
      "I asked for the construction record expecting a folder. What arrived was every drawing, every certificate, and the mobile number of the joiner who made the stair. My surveyor finished in one visit.",
    name: "Nuno Ferreira",
    context: "Number Nine, Wynstowe Quay, purchased 2024",
  },
  {
    id: "brennan",
    quote:
      "They talked us out of the first plot we wanted, and were right. It cost them a year of work and bought them a client for life.",
    name: "Sarah Brennan",
    context: "Alderleigh Valley, land purchase 2022",
  },
];

export const invitation = {
  eyebrow: "Enquiries",
  title: "Come and see it in bad weather",
  body: "Most people decide about this coast on a second visit, in a different season. We would rather you did. Tell us what you are looking for and we will arrange it — including the houses that are not listed here.",
  action: { label: "Make an enquiry", href: "/contact" },
};
