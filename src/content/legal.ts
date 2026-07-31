import { site } from "@/config/site";

export interface LegalSection {
  title: string;
  body: string[];
  list?: string[];
}

export interface LegalDocument {
  title: string;
  description: string;
  /** ISO 8601, rendered with the site's single date format. */
  updated: string;
  intro: string[];
  sections: LegalSection[];
}

const { registeredName, registeredOffice, registrationNumber } =
  site.legalEntity;

export const privacy: LegalDocument = {
  title: "Privacy",
  description:
    "How Velora Properties handles the information you share when you make an enquiry, register your requirements, or arrange a viewing.",
  updated: "2026-04-14",
  intro: [
    `${registeredName} (“Velora”, “we”, “us”) is the controller of the personal information described in this notice. We are registered in England under company number ${registrationNumber}, at ${registeredOffice}.`,
    "This notice explains what we collect, why, how long we keep it, and what you can ask us to do with it. It is written to be read rather than to be defended, and we would rather answer a question than have you take our word for it.",
  ],
  sections: [
    {
      title: "What we collect",
      body: [
        "We collect only what an enquiry or a transaction actually requires. In practice that means:",
      ],
      list: [
        "Your name, email address and telephone number, when you contact us",
        "What you are looking for: neighbourhood, size, budget range and timing",
        "Your position as a buyer, where you choose to share it, so we know what we can offer you",
        "Correspondence between us, retained so that whoever answers you next has the context",
        "Identity and source-of-funds documentation, where a transaction proceeds and the law requires it",
      ],
    },
    {
      title: "Why we hold it",
      body: [
        "To answer your enquiry, to tell you about residences that match what you have asked for, and — where a purchase or a letting proceeds — to meet our obligations under anti-money-laundering and estate agency legislation.",
        "We do not build profiles, we do not infer anything about you from your browsing, and we do not sell or share your details with third-party marketers. Ever.",
      ],
    },
    {
      title: "The register",
      body: [
        "If you ask to join our register, we keep your requirements on file so that we can contact you when something matching them is about to be released. You can ask to be removed at any time by replying to any message we send, or by writing to the address above, and removal takes effect the same working day.",
      ],
    },
    {
      title: "How long we keep it",
      body: [
        "Enquiries that do not lead anywhere are deleted after twenty-four months. Register entries are kept until you ask us to remove them, and we write to confirm you still want to be on it every two years. Transaction records are kept for six years, which is the period the relevant legislation requires.",
      ],
    },
    {
      title: "Who else sees it",
      body: [
        "Only the people who need to: our own advisors, the conveyancer acting on a transaction, and the identity-verification provider we are legally required to use. Each is bound by its own confidentiality obligations. We do not transfer personal information outside the United Kingdom.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "You can ask us for a copy of what we hold, ask us to correct it, ask us to delete it, or object to us using it. Write to us and we will respond within one month, usually much sooner. If you are not satisfied with our answer, you are entitled to complain to the Information Commissioner's Office.",
      ],
    },
    {
      title: "Cookies",
      body: [
        "This website sets no cookies and runs no analytics, advertising or tracking scripts of any kind. Nothing about your visit is recorded, and there is consequently nothing for you to consent to or opt out of.",
      ],
    },
    {
      title: "About this site",
      body: [
        site.attribution.note,
        "Because there is no server behind it, no enquiry made through this website is transmitted, received or stored anywhere. The enquiry form composes a message in your own email application and does nothing else.",
      ],
    },
  ],
};

export const terms: LegalDocument = {
  title: "Terms",
  description:
    "The terms on which Velora Properties publishes this website, and the basis on which the information it contains is provided.",
  updated: "2026-04-14",
  intro: [
    `This website is published by ${registeredName}, registered in England under company number ${registrationNumber}, at ${registeredOffice}.`,
    "By using the site you accept the terms below. They are short, because the site does very little: it publishes information about residences and invites you to get in touch.",
  ],
  sections: [
    {
      title: "Information about residences",
      body: [
        "Descriptions, measurements, specifications and images are prepared in good faith as a general guide. They are not, and do not form part of, any offer or contract. Measurements are approximate and given in metric units; areas describe internal floor area unless stated otherwise.",
        "Nothing on this site constitutes a representation of fact or a warranty as to the condition of any residence. Anyone proceeding to a transaction should rely on their own survey, searches and legal advice.",
      ],
    },
    {
      title: "Prices and availability",
      body: [
        "Guide prices are quoted in pounds sterling and exclude stamp duty, legal fees, survey costs and any other expense of a purchase. Weekly rates for seasonal residences exclude any deposit and are subject to availability at the time of booking.",
        "Availability changes. A residence shown as available may be reserved, and a residence shown as reserved may return to the market. We update this site as changes occur but cannot guarantee it is correct at the moment you read it.",
      ],
    },
    {
      title: "The Journal",
      body: [
        "Articles published in the Journal are general commentary, written on the date shown. They are not financial, legal, tax or investment advice, and should not be relied on as a substitute for advice about your own circumstances. Market conditions change; we do not revise past articles to reflect that.",
      ],
    },
    {
      title: "Intellectual property",
      body: [
        `The text, photography, drawings and design of this site belong to ${registeredName} or are used with permission. You may read, print and share pages for your own non-commercial use. You may not reproduce them commercially, or use them to train an automated system, without our written agreement.`,
      ],
    },
    {
      title: "Links to other sites",
      body: [
        "Where this site links elsewhere, we do so because we think it is useful. We do not control those sites and are not responsible for their content or their handling of your information.",
      ],
    },
    {
      title: "Liability",
      body: [
        "We take reasonable care over what we publish here, but we do not accept liability for loss arising from reliance on it, except where liability cannot lawfully be excluded — which includes liability for death or personal injury caused by negligence, and for fraud.",
      ],
    },
    {
      title: "Governing law",
      body: [
        "These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from them.",
      ],
    },
    {
      title: "About this site",
      body: [
        site.attribution.note,
        "No residence described here exists, no price quoted is real, and no enquiry made through this site reaches anyone. The terms above are published as part of a complete reference implementation, not as an operative agreement.",
      ],
    },
  ],
};
