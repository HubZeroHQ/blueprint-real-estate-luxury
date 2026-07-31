import type { Neighbourhood } from "@/types/content";

/**
 * The five stretches of the Vellan Coast that Velora builds on.
 *
 * Location pages carry most of the practice's organic visibility, so each one
 * is written to answer what a buyer actually wants to know about living
 * there — light, weather, access, and what the place is like in February —
 * rather than to repeat the residences already listed against it.
 *
 * The Vellan Coast is fictional, as is everything described here.
 */
export const neighbourhoods: Neighbourhood[] = [
  {
    slug: "trevance-head",
    name: "Trevance Head",
    position: "The northern headland",
    summary:
      "A granite headland with the longest western light on the coast, and the most exposed weather to go with it.",
    story: [
      "Trevance Head is the first land the Atlantic meets for two hundred miles, and the houses built on it are shaped by that fact more than by any brief we have written. The headland runs roughly north to south, which gives its western edge an unbroken evening light from March until October, and its eastern slope a sheltered, almost inland calm.",
      "The land was quarried for granite until 1931. What that left behind is a series of flat, level shelves cut into the hillside — the reason the head can carry substantial houses without terracing, and the reason the local stone in every wall here matches the ground it stands on.",
      "It is not a soft place. Winter storms come in from the south-west and the road to the point is closed perhaps three days a year. Buyers who fall for Trevance in July should walk it again in January before they commit; the ones who still want it tend to stay for decades.",
    ],
    character: [
      "Western light until late in the evening from spring through autumn",
      "Exposed weather from the south-west between November and February",
      "Granite shelves that allow level building without terracing",
      "Twelve houses in total along the headland road",
    ],
    connections: [
      { label: "Wynstowe harbour", value: "14 minutes by road" },
      { label: "Trevance Parkway station", value: "22 minutes by road" },
      { label: "London by rail", value: "4 hours 20 minutes" },
      { label: "Coastal path", value: "Direct access from the headland road" },
    ],
    hero: {
      src: "/images/neighbourhoods/trevance-head.jpg",
      alt: "A granite headland falling to the Atlantic in low evening light, with a level shelf of cut stone near the cliff edge.",
    },
  },
  {
    slug: "carrowen-bay",
    name: "Carrowen Bay",
    position: "The sheltered bay",
    summary:
      "Two miles of south-facing sand, warm water by British standards, and the calmest building conditions on the coast.",
    story: [
      "Carrowen faces almost due south, which is unusual on this stretch and explains most of what the bay is like. The prevailing weather passes behind it. The sand warms early. The water in the shallows at the eastern end is measurably warmer than anywhere else we work, and the bay is swimmable from May.",
      "The village behind the dunes has grown slowly and has resisted the obvious temptations. There is a bakery, a chandlery that also sells groceries, a sailing club that has been in the same building since 1954, and no development along the beach itself — the dune line is protected and will stay that way.",
      "For families, Carrowen is the straightforward answer on this coast. The bay is safe, the walk to the village is flat, and the houses can be left closed for a month in winter without anything happening to them.",
    ],
    character: [
      "South-facing, with the prevailing weather passing behind the bay",
      "Two miles of sand, swimmable from May to late September",
      "A protected dune line with no building between village and beach",
      "A working sailing club and a village that stays open in winter",
    ],
    connections: [
      { label: "Wynstowe harbour", value: "9 minutes by road" },
      { label: "Trevance Parkway station", value: "26 minutes by road" },
      { label: "Village and sailing club", value: "6 minutes on foot" },
      { label: "London by rail", value: "4 hours 20 minutes" },
    ],
    hero: {
      src: "/images/neighbourhoods/carrowen-bay.jpg",
      alt: "A wide south-facing sand bay at low tide, with protected dunes and a low village roofline behind them.",
    },
  },
  {
    slug: "wynstowe",
    name: "Wynstowe",
    position: "The working harbour",
    summary:
      "A harbour town that still lands fish, with a restored bonded quarter and the only genuinely urban addresses on the coast.",
    story: [
      "Wynstowe is a working town before it is anything else. Eleven boats still land here, the ice plant runs through the night in summer, and the harbour wall is repaired every spring whether or not the season has been kind. That working character is the reason the town has aged well while others on this coast have been hollowed out by second homes.",
      "The bonded quarter along the eastern quay held wine and spirits in transit until the 1970s. Its warehouses have twenty-inch granite walls, cast-iron columns, and window openings sized for cargo rather than for views — which turns out to make superb apartments once the openings are carefully, and reversibly, enlarged.",
      "Velora's own atelier is on this quay. It is the only part of the coast where you can live without a car, and the only part where you can buy a newspaper at seven in the morning in February.",
    ],
    character: [
      "A working fishing harbour, not a restored one",
      "Granite bonded warehouses converted to apartments on the eastern quay",
      "Shops, a school and a doctor's surgery within walking distance",
      "The only addresses on the coast that do not need a car",
    ],
    connections: [
      { label: "Trevance Parkway station", value: "18 minutes by road" },
      { label: "Carrowen Bay", value: "9 minutes by road" },
      { label: "Harbour and shops", value: "On the doorstep" },
      { label: "London by rail", value: "4 hours 15 minutes" },
    ],
    hero: {
      src: "/images/neighbourhoods/wynstowe.jpg",
      alt: "A granite harbour quay at first light with moored fishing boats and tall bonded warehouses behind.",
    },
  },
  {
    slug: "alderleigh-valley",
    name: "Alderleigh Valley",
    position: "Inland, above the estuary",
    summary:
      "Oak woodland and old farmland four miles from the sea, where the light is softer and the land comes in acres rather than metres.",
    story: [
      "The Alderleigh runs down to the estuary through sessile oak that has never been cleared. It is four miles from the open coast and feels considerably further: no salt on the windows, no wind to speak of, and a soft, filtered light that photographers on the coast come inland to find.",
      "The valley was farmed in small holdings until the 1960s, which left a pattern of stone barns, walled yards and narrow lanes that is now protected. Almost everything Velora has built here is a conversion or a replacement on an existing footprint. Nothing new is permitted on open ground, and we would not want it to be.",
      "Alderleigh suits buyers who want land. A house here comes with two to five hectares as a matter of course, and the estuary is close enough that a tender kept at Wynstowe is a fifteen-minute drive rather than a project.",
    ],
    character: [
      "Sheltered from salt and wind, with soft filtered light year-round",
      "Two to five hectares with most houses",
      "Stone barns and walled yards under conservation protection",
      "Fifteen minutes from the harbour, four miles from open coast",
    ],
    connections: [
      { label: "Wynstowe harbour", value: "15 minutes by road" },
      { label: "Trevance Parkway station", value: "20 minutes by road" },
      { label: "Estuary slipway", value: "7 minutes by road" },
      { label: "London by rail", value: "4 hours 15 minutes" },
    ],
    hero: {
      src: "/images/neighbourhoods/alderleigh-valley.jpg",
      alt: "Sessile oak woodland above an estuary in soft morning light, with a stone barn among the trees.",
    },
  },
  {
    slug: "penhallow-point",
    name: "Penhallow Point",
    position: "The far peninsula",
    summary:
      "A dune peninsula at the southern end of the coast, with four houses on it and no through road.",
    story: [
      "Penhallow is the end of the coast road. The peninsula runs a mile and a half into the Atlantic on a spine of marram-held dune, and the track that serves it belongs to the four houses that share it. There is nothing beyond them.",
      "Building on dune is a discipline. Foundations are piled well below the mobile sand, roofs are kept low against the wind, and planting is restricted to species that hold the dune rather than decorate it. The result is a group of houses that are almost invisible from the water and entirely private from the land.",
      "The point is the quietest address Velora represents, and the least convenient. Groceries are a twenty-five-minute drive. In exchange you get a horizon on three sides, and the only stretch of this coast where you can walk for an hour in August without meeting anyone.",
    ],
    character: [
      "Four houses sharing a private track, with no through road",
      "Water on three sides and an uninterrupted western horizon",
      "Piled foundations and low rooflines, as dune building requires",
      "Twenty-five minutes from the nearest shop",
    ],
    connections: [
      { label: "Wynstowe harbour", value: "25 minutes by road" },
      { label: "Trevance Parkway station", value: "38 minutes by road" },
      { label: "Carrowen Bay", value: "19 minutes by road" },
      { label: "London by rail", value: "4 hours 20 minutes" },
    ],
    hero: {
      src: "/images/neighbourhoods/penhallow-point.jpg",
      alt: "A low dune peninsula reaching into the Atlantic, held by marram grass, with a single low roofline just visible.",
    },
  },
];
