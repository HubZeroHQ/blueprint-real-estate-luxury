import type { Article } from "@/types/content";

/**
 * The Journal.
 *
 * Educational content is what makes a small portfolio findable: a practice
 * with nine residences cannot compete on listing volume, so it competes on
 * being the most useful thing written about this coast. Each article answers
 * a question a buyer, seller or investor actually asks, and links back to the
 * neighbourhoods and residences it refers to.
 *
 * All content is fictional.
 */
export const articles: Article[] = [
  {
    slug: "what-the-vellan-coast-asks-of-a-house",
    title: "What the Vellan Coast asks of a house",
    excerpt:
      "Salt, wind and light are not design themes here. They are loads, and they decide most of what a building on this coast is allowed to be.",
    category: "Architecture",
    publishedAt: "2026-06-18",
    readingMinutes: 6,
    author: "marisa-ellory",
    hero: {
      src: "/images/journal/what-the-vellan-coast-asks-of-a-house.jpg",
      alt: "Salt-weathered oak and granite detailing on a coastal house, photographed in flat overcast light.",
    },
    body: [
      {
        type: "paragraph",
        text: "Every brief we receive for this coast describes light. Very few describe wind, and none has ever described chloride. That is understandable — nobody falls in love with a place in February — but it means the first conversation we have with most clients is about the things the site will insist on regardless of what anyone wants.",
      },
      { type: "heading", text: "Salt is a material decision, not a maintenance one" },
      {
        type: "paragraph",
        text: "Airborne chloride on an exposed western elevation here is high enough that standard stainless fixings will bleed within four winters. We specify marine-grade fixings throughout, not only where they are visible, because the ones that fail first are always the ones nobody can reach. It adds a little under two per cent to the cost of a house and removes an entire category of future work.",
      },
      {
        type: "paragraph",
        text: "The same logic applies to timber. Larch and Douglas fir silver honestly and can be left alone. Painted softwood on a western elevation is a commitment to repaint every third year for as long as the building stands, and we will say so before anyone signs a drawing.",
      },
      { type: "heading", text: "Wind decides the plan before the architect does" },
      {
        type: "paragraph",
        text: "The prevailing south-westerly here is not remarkable in speed. What matters is that it is constant, and that it carries water horizontally for weeks at a time. A house that puts its main opening on the south-west will be shut for a third of the year. A house that puts a wall there and opens west or south-east instead can be used in every month.",
      },
      {
        type: "list",
        items: [
          "Shelter first, view second: a courtyard or a spine wall bought before the glass",
          "Roof overhangs kept short, because long ones become sails",
          "Openings that shutter rather than openings that are simply large",
          "Drainage designed for horizontal rain, not vertical rain",
        ],
      },
      { type: "heading", text: "Light is the reward, and it is worth the constraints" },
      {
        type: "paragraph",
        text: "What this coast gives back is an evening light from March to October that is genuinely difficult to find elsewhere in the country, and a winter light that is low, long and quite unlike summer. A house designed for one and not the other is only half built. We ask clients to visit a site at least twice, in different seasons, before we draw anything.",
      },
      {
        type: "quote",
        text: "The houses that age well here are the ones that gave something up early. The ones that gave up nothing are the ones we are asked to repair.",
        attribution: "Marisa Ellory",
      },
    ],
  },
  {
    slug: "buying-on-the-vellan-coast",
    title: "Buying on the Vellan Coast: how the process actually runs",
    excerpt:
      "From first viewing to keys, with the three stages that take longer here than buyers expect and the one that takes less.",
    category: "Buying",
    publishedAt: "2026-05-07",
    readingMinutes: 8,
    author: "ines-doray",
    hero: {
      src: "/images/journal/buying-on-the-vellan-coast.jpg",
      alt: "A quiet study table with a survey drawing, a set of keys and a coffee cup in soft daylight.",
    },
    body: [
      {
        type: "paragraph",
        text: "A purchase on this coast takes between fourteen and twenty-two weeks from agreed terms to completion. That is longer than the national average, and almost all of the difference sits in three specific places. Knowing where they are is the difference between a calm purchase and an anxious one.",
      },
      { type: "heading", text: "Before you view" },
      {
        type: "paragraph",
        text: "We ask every buyer to confirm their position before a first viewing — not as a filter, but because half of what we sell is placed privately and we need to know who to call. A position is simply: what you are buying with, whether anything needs to sell first, and when you would want to complete.",
      },
      { type: "heading", text: "The three stages that take time" },
      {
        type: "list",
        items: [
          "Coastal searches. Erosion, flood and cliff-stability searches take four to six weeks here rather than the two you may be used to. Order them on day one.",
          "Private drainage. Most houses outside Wynstowe are not on mains drainage. A treatment plant needs a discharge consent, and consents transfer slowly.",
          "Access and rights of way. Shared tracks are the norm on the headland and the point. Confirming who maintains what, and in what share, is often the longest single item.",
        ],
      },
      { type: "heading", text: "The stage that takes less" },
      {
        type: "paragraph",
        text: "Survey. Every residence Velora represents was either built or rebuilt by us, and comes with the full construction record: drawings, specifications, test certificates, and the contact details of the trades who did the work. Surveyors on this coast tend to finish a Velora house in a single visit.",
      },
      { type: "heading", text: "Costs to budget for beyond the price" },
      {
        type: "list",
        items: [
          "Stamp duty at the prevailing rate, including any additional-property surcharge",
          "Legal fees, typically £3,500 to £6,000 on a purchase at this level",
          "Coastal and environmental searches, around £900",
          "Building survey, £1,400 to £2,600 depending on size",
        ],
      },
      {
        type: "paragraph",
        text: "If you would like the process walked through against a specific residence, that is what a first conversation with us is for. It is not a sales call and there is no obligation attached to it.",
      },
    ],
  },
  {
    slug: "the-2026-vellan-coast-market",
    title: "The 2026 market: less supply, slower decisions, steadier prices",
    excerpt:
      "Nine houses changed hands above two million on this coast in the first half of the year. Here is what that number does and does not tell you.",
    category: "Market",
    publishedAt: "2026-03-24",
    readingMinutes: 7,
    author: "rufus-kenward",
    hero: {
      src: "/images/journal/the-2026-vellan-coast-market.jpg",
      alt: "A wide view of a coastline in flat winter light, headland and estuary receding into haze.",
    },
    body: [
      {
        type: "paragraph",
        text: "Market notes about small coastal markets are usually worthless, because the sample is too small to say anything. Nine transactions is not a trend. What nine transactions can tell you is what buyers and sellers currently believe, and this year those beliefs have moved in an unusually clear direction.",
      },
      { type: "heading", text: "Supply is the binding constraint" },
      {
        type: "paragraph",
        text: "Between them, the four practices building on this coast will complete perhaps eleven houses this year. Planning consent on open ground has not been granted here since 2019, so almost everything new is a replacement or a conversion on an existing footprint. That ceiling is structural, not cyclical, and it is the single most important fact about this market.",
      },
      { type: "heading", text: "Decisions have slowed, and offers have not" },
      {
        type: "paragraph",
        text: "The average time from first viewing to offer has moved from five weeks to eleven over three years. Buyers are visiting twice, and often in different seasons, before they commit. The offers themselves, when they arrive, are close to asking — within three per cent on seven of the nine transactions we have visibility of.",
      },
      { type: "heading", text: "What we would tell a seller" },
      {
        type: "list",
        items: [
          "Prepare before announcing. A house that appears with a complete construction record sells materially faster than one that does not.",
          "Do not price against a headline. The coast's headline sales are headland houses; a valley conversion priced against one will sit.",
          "Expect a second viewing in different weather, and be glad of it. Buyers who see the worst of a house and still want it do not renegotiate.",
        ],
      },
      { type: "heading", text: "What we would tell a buyer" },
      {
        type: "paragraph",
        text: "There is no urgency premium worth paying in this market, and there is no reward for speed. There is, however, a real cost to not being registered: private placements accounted for four of the nine sales, and none of those four was ever advertised.",
      },
      {
        type: "quote",
        text: "A market with eleven completions a year does not need a forecast. It needs patience and a list of who is building what.",
        attribution: "Rufus Kenward",
      },
    ],
  },
  {
    slug: "selling-a-designed-house",
    title: "Selling a designed house without losing what makes it worth buying",
    excerpt:
      "Architecturally specific houses reward a specific kind of sale. Most of the value is won or lost before the first photograph.",
    category: "Selling",
    publishedAt: "2026-02-11",
    readingMinutes: 6,
    author: "ines-doray",
    hero: {
      src: "/images/journal/selling-a-designed-house.jpg",
      alt: "An empty, carefully composed room in early morning light, with a single chair and a long window.",
    },
    body: [
      {
        type: "paragraph",
        text: "A house built to a brief has a smaller natural audience than a house built to a market. That is not a weakness — it is the reason it is worth what it is worth — but it does mean that selling it well is a different exercise from selling a comparable volume of accommodation nearby.",
      },
      { type: "heading", text: "Assemble the record before anything else" },
      {
        type: "paragraph",
        text: "Drawings, specifications, commissioning certificates, warranties, the maintenance history, and the names of the trades. Buyers at this level are not asking whether the roof leaks; they are asking whether the house was thought about. A complete record answers that in an afternoon.",
      },
      { type: "heading", text: "Photograph the house it is, not the house it resembles" },
      {
        type: "paragraph",
        text: "We shoot on this coast twice for every sale: once in the best light the house was designed for, and once in ordinary weather. The second set is the one that converts. A buyer who has already seen a house look unremarkable and still wants to visit is a buyer who will complete.",
      },
      { type: "heading", text: "Resist the empty-house instinct" },
      {
        type: "list",
        items: [
          "Leave the furniture that was designed for the room, and remove the rest",
          "Do not repaint a considered colour to something safer",
          "Fix what is broken; change nothing that is merely specific",
          "Keep the garden as it is planted, particularly on dune and cliff",
        ],
      },
      {
        type: "paragraph",
        text: "The buyer for a specific house is looking for exactly that house. Sanding the specificity off it does not widen the audience; it simply makes the house harder to recognise.",
      },
    ],
  },
  {
    slug: "why-we-build-in-granite-oak-and-glass",
    title: "Why we build in granite, oak and glass, and very little else",
    excerpt:
      "A short palette is not an aesthetic position. It is what happens when you ask which materials will still be worth having in eighty years.",
    category: "Architecture",
    publishedAt: "2025-11-19",
    readingMinutes: 5,
    author: "marisa-ellory",
    hero: {
      src: "/images/journal/why-we-build-in-granite-oak-and-glass.jpg",
      alt: "A material study: dry-jointed granite, oiled oak and a pane of glass meeting in raking light.",
    },
    body: [
      {
        type: "paragraph",
        text: "Every Velora house is built from more or less the same three materials. This is occasionally read as a house style. It is really an answer to a narrower question: which materials on this coast improve rather than degrade, and can be repaired by someone local in thirty years' time?",
      },
      { type: "heading", text: "Granite, because the ground is granite" },
      {
        type: "paragraph",
        text: "The stone in the headland walls came out of the headland. It weathers at the same rate as everything around it, it can be re-laid rather than replaced, and the two yards that still cut it are within twenty miles. A house faced in imported stone looks correct for about a decade and then stops matching its own landscape.",
      },
      { type: "heading", text: "Oak, because it fails visibly" },
      {
        type: "paragraph",
        text: "Oak silvers, moves, and tells you what it is doing. That is a considerable virtue in a building material. Composite systems fail invisibly and then all at once, and cannot be repaired by anyone without the original supplier.",
      },
      { type: "heading", text: "Glass, sparingly" },
      {
        type: "paragraph",
        text: "The glass is the expensive part and the part most often overdone. We size openings against the shelter available rather than against the view, which is why our western elevations tend to be large and our south-western ones tend not to exist.",
      },
      {
        type: "list",
        items: [
          "Materials sourced within twenty miles wherever the specification allows",
          "No composite cladding, on any elevation, on any project",
          "Every component specified so a local trade can repair it",
          "A written maintenance schedule handed over with every house",
        ],
      },
    ],
  },
  {
    slug: "coastal-land-what-to-check-before-you-buy-a-plot",
    title: "Coastal land: eight things to check before you buy a plot",
    excerpt:
      "Most plots that reach the open market on this coast have already been rejected by someone who knew what to look for. This is what they looked at.",
    category: "Land",
    publishedAt: "2025-09-30",
    readingMinutes: 9,
    author: "rufus-kenward",
    hero: {
      src: "/images/journal/coastal-land-what-to-check.jpg",
      alt: "An unbuilt coastal plot marked with survey pegs, rough grass and a distant headland in flat light.",
    },
    body: [
      {
        type: "paragraph",
        text: "Velora reviews roughly forty-five sites a year and buys five. The eight checks below are, in order, where the other forty fall down. None of them requires a professional to run a first pass.",
      },
      {
        type: "list",
        items: [
          "Consent history. A refusal on the site within the last ten years is the single strongest predictor of another refusal. Ask for the full history, not the current position.",
          "Cliff and dune stability. Commission a specific assessment. A general survey will not tell you what the ground does in fifty years, and lenders increasingly ask.",
          "Access rights in writing. A track used for forty years is not the same as a right to use it, and it is not the same as a right to bring plant along it.",
          "Drainage. If there is no mains connection, establish where a treatment plant can discharge before you agree a price. Some plots have no lawful answer.",
          "Water and power. A supply four hundred metres away can cost more to bring in than the plot costs to buy.",
          "Designations. Heritage coast, conservation area, protected habitat and scheduled monument all behave differently, and two of them are effectively absolute.",
          "Ecology season. Surveys for protected species can only be carried out in certain months. Buying in October can mean waiting until May to know anything.",
          "What the neighbours already have. On a shared track or a small headland, the consents already granted set the precedent you will be measured against.",
        ],
      },
      { type: "heading", text: "The one that catches people" },
      {
        type: "paragraph",
        text: "Ecology season. A plot bought in autumn with the intention of applying in spring routinely loses a full year, because the bat and breeding-bird surveys required to support the application cannot be started until the season opens. Build that year into the price you offer, or into the year you expect to start.",
      },
      {
        type: "paragraph",
        text: "We are glad to look over a plot informally for anyone considering one on this coast, whether or not we are involved in the purchase. It costs us an hour and occasionally saves someone a great deal more than that.",
      },
    ],
  },
];
