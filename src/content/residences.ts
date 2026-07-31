import { reservedResidenceSegments } from "@/config/navigation";
import type { Residence } from "@/types/content";

/**
 * The residences Velora currently represents.
 *
 * Nine is close to the real number a practice completing four to six houses a
 * year would have available at any moment, which is the point: the listing
 * page is short, the empty states are reachable, and the filters have to work
 * on a small set rather than hide behind volume.
 *
 * Every residence, price, address, architect and specification here is
 * fictional.
 */
export const residences: Residence[] = [
  {
    slug: "vellan-house",
    name: "Vellan House",
    subtitle: "A cliff-top house on the western edge of Trevance Head",
    neighbourhood: "trevance-head",
    availability: "for-sale",
    price: 6750000,
    bedrooms: 5,
    bathrooms: 4,
    interiorArea: 612,
    plotArea: 1.4,
    yearCompleted: 2024,
    architect: "Halden & Vey",
    tenure: "Freehold",
    summary:
      "The largest house Velora has built, set on a quarried granite shelf with an uninterrupted western horizon.",
    story: [
      "Vellan House stands on the last level ground before the headland falls away. The shelf it occupies was cut for granite in the 1920s, which meant the house could be set low and long rather than lifted on a plinth — from the coastal path a quarter of a mile north, only the roofline and the chimney mass are visible against the sky.",
      "The plan is arranged around a single north–south wall of local granite, laid dry-jointed by the same yard that supplied the original quarry. Everything that needs shelter sits east of it: the kitchen, the bedrooms, the plant. Everything that wants the view sits west, behind a nine-metre run of oak-framed glazing that can be opened along its full length in summer and shuttered in oak louvres when the weather turns.",
      "It took four years, two of them spent on the approach and the drainage before a single stone was laid. That is longer than the house needed and exactly as long as the site required.",
    ],
    highlights: [
      "Nine-metre opening glazed elevation facing due west",
      "Dry-jointed granite spine wall from the original headland quarry",
      "Sheltered eastern courtyard usable in winter",
      "Twenty-metre lap pool cut into the quarry shelf",
      "Separate two-bedroom guest building",
    ],
    specification: [
      {
        label: "Construction",
        value: "Granite base and spine, cross-laminated timber frame above",
      },
      {
        label: "Glazing",
        value: "Triple-glazed, marine-grade oak frames, full-height to the west",
      },
      {
        label: "Heating",
        value: "Ground-source heat pump, underfloor throughout, wood stove to the snug",
      },
      { label: "Energy rating", value: "EPC A (94)" },
      { label: "Floors", value: "Honed granite at ground level, oiled oak above" },
      { label: "Outbuildings", value: "Guest building, boat store, plant room" },
      { label: "Parking", value: "Covered parking for four, charging installed" },
      { label: "Approach", value: "Private drive of 340 metres from the headland road" },
    ],
    hero: {
      src: "/images/residences/vellan-house-hero.jpg",
      alt: "A long, low cliff-top house of granite and oak-framed glass on a headland at dusk, the Atlantic beyond it.",
    },
    gallery: [
      {
        src: "/images/residences/vellan-house-interior.jpg",
        alt: "The western living room of Vellan House, with a dry-jointed granite wall, oiled oak floor and full-height glazing onto the sea.",
      },
      {
        src: "/images/residences/vellan-house-detail.jpg",
        alt: "A close view of dry-jointed granite meeting an oak window frame, with low evening light raking across the stone.",
      },
      {
        src: "/images/residences/vellan-house-pool.jpg",
        alt: "A twenty-metre lap pool cut into a granite quarry shelf beside the house, level with the horizon.",
      },
    ],
    advisor: "caleb-ashworth",
    featured: true,
  },
  {
    slug: "coreen-ridge",
    name: "Coreen Ridge",
    subtitle: "A sheltered house on the eastern slope of Trevance Head",
    neighbourhood: "trevance-head",
    availability: "for-sale",
    price: 4300000,
    bedrooms: 4,
    bathrooms: 3,
    interiorArea: 468,
    plotArea: 0.9,
    yearCompleted: 2022,
    architect: "Marchmont Studio",
    tenure: "Freehold",
    summary:
      "Trevance without the weather: a courtyard house cut into the headland's calm eastern side.",
    story: [
      "Coreen Ridge answers the objection people raise about the headland. It sits on the eastern slope, out of the prevailing wind entirely, and is arranged around a walled courtyard that stays usable in every month of the year.",
      "The house steps down the slope in three levels, so no room looks into another and the roof of the lowest is a terrace for the one above. The view is across the estuary rather than out to sea — softer, greener, and considerably less dramatic, which is precisely why some buyers prefer it.",
      "It was built for a couple who had spent two winters on the western side of the head and wanted the same coast with the volume turned down.",
    ],
    highlights: [
      "Walled courtyard sheltered from the prevailing south-westerlies",
      "Three stepped levels with terraces formed by the roofs below",
      "Estuary outlook rather than open sea",
      "Studio building with independent access",
    ],
    specification: [
      { label: "Construction", value: "Rendered blockwork with granite facing to the courtyard" },
      { label: "Glazing", value: "Triple-glazed aluminium, oak-lined reveals" },
      { label: "Heating", value: "Air-source heat pump with underfloor distribution" },
      { label: "Energy rating", value: "EPC A (91)" },
      { label: "Floors", value: "Poured lime concrete at ground level, oak above" },
      { label: "Outbuildings", value: "Studio building, garden store" },
      { label: "Parking", value: "Two covered spaces, charging installed" },
    ],
    hero: {
      src: "/images/residences/coreen-ridge-hero.jpg",
      alt: "A stepped courtyard house on a sheltered hillside, rendered walls and granite facing, with an estuary beyond.",
    },
    gallery: [
      {
        src: "/images/residences/coreen-ridge-courtyard.jpg",
        alt: "A walled granite courtyard in morning light, with a single olive tree and a lime concrete floor.",
      },
      {
        src: "/images/residences/coreen-ridge-interior.jpg",
        alt: "An open living space with oak floors and a long horizontal window framing the estuary.",
      },
    ],
    advisor: "caleb-ashworth",
  },
  {
    slug: "the-salt-rooms",
    name: "The Salt Rooms",
    subtitle: "A dune-line house at the western end of Carrowen Bay",
    neighbourhood: "carrowen-bay",
    availability: "seasonal",
    weeklyRate: 12500,
    bedrooms: 4,
    bathrooms: 4,
    interiorArea: 388,
    plotArea: 0.3,
    yearCompleted: 2021,
    architect: "Halden & Vey",
    tenure: "Freehold",
    summary:
      "Four bedrooms directly on the dune line, available by the week from April to October.",
    story: [
      "The Salt Rooms sits behind the first line of marram at the quiet western end of Carrowen, with the sand at the level of its terrace and no road between the two. It is the only house on the bay with that relationship to the beach, and it exists because the plot was already built on in 1968 — nothing new would be permitted there now.",
      "The house is one room deep across its whole width, so every room faces the water and the whole plan is cross-ventilated. That is a deliberately inefficient way to build and the reason the house feels the way it does in August.",
      "It is offered seasonally rather than for sale. The owners use it in spring and at Christmas; the rest of the year it is let by the week through Velora, with the same housekeeping and the same linen the family uses.",
    ],
    highlights: [
      "Terrace at beach level with no road between house and sand",
      "One room deep, so every room faces the bay",
      "Outdoor shower and boot room built for wet returns",
      "Available by the week from April to October",
    ],
    specification: [
      { label: "Construction", value: "Timber frame on piled foundations, larch cladding" },
      { label: "Glazing", value: "Triple-glazed timber, full-height to the bay" },
      { label: "Heating", value: "Air-source heat pump, wood stove to the sitting room" },
      { label: "Energy rating", value: "EPC B (86)" },
      { label: "Floors", value: "Wide-board Douglas fir throughout" },
      { label: "Sleeps", value: "Eight, in four bedrooms" },
      { label: "Season", value: "Weekly lets from April to October" },
    ],
    hero: {
      src: "/images/residences/the-salt-rooms-hero.jpg",
      alt: "A low larch-clad house behind marram grass on a dune line, its terrace level with the sand of a wide bay.",
    },
    gallery: [
      {
        src: "/images/residences/the-salt-rooms-interior.jpg",
        alt: "A pale Douglas fir sitting room, one room deep, with open glazing facing the sea and light from both sides.",
      },
      {
        src: "/images/residences/the-salt-rooms-terrace.jpg",
        alt: "A weathered timber terrace at beach level with marram grass in the foreground and evening light on the water.",
      },
    ],
    advisor: "ines-doray",
  },
  {
    slug: "alderleigh-barn",
    name: "Alderleigh Barn",
    subtitle: "A converted stone barn with three hectares above the estuary",
    neighbourhood: "alderleigh-valley",
    availability: "for-sale",
    price: 2480000,
    bedrooms: 4,
    bathrooms: 3,
    interiorArea: 341,
    plotArea: 3.2,
    yearCompleted: 2020,
    architect: "Velora Workshop",
    tenure: "Freehold",
    summary:
      "An 1840s threshing barn rebuilt as a single volume, with oak woodland on three sides.",
    story: [
      "The barn was derelict when we bought it and had been open to the weather for thirty years. The stone was sound, the roof was not, and the temptation — resisted — was to divide the volume into rooms.",
      "Instead the barn stays as one space, thirty-one metres long and open to the trusses, with the bedrooms and bathrooms contained in a freestanding oak structure that stops well short of the walls and the roof. You can walk all the way around the accommodation without leaving the barn.",
      "Three hectares of paddock and woodland come with it, along with a walled yard, a cart shed, and the obligation — written into the title — to keep the hedgerows laid in the traditional pattern.",
    ],
    highlights: [
      "Thirty-one metre volume left undivided and open to the trusses",
      "Freestanding oak accommodation structure inside the barn",
      "Three hectares of paddock and sessile oak woodland",
      "Walled yard and cart shed, both restored",
    ],
    specification: [
      { label: "Construction", value: "Original rubble stone walls, new oak roof structure" },
      { label: "Glazing", value: "Slim steel-framed, set within the original openings" },
      { label: "Heating", value: "Ground-source heat pump, underfloor throughout" },
      { label: "Energy rating", value: "EPC B (84)" },
      { label: "Floors", value: "Reclaimed stone flags at ground level" },
      { label: "Land", value: "3.2 hectares of paddock and woodland" },
      { label: "Outbuildings", value: "Cart shed, walled yard, workshop" },
    ],
    hero: {
      src: "/images/residences/alderleigh-barn-hero.jpg",
      alt: "A long stone barn with a new oak roof standing in a walled yard, oak woodland rising behind it.",
    },
    gallery: [
      {
        src: "/images/residences/alderleigh-barn-interior.jpg",
        alt: "The undivided interior of a stone barn open to its oak trusses, with a freestanding oak structure standing clear of the walls.",
      },
      {
        src: "/images/residences/alderleigh-barn-land.jpg",
        alt: "Laid hedgerows and paddock in soft valley light, with sessile oak woodland at the boundary.",
      },
    ],
    advisor: "rufus-kenward",
  },
  {
    slug: "penhallow-dune-house",
    name: "Penhallow Dune House",
    subtitle: "The last house on the peninsula, with water on three sides",
    neighbourhood: "penhallow-point",
    availability: "for-sale",
    price: 5200000,
    bedrooms: 4,
    bathrooms: 4,
    interiorArea: 452,
    plotArea: 2.1,
    yearCompleted: 2023,
    architect: "Ridley Keane Architects",
    tenure: "Freehold",
    summary:
      "A low, piled house at the end of the coast road, invisible from the water and private from the land.",
    story: [
      "Penhallow Dune House is the furthest building on the peninsula and the last address on the coast road. Beyond it there is marram, sand, and a mile of dune spine before the point itself.",
      "Dune is a difficult ground to build on and an unforgiving one to build badly on. The house sits on piles driven eleven metres below the mobile sand, and its roof is kept below the crest of the dune behind it, which is why you cannot see it from a boat. The planting is entirely marram, sea holly and burnet rose — species that hold the dune rather than decorate it.",
      "Inside, the plan is a single long spine with rooms opening off it to north and south, so the light changes completely from one side to the other over the course of a day.",
    ],
    highlights: [
      "Roofline held below the dune crest, invisible from the water",
      "Piled eleven metres to stable ground below the mobile sand",
      "Water on three sides and an unbroken western horizon",
      "Two hectares of managed dune, planted with holding species only",
    ],
    specification: [
      { label: "Construction", value: "Piled foundations, timber frame, char-treated larch cladding" },
      { label: "Glazing", value: "Triple-glazed timber with marine-grade ironmongery" },
      { label: "Heating", value: "Air-source heat pump with mechanical ventilation and heat recovery" },
      { label: "Energy rating", value: "EPC A (90)" },
      { label: "Floors", value: "Polished concrete throughout" },
      { label: "Land", value: "2.1 hectares of managed dune" },
      { label: "Access", value: "Private track shared between four houses" },
    ],
    hero: {
      src: "/images/residences/penhallow-dune-house-hero.jpg",
      alt: "A low char-treated timber house set into a dune, its roof below the dune crest, with the Atlantic behind.",
    },
    gallery: [
      {
        src: "/images/residences/penhallow-dune-house-interior.jpg",
        alt: "A long interior spine with polished concrete floors and doors opening to north and south light.",
      },
      {
        src: "/images/residences/penhallow-dune-house-dune.jpg",
        alt: "Marram grass and sea holly on a managed dune at first light, with a low timber roofline just visible.",
      },
    ],
    advisor: "caleb-ashworth",
  },
  {
    slug: "number-nine-wynstowe-quay",
    name: "Number Nine, Wynstowe Quay",
    subtitle: "A bonded warehouse apartment above the working harbour",
    neighbourhood: "wynstowe",
    availability: "for-sale",
    price: 1875000,
    bedrooms: 3,
    bathrooms: 2,
    interiorArea: 214,
    yearCompleted: 2019,
    architect: "Velora Workshop",
    tenure: "Share of freehold",
    summary:
      "Three bedrooms behind twenty-inch granite walls, with the harbour on the doorstep and no car required.",
    story: [
      "Number Nine occupies the top two floors of a bonded warehouse that held wine and spirits in transit until 1974. The walls are twenty inches of granite, the columns are cast iron, and the original cargo openings have been enlarged by exactly one course of stone — reversibly, and with the consent of the conservation officer, who watched.",
      "The apartment is arranged with the living space at the top, under the restored king-post roof, and the bedrooms below where the walls are thickest and the harbour is quietest. It is the only residence Velora represents where the ice plant is audible in summer, which regular buyers of this coast consider a feature.",
      "Everything is within walking distance: the fish market, the school, the surgery, and the boat.",
    ],
    highlights: [
      "Top two floors of an 1860s bonded warehouse",
      "Restored king-post roof over the living space",
      "Cast-iron columns and original granite walls retained",
      "Shops, school and harbour within a five-minute walk",
    ],
    specification: [
      { label: "Construction", value: "Original granite structure, cast-iron columns retained" },
      { label: "Glazing", value: "Slim steel-framed secondary glazing to original openings" },
      { label: "Heating", value: "Air-source heat pump serving the whole building" },
      { label: "Energy rating", value: "EPC C (72)" },
      { label: "Floors", value: "Original pine boards, restored" },
      { label: "Service charge", value: "£3,400 per year, covering the building and quay frontage" },
      { label: "Parking", value: "One allocated space on the quay" },
    ],
    hero: {
      src: "/images/residences/number-nine-wynstowe-quay-hero.jpg",
      alt: "A granite bonded warehouse on a working harbour quay at dawn, with tall restored window openings on its upper floors.",
    },
    gallery: [
      {
        src: "/images/residences/number-nine-wynstowe-quay-interior.jpg",
        alt: "A top-floor living space under a restored king-post roof, with cast-iron columns and pine boards.",
      },
      {
        src: "/images/residences/number-nine-wynstowe-quay-harbour.jpg",
        alt: "The view from a tall warehouse window across moored fishing boats to the harbour wall.",
      },
    ],
    advisor: "ines-doray",
  },
  {
    slug: "the-glasshouse-at-marren",
    name: "The Glasshouse at Marren",
    subtitle: "A restored Victorian glasshouse and garden pavilion in the valley",
    neighbourhood: "alderleigh-valley",
    availability: "seasonal",
    weeklyRate: 8400,
    bedrooms: 3,
    bathrooms: 3,
    interiorArea: 302,
    plotArea: 2.6,
    yearCompleted: 2022,
    architect: "Marchmont Studio",
    tenure: "Freehold",
    summary:
      "A working glasshouse of 1886, rebuilt as a residence around its original vine, and let by the week year-round.",
    story: [
      "Marren's glasshouse was built in 1886 to grow grapes for a house that no longer exists. The vine survived; the glass did not. We rebuilt the structure on its original cast-iron footings, in the original profile, with modern glazing and the vine left exactly where it was.",
      "The accommodation is a masonry pavilion set inside the glass envelope, so the bedrooms and bathrooms are solid and warm while the space around them stays a glasshouse, with the temperature and the smell that implies. In January it is the warmest room on this coast.",
      "It is let by the week throughout the year. The garden is maintained by the same gardener who has looked after it since 1998, and the vine still fruits.",
    ],
    highlights: [
      "Original 1886 cast-iron footings and glasshouse profile",
      "Masonry sleeping pavilion set inside the glass envelope",
      "The original vine, still fruiting, retained in place",
      "Two and a half hectares of walled and woodland garden",
    ],
    specification: [
      { label: "Construction", value: "Restored cast-iron frame, masonry pavilion within" },
      { label: "Glazing", value: "Low-iron double glazing in the original profile" },
      { label: "Heating", value: "Ground-source heat pump with underfloor to the pavilion" },
      { label: "Energy rating", value: "EPC C (69)" },
      { label: "Floors", value: "Original York stone, relaid" },
      { label: "Sleeps", value: "Six, in three bedrooms" },
      { label: "Season", value: "Weekly lets year-round" },
    ],
    hero: {
      src: "/images/residences/the-glasshouse-at-marren-hero.jpg",
      alt: "A restored Victorian glasshouse in a walled garden at dusk, warm light inside its cast-iron frame.",
    },
    gallery: [
      {
        src: "/images/residences/the-glasshouse-at-marren-interior.jpg",
        alt: "The interior of a glasshouse residence with a masonry pavilion inside the glass envelope and an old vine overhead.",
      },
      {
        src: "/images/residences/the-glasshouse-at-marren-garden.jpg",
        alt: "A walled garden in soft valley light, with espaliered fruit against warm brick.",
      },
    ],
    advisor: "ines-doray",
  },
  {
    slug: "the-bond-loft",
    name: "The Bond Loft",
    subtitle: "Two bedrooms on the eastern quay, above Velora's own atelier",
    neighbourhood: "wynstowe",
    availability: "seasonal",
    weeklyRate: 5600,
    bedrooms: 2,
    bathrooms: 2,
    interiorArea: 168,
    yearCompleted: 2018,
    architect: "Velora Workshop",
    tenure: "Share of freehold",
    summary:
      "The smallest residence Velora represents, and the only one you can walk to from the station.",
    story: [
      "The Bond Loft occupies the upper floor of the building that houses Velora's coastal atelier. It was the first conversion the practice completed in Wynstowe and remains the one we send people to when they are trying to decide whether they want this coast at all.",
      "Two bedrooms, one long room facing the harbour, and a roof terrace behind the parapet that nobody can see into. It is deliberately modest — the point of it is the quay outside, not the rooms inside.",
      "Available by the week throughout the year. Guests are welcome to use the atelier's map room downstairs.",
    ],
    highlights: [
      "Directly above Velora's coastal atelier on the eastern quay",
      "Concealed roof terrace behind the original parapet",
      "Walking distance from the harbour, shops and station bus",
      "Available by the week, year-round",
    ],
    specification: [
      { label: "Construction", value: "Original granite warehouse, timber roof structure renewed" },
      { label: "Glazing", value: "Steel-framed to the original quay openings" },
      { label: "Heating", value: "Air-source heat pump serving the whole building" },
      { label: "Energy rating", value: "EPC C (74)" },
      { label: "Floors", value: "Original pine boards, restored" },
      { label: "Sleeps", value: "Four, in two bedrooms" },
      { label: "Season", value: "Weekly lets year-round" },
    ],
    hero: {
      src: "/images/residences/the-bond-loft-hero.jpg",
      alt: "A granite quayside building with steel-framed upper windows and a concealed roof terrace behind its parapet.",
    },
    gallery: [
      {
        src: "/images/residences/the-bond-loft-interior.jpg",
        alt: "A long harbour-facing room with restored pine boards, a plain plastered wall and a steel-framed window.",
      },
      {
        src: "/images/residences/the-bond-loft-terrace.jpg",
        alt: "A small roof terrace behind a granite parapet, looking across harbour rooftops to the water.",
      },
    ],
    advisor: "ines-doray",
  },
  {
    slug: "sennen-fold",
    name: "Sennen Fold",
    subtitle: "A courtyard house behind the dunes at the eastern end of the bay",
    neighbourhood: "carrowen-bay",
    availability: "reserved",
    price: 3950000,
    bedrooms: 4,
    bathrooms: 3,
    interiorArea: 396,
    plotArea: 0.5,
    yearCompleted: 2026,
    architect: "Halden & Vey",
    tenure: "Freehold",
    summary:
      "Completed this spring and reserved before it was announced. Shown here because it is part of the record.",
    story: [
      "Sennen Fold was completed in March and reserved in April, before it appeared on this site. We are leaving it here because a practice that only shows what it can still sell gives a misleading picture of what it builds.",
      "The house folds around a sheltered courtyard set below the dune crest, with the accommodation on two sides and a wall on the third. From the bay you see a hedge and a chimney. From inside, you see nothing but the courtyard and a framed strip of water.",
      "Something similar becomes available roughly once a year. If this is the house you wanted, the sensible step is to speak to us about what is being built rather than what is listed.",
    ],
    highlights: [
      "Courtyard plan set below the dune crest for shelter",
      "Framed sea view from the internal courtyard only",
      "Completed March 2026, reserved April 2026",
      "Comparable houses released roughly once a year",
    ],
    specification: [
      { label: "Construction", value: "Lime-rendered blockwork with a granite base course" },
      { label: "Glazing", value: "Triple-glazed timber, full-height to the courtyard" },
      { label: "Heating", value: "Ground-source heat pump, underfloor throughout" },
      { label: "Energy rating", value: "EPC A (93)" },
      { label: "Floors", value: "Lime concrete at ground level, oak above" },
      { label: "Outbuildings", value: "Boot room, boat and board store" },
      { label: "Parking", value: "Two covered spaces, charging installed" },
    ],
    hero: {
      src: "/images/residences/sennen-fold-hero.jpg",
      alt: "A lime-rendered courtyard house set low behind dunes, its chimney and hedge line visible from the bay.",
    },
    gallery: [
      {
        src: "/images/residences/sennen-fold-courtyard.jpg",
        alt: "A sheltered courtyard with lime-rendered walls, an oak bench and a narrow framed strip of sea beyond.",
      },
      {
        src: "/images/residences/sennen-fold-interior.jpg",
        alt: "A calm interior with lime concrete floors and full-height timber glazing onto a courtyard.",
      },
    ],
    advisor: "ines-doray",
  },
];

/**
 * A static segment always wins over the dynamic one in Next.js routing, so a
 * residence slugged `for-sale` would be unreachable and the collection page
 * would silently shadow it. Asserting at module load turns a subtle routing
 * bug into an immediate, obvious build failure.
 */
for (const residence of residences) {
  if (
    (reservedResidenceSegments as readonly string[]).includes(residence.slug)
  ) {
    throw new Error(
      `Residence slug "${residence.slug}" collides with a reserved /residences segment.`
    );
  }
}
