import type { Advisor } from "@/types/content";

/**
 * The four people who answer enquiries.
 *
 * A practice this size does not have a call centre, so the site names who
 * will pick up. Each residence is represented by one advisor, and that
 * advisor's direct line is the number shown on it — the enquiry route a
 * visitor is offered is the one that actually exists.
 *
 * Every person here is fictional. Telephone numbers are drawn from the
 * ranges reserved for fictional use.
 */
export const advisors: Advisor[] = [
  {
    slug: "marisa-ellory",
    name: "Marisa Ellory",
    role: "Founding partner",
    focus: "Land, commissions and the practice's building programme",
    joined: 2009,
    email: "marisa.ellory@velora.properties",
    phone: "+44 20 7946 0117",
    bio: [
      "Marisa founded Velora in 2009 after eleven years buying land for a national housebuilder and concluding that the business was optimising for the wrong thing. The practice was set up to complete four houses a year rather than four hundred, and has never exceeded six.",
      "Most of what Marisa does now happens before a house exists: assessing a plot, testing what it will actually permit, and deciding whether the site deserves a building at all. Roughly one site in nine that Velora reviews is bought.",
      "Marisa reads every enquiry that arrives about land or a commission, and answers them personally.",
    ],
    neighbourhoods: ["trevance-head", "alderleigh-valley", "penhallow-point"],
    portrait: {
      src: "/images/advisors/marisa-ellory.jpg",
      alt: "Marisa Ellory, founding partner at Velora Properties, photographed in natural window light against a plain stone wall.",
    },
  },
  {
    slug: "caleb-ashworth",
    name: "Caleb Ashworth",
    role: "Partner, Vellan Coast",
    focus: "Trevance Head, Penhallow Point and coastal sales",
    joined: 2013,
    email: "caleb.ashworth@velora.properties",
    phone: "+44 1632 960 121",
    bio: [
      "Caleb has lived on this coast since childhood and has sold on it since 2013. The headland houses and the peninsula are both his, which means he has walked every one of them in a February gale as well as in August.",
      "He is the person to speak to about how a specific house behaves — where the weather actually hits it, which rooms hold their heat, what the road is like when the swell is up. Buyers tend to find that conversation more useful than a floor plan.",
      "Caleb runs viewings on the coast personally and will not delegate a first viewing.",
    ],
    neighbourhoods: ["trevance-head", "penhallow-point", "carrowen-bay"],
    portrait: {
      src: "/images/advisors/caleb-ashworth.jpg",
      alt: "Caleb Ashworth, partner for the Vellan Coast at Velora Properties, photographed outdoors in overcast coastal light.",
    },
  },
  {
    slug: "ines-doray",
    name: "Ines Doray",
    role: "Director, private sales",
    focus: "Carrowen Bay, Wynstowe and seasonal residences",
    joined: 2016,
    email: "ines.doray@velora.properties",
    phone: "+44 20 7946 0119",
    bio: [
      "Ines joined from a London practice where the shortest transaction took nine months, and brought the habit of preparing a sale properly before it is announced. Around half of what Velora sells is placed privately, without ever appearing on a listing page.",
      "Ines handles the bay, the harbour apartments and the whole seasonal programme. If a residence is let for part of the year and sold in another, she is the one holding both threads.",
      "Enquiries about a private release or a seasonal let reach Ines directly.",
    ],
    neighbourhoods: ["carrowen-bay", "wynstowe"],
    portrait: {
      src: "/images/advisors/ines-doray.jpg",
      alt: "Ines Doray, director of private sales at Velora Properties, photographed in soft daylight beside a tall window.",
    },
  },
  {
    slug: "rufus-kenward",
    name: "Rufus Kenward",
    role: "Director, land and investment",
    focus: "Estuary land, the Alderleigh Valley and long-hold buyers",
    joined: 2018,
    email: "rufus.kenward@velora.properties",
    phone: "+44 1632 960 124",
    bio: [
      "Rufus spent nine years valuing agricultural and development land before moving to the coast, and still approaches a house the way he approached a field: what it costs to hold, what it costs to put right, and what it is worth to the person after you.",
      "The valley conversions and every plot Velora sells without a building on it are his. He writes the practice's market notes, which are deliberately unexciting and occasionally advise against buying.",
      "Rufus is the right first call for a purchase that is primarily an investment.",
    ],
    neighbourhoods: ["alderleigh-valley", "wynstowe"],
    portrait: {
      src: "/images/advisors/rufus-kenward.jpg",
      alt: "Rufus Kenward, director of land and investment at Velora Properties, photographed against a bare plastered wall.",
    },
  },
];
