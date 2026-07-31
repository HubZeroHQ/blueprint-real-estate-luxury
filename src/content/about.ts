import { site } from "@/config/site";
import type { ContentImage } from "@/types/content";

export const about = {
  eyebrow: "The practice",
  title: "We build slowly, in one place, and represent what we build",
  lead: "Velora Properties was founded in 2009 to complete four houses a year rather than four hundred. Seventeen years and forty-one residences later, the model has not changed.",

  hero: {
    src: "/images/about/hero.jpg",
    alt: "The Velora atelier on Wynstowe quay at first light, its shutters open onto the harbour.",
  } satisfies ContentImage,

  story: [
    "The practice began with a disagreement. Marisa Ellory had spent eleven years buying land for a national housebuilder and had concluded that the business was optimised for the wrong thing: for the number of units a site could be made to carry, rather than for whether the buildings would still be wanted in fifty years. Velora was set up to test the opposite proposition on a single stretch of coast.",
    "That stretch is twenty miles long and runs from Trevance Head in the north to Penhallow Point in the south. Everything the practice has built stands within it. Staying in one place has turned out to matter more than any design decision we have made: we know which yards cut which stone, which lanes take a low-loader, which planning officers have seen the argument before, and what happens to a west-facing window after fifteen winters.",
    "Velora is a developer and a broker at the same time. This is unusual, and it creates an obligation rather than an advantage — the person who sells you a house is the person whose practice built it, and who will be here when something needs attention. Roughly half of what we sell never appears on a listing page, because the people who register with us tend to be waiting for something specific.",
  ],

  timeline: [
    {
      year: "2009",
      title: "Founded in Wynstowe",
      detail:
        "Marisa Ellory buys the first plot on Trevance Head and converts a bonded warehouse on the eastern quay into the practice's atelier.",
    },
    {
      year: "2013",
      title: "The first headland house",
      detail:
        "Coreen completes, and Caleb Ashworth joins to run coastal sales. The practice sets its ceiling at six houses a year.",
    },
    {
      year: "2016",
      title: "Private placement begins",
      detail:
        "Ines Doray joins and formalises the register. Within two years, half of all sales are placed without ever being advertised.",
    },
    {
      year: "2019",
      title: "The consent ceiling",
      detail:
        "The last consent on open ground is granted on this coast. Every Velora project since has been a replacement or a conversion.",
    },
    {
      year: "2023",
      title: "Penhallow Point",
      detail:
        "The peninsula's fourth and final house completes, closing a site the practice had held for six years.",
    },
    {
      year: "2026",
      title: "Forty-one residences",
      detail:
        "Vellan House completes on the western shelf at Trevance Head — the largest house the practice has built.",
    },
  ],

  principlesEyebrow: "How we work",
  principles: [
    {
      title: "One site in nine",
      detail:
        "We review around forty-five sites a year and buy five. Most refusals are about drainage, access or ecology season rather than about price.",
    },
    {
      title: "Shelter before glass",
      detail:
        "Every plan starts with where the weather comes from. A house that cannot be opened between November and February has been designed for a photograph.",
    },
    {
      title: "Materials a local trade can repair",
      detail:
        "Granite, oak, lime and glass, sourced within twenty miles wherever the specification allows. No composite cladding, on any project.",
    },
    {
      title: "The record travels with the house",
      detail:
        "Drawings, specifications, certificates, maintenance schedule and the trades who did the work — handed over at completion and again at every resale.",
    },
  ],

  atelier: {
    eyebrow: "The atelier",
    title: "On the eastern quay, above the water",
    body: "The practice works from a bonded warehouse on Wynstowe Quay, where the map room holds every drawing Velora has produced since 2009. Anyone considering this coast is welcome to look through it, whether or not they are buying.",
    image: {
      src: "/images/about/atelier.jpg",
      alt: "A map room lined with flat files and rolled drawings, lit by a tall quayside window.",
    } satisfies ContentImage,
  },

  /**
   * HubZero attribution. Kept in the same understated register as a template
   * credit — present, honest, and not competing with the brand around it.
   */
  provenance: {
    eyebrow: "About this site",
    title: "A HubZero Blueprint demonstration",
    body: [
      site.attribution.note,
      "It is published as a reference implementation of HubZero's Real Estate architecture in the Luxury design language. The engineering, content structure and design system are intended to be reused; the company they describe is not real and no enquiry made through this site reaches anyone.",
    ],
    action: { label: "HubZero", href: site.author.url },
  },
};
