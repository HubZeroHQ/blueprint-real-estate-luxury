import type { ContentImage, FaqEntry } from "@/types/content";

export const contact = {
  eyebrow: "Enquiries",
  title: "Tell us what you are looking for",
  lead: "Every enquiry is read by one of four people, and answered by the one whose part of the coast it concerns. There is no call centre and no automated reply.",

  hero: {
    src: "/images/about/atelier-window.jpg",
    alt: "A tall quayside window in the Velora atelier, looking out over moored boats in flat morning light.",
  } satisfies ContentImage,

  /** The kinds of enquiry the practice actually receives, in rough order of volume. */
  enquiryTypes: [
    {
      id: "viewing",
      label: "A viewing",
      detail: "A specific residence, ideally seen twice and in different weather.",
    },
    {
      id: "register",
      label: "The register",
      detail:
        "Around half of what we sell is placed privately. Registering is how you hear about it.",
    },
    {
      id: "seasonal",
      label: "A seasonal residence",
      detail: "Weekly lets at Carrowen, Marren and Wynstowe.",
    },
    {
      id: "land",
      label: "Land or a commission",
      detail: "A plot you are considering, or a house you would like built.",
    },
  ],

  /**
   * Honest demonstration.
   *
   * This blueprint has no backend, and a form that pretended otherwise would
   * be dishonest about what it does with what it collects. The enquiry form
   * composes a message in the visitor's own email client instead, and says so
   * plainly before they start filling it in.
   */
  formNotice:
    "This is a demonstration site with no server behind it. Sending an enquiry opens a message in your own email application with the details already written — nothing is submitted to or stored by this website.",

  responseNote:
    "We answer enquiries within one working day, and viewings are usually arranged for the following week.",
};

export const faqs: FaqEntry[] = [
  {
    question: "Can I view a residence that is not listed on the site?",
    answer:
      "Usually, yes. Roughly half of what Velora sells is placed privately and never appears on a listing page. If you tell us what you are looking for — neighbourhood, size, and roughly when you would want to complete — we will tell you what is in progress and when it is likely to be released.",
  },
  {
    question: "How long does a purchase take on the Vellan Coast?",
    answer:
      "Between fourteen and twenty-two weeks from agreed terms to completion. The difference from a typical purchase sits almost entirely in coastal searches, private drainage consents, and confirming access rights on shared tracks. Ordering searches on the first day rather than the fourth week removes most of the delay.",
  },
  {
    question: "Do you build to commission as well as selling completed houses?",
    answer:
      "Yes, on a very limited basis. Velora takes on one or two commissions a year alongside its own programme, and only on sites within the twenty miles of coast the practice works on. Marisa Ellory handles every commission enquiry personally.",
  },
  {
    question: "What is included when I buy a Velora house?",
    answer:
      "The complete construction record: every drawing, specification and commissioning certificate, the maintenance schedule, and the contact details of the trades who carried out the work. It is handed over at completion and reissued at every subsequent resale, so the record stays with the house rather than with an owner.",
  },
  {
    question: "Are the seasonal residences available to buy?",
    answer:
      "Not at present. The Salt Rooms, The Glasshouse at Marren and The Bond Loft are owned by clients who use them for part of the year and let them through Velora for the rest. If ownership changes, everyone on the register hears before the residence is advertised.",
  },
  {
    question: "Can you advise on a plot I am buying through someone else?",
    answer:
      "Yes, and there is no charge for a first look. Rufus Kenward will walk a site or review the consent history informally whether or not Velora is involved in the purchase. It costs us an hour and it occasionally saves a buyer a year.",
  },
];
