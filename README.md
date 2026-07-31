# Blueprint — Real Estate / Luxury

A HubZero Focused Blueprint pairing the **Real Estate** architecture with the **Luxury** design language.

It is demonstrated through **Velora Properties**, a small coastal residential developer that designs, builds and represents four to six houses a year on the Vellan Coast.

> [!IMPORTANT]
> **This repository is a HubZero Blueprint, and the business it depicts does not exist.**
>
> Velora Properties is fictional. Every residence, person, price, testimonial, office, registration number and location in this repository is invented, and the Vellan Coast is a fictional stretch of coastline in south-west England. Telephone numbers are drawn from the Ofcom ranges reserved for fictional use. Nothing here is scraped, copied or adapted from a real organisation, person or place, and no enquiry made through this site reaches anyone.

---

## What this blueprint demonstrates

* A property portfolio organised by **transaction type** (for sale, seasonal) and by **location**, with filtering and a designed empty state.
* **Neighbourhood guides** and **advisor profiles** that qualify a listing rather than merely surrounding it.
* An editorial **journal** for market notes, buying guides and material studies.
* A **signature 3D sequence** — one residence circled by a scroll-driven camera — with a complete static equivalent for reduced motion and lower-powered devices.
* Real Estate **structured data** end to end: `RealEstateAgent`, `Residence`, `Offer`, `Place`, `Person`, `Article`, `FAQPage`, `BreadcrumbList` and `WebSite`.

---

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

### Verification

```bash
npm run lint
npm run typecheck
npm run build
```

All three must pass before the blueprint is considered releasable.

---

## Folder structure

```text
src/
  app/              Routes, lifecycle states (loading, error, not-found), robots, sitemap, manifest
  components/
    layout/         Header, Footer, Page, Section, Container
    home/           Home-page movements: hero, chapter sequence, measures, testimonials
    signature/      The scroll-driven 3D residence sequence and its scene
    residences/     Cards, filters, price and availability, shared collection page
    neighbourhoods/ Neighbourhood card
    advisors/       Advisor card
    journal/        Article card and article body
    contact/        Enquiry form
    shared/         Page hero, breadcrumbs, legal page, reveal, JSON-LD, skip link
    ui/             Button, Heading, Eyebrow, Select, form field styles, CountUp, Magnetic
    brand/          Wordmark
  config/           site, navigation, metadata, env
  content/          All copy and data, one module per collection
  seo/              Metadata composition, JSON-LD, sitemap, robots, manifest
  hooks/            In-view, reduced motion, render capability, scroll state, surface under header
  utils/            Class names, formatters, motion, active-path matching
  styles/           Design tokens
  types/            Content and shared types
public/
  brand/            Logo, mark, icons, Open Graph image
  images/           Photography (see "Photography" below)
```

---

## Customization

Replacing the fictional company is a **configuration change, not a refactor**. No component hardcodes a brand name, telephone number, asset path or office address.

| To change | Edit |
| --- | --- |
| Name, tagline, description, URL | `src/config/site.ts` |
| Contact details, offices, legal entity, social links | `src/config/site.ts` |
| Locale, currency, measurement system | `src/config/site.ts` → `editorial` |
| Brand assets (logo, mark, icons, OG image) | `src/config/site.ts` → `brand`, and the files in `public/brand/` |
| HubZero attribution wording | `src/config/site.ts` → `attribution` |
| Header, footer and legal navigation | `src/config/navigation.ts` |
| Root metadata and title template | `src/config/metadata.ts` |
| Colour, type, spacing and motion tokens | `src/styles/tokens.css` |
| Any page copy or data | the matching module in `src/content/` |

### Content

Everything editorial lives in `src/content/`, one module per collection: `residences`, `neighbourhoods`, `advisors`, `journal`, `collections`, `home`, `about`, `contact`, `legal`.

Cross-references between collections are plain slugs, which keeps the content editable without a database. `src/content/index.ts` validates every one of them at module load, so a broken reference fails the build rather than reaching a visitor. It also reserves the static segments beneath `/residences` (`for-sale`, `seasonal`) and asserts that no residence slug collides with them.

---

## Photography

**The photographs are not in this repository yet.** This is the blueprint's one deferred item.

[`PHOTOGRAPHY.md`](./PHOTOGRAPHY.md) is the authoritative manifest for all 61 images: the house style to prepend to every prompt, and for each image its exact destination path, aspect ratio, pixel dimensions, alt text and subject.

Every path is already referenced from `src/content/`, so generating the files into `public/images/` completes the blueprint **with no code changes**. Delete `PHOTOGRAPHY.md` once the photography exists.

Screenshots and release imagery are deferred with it, since every page composition depends on the photography.

---

## Placeholder content

All content in this repository is placeholder content, written for the blueprint and documented as fictional:

| Kind | Where |
| --- | --- |
| Company, offices, legal entity, contact details | `src/config/site.ts` |
| Nine residences, with prices and specifications | `src/content/residences.ts` |
| Five neighbourhoods | `src/content/neighbourhoods.ts` |
| Four advisors, with portraits and contact details | `src/content/advisors.ts` |
| Six journal articles | `src/content/journal.ts` |
| Testimonials and practice measures | `src/content/home.ts` |
| Privacy and terms | `src/content/legal.ts` |
| FAQs and enquiry routing | `src/content/contact.ts` |

The enquiry form does not simulate a submission it cannot perform. This blueprint has no server, so the form composes the enquiry in the visitor's own email client and says so before they start.

---

## HubZero Blueprint

The `.hubzero` directory is managed by the HubZero Blueprint CLI and is the single source of truth for HubZero's engineering, architecture, SEO and design guidance. Do not edit it by hand — changes are overwritten by future updates.

Relevant guidance for this blueprint:

```text
.hubzero/architecture/real-estate.md
.hubzero/seo/real-estate.md
.hubzero/design/languages/luxury.md
.hubzero/release/RELEASE_CHECKLIST.md
```

## AI Skills

This repository ships a curated library of reusable AI assistant skills under `.agents/skills/` and `.claude/skills/`. They assist implementation and review; they never override the guidance in `.hubzero`. See [SKILLS.md](./SKILLS.md).

---

## License

[MIT](./LICENSE) — HubZero.
