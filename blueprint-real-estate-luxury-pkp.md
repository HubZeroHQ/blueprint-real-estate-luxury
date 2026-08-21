# Identity

- **Blueprint name:** Real Estate / Luxury
- **Demonstration brand:** Velora Properties
- **Repository:** `https://github.com/HubZeroHQ/blueprint-real-estate-luxury.git`
- **Package name:** `blueprint-real-estate-luxury`
- **Version:** `1.0.0`
- **Blueprint Core:** `2.1.0`
- **Blueprint Base:** `2.1.0`
- **Status:** Engineering-complete reference blueprint; optimized production build verified
- **License:** MIT
- **Architecture:** HubZero Focused Blueprint using the Real Estate architecture
- **Design language:** Luxury, with architectural-editorial composition
- **Purpose:** Provide a production-oriented foundation for a small luxury residential developer or property practice, covering property discovery, evaluation, local expertise, editorial authority, advisor relationships, and enquiry generation.
- **Demonstration scope:** Velora Properties is fictional. All properties, people, prices, testimonials, locations, addresses, and business details are placeholder data created for the blueprint.

The implementation is a statically generated Next.js application with React Server Components as the default and narrowly scoped client components for filtering, navigation state, forms, viewport detection, and motion.

# Executive Summary

This blueprint demonstrates how to build a high-end real-estate website without treating it as either a generic catalogue or a transactional ecommerce application.

The product represents a small, architect-led coastal residential developer and agency. Its portfolio contains nine residences distributed across five fictional neighbourhoods, represented by four advisors and supported by six editorial articles. The inventory includes five properties for sale, three seasonal residences, and one reserved residence.

The blueprint exists to solve four related product problems:

1. **Property discovery:** Visitors can browse all residences or enter through transaction-specific collections for properties available to buy or rent seasonally.
2. **Property evaluation:** Each residence includes pricing, availability, physical facts, narrative description, highlights, photography, specifications, neighbourhood context, advisor ownership, and related properties.
3. **Trust formation:** Neighbourhood guides, named advisors, journal content, practice history, testimonials, construction details, and transparent availability states support a long-consideration purchase journey.
4. **Qualified enquiry:** Every primary journey ends in an explicit enquiry route without simulating backend functionality that the blueprint does not possess.

The engineering approach addresses:

- Static generation of interconnected real-estate content.
- Build-time validation of slug-based relationships.
- Consistent metadata and structured data across multiple domain entities.
- Shared presentation of listings across collection, advisor, neighbourhood, and related-content contexts.
- Responsive image delivery for a photography-heavy interface.
- SSR-safe motion and browser-dependent behavior.
- Reduced-motion, no-script, keyboard, and screen-reader support.
- A luxury design system based on semantic surface tokens rather than page-specific color styling.
- Honest handling of enquiry submission in the absence of a server.
- A signature homepage sequence that changes scroll pacing without making core content dependent on animation.

# Technical Overview

## Architecture

The project is a modular Next.js application using:

- Next.js 16.3.2
- React 19.2.4
- TypeScript 5 in strict mode
- Tailwind CSS 4
- GSAP 3.15 with ScrollTrigger
- Class Variance Authority
- `clsx` and `tailwind-merge`
- Zod for environment validation

The application follows the Next.js App Router model. Route components are server components unless browser behavior requires a client boundary.

The architecture is a content-driven modular monolith:

```text
src/
  app/          Route composition and framework lifecycle files
  components/   Domain, layout, shared, and UI components
  config/       Business identity, navigation, metadata, and environment
  content/      Typed in-repository content collections
  hooks/        Browser-state and viewport hooks
  lib/          GSAP registration and logging
  providers/    Application provider boundaries
  seo/          Metadata, structured data, sitemap, robots, and manifest
  styles/       Design tokens
  types/        Domain models
  utils/        Formatting, class merging, navigation, and motion utilities
```

There is no database, API layer, authentication system, or server-side mutation path. Content modules are the application’s data source.

## Routing

The route structure covers the complete discovery-to-enquiry journey:

| Route | Responsibility |
| --- | --- |
| `/` | Homepage and primary narrative journey |
| `/residences` | Full property portfolio |
| `/residences/for-sale` | Sale inventory |
| `/residences/seasonal` | Weekly seasonal inventory |
| `/residences/[slug]` | Residence detail |
| `/neighbourhoods` | Neighbourhood index |
| `/neighbourhoods/[slug]` | Neighbourhood guide and associated inventory |
| `/advisors` | Advisor index |
| `/advisors/[slug]` | Advisor profile, represented residences, and authored articles |
| `/journal` | Editorial index |
| `/journal/[slug]` | Typed long-form article |
| `/about` | Practice history, principles, team, atelier, and provenance |
| `/contact` | Enquiry form, offices, enquiry types, and FAQs |
| `/privacy` | Privacy document |
| `/terms` | Terms document |
| `/robots.txt` | Generated crawler rules |
| `/sitemap.xml` | Content-derived sitemap |
| `/manifest.webmanifest` | Application manifest |

Dynamic residence, neighbourhood, advisor, and journal routes use `generateStaticParams`. Unknown slugs are handled with `notFound()`.

The optimized build generates 40 routes, including static pages, generated entity pages, metadata endpoints, and framework lifecycle routes.

The residence namespace reserves `for-sale` and `seasonal` so property slugs cannot collide with collection routes.

## Rendering

The rendering strategy is server-first:

- Route composition, data selection, cards, metadata, JSON-LD, and long-form content render on the server.
- Dynamic entity routes are statically generated from local content.
- Client components are limited to behavior that depends on browser APIs or local interaction state.
- Server and initial client renders use deterministic content and formatting.
- `next/image` handles responsive image generation and delivery from local assets.
- `next/font` loads and scopes Cormorant Garamond and Jost.

Client modules include:

- Floating header and modal navigation.
- Residence filtering.
- Mail-client enquiry composition.
- CSS view-timeline reveal enhancement.
- Count-up figures.
- Homepage parallax.
- Pinned chapter sequence.
- Magnetic pointer response.
- Error boundary.
- Browser-state hooks.

`AppProvider` remains a pass-through extension boundary. Base 2.1 removed the unused `ThemeProvider`; this blueprint does not require a theme system.

## Data Flow

Content is authored as typed TypeScript modules.

Primary domain collections are:

- 9 residences
- 5 neighbourhoods
- 4 advisors
- 6 journal articles
- 3 residence collections
- 61 local photographic assets

Relationships use slugs:

```text
Residence
 ├─ neighbourhood slug → Neighbourhood
 └─ advisor slug       → Advisor

Advisor
 └─ neighbourhood slugs → Neighbourhood[]

Article
 └─ author slug → Advisor

Homepage residence study
 └─ residence slug → Residence
```

`src/content/index.ts` creates `Map`-backed indexes and exposes two lookup semantics:

- `find`: accepts external route input and may return `undefined`.
- `get`: resolves internal content references and throws when the reference is invalid.

Cross-reference validation runs at module load. Invalid advisor, neighbourhood, article-author, residence, or homepage-study relationships fail during build rather than producing a broken deployed route.

Derived selectors provide:

- Availability filtering.
- Residence sorting.
- Residences by neighbourhood.
- Residences by advisor.
- Related residence selection.
- Articles by author.
- Reverse neighbourhood-to-advisor relationships.
- Neighbourhood residence counts.
- Chronological article ordering.

Residence ordering places currently available inventory before reserved inventory, then sorts by completion year within each availability rank.

## Component Organization

Components are separated by responsibility:

- `layout`: page shell, section surfaces, containers, header, footer.
- `shared`: breadcrumbs, page heroes, reveal mechanism, JSON-LD, legal layouts, skip link.
- `ui`: buttons, headings, labels, selects, fields, count-up figures, magnetic response.
- `residences`: cards, prices, availability labels, collection composition, filters.
- `neighbourhoods`: neighbourhood cards.
- `advisors`: advisor cards.
- `journal`: cards and typed article-body rendering.
- `contact`: enquiry form.
- `home`: hero, signature chapter, measures, testimonials.
- `signature`: architectural residence study.
- `brand`: wordmark rendering.

Route files compose these components but generally do not implement reusable UI behavior.

## Styling

Tailwind CSS 4 is used as the utility layer. It is connected to semantic CSS variables through `@theme inline`.

The styling system has three levels:

1. Raw palette variables.
2. Semantic roles such as surface, text, accent, line, focus, and control colors.
3. System variables for typography, spacing, radius, motion, shadow, and z-index.

Components consume semantic utilities such as `bg-surface`, `text-secondary`, and `border-line`. They do not select raw palette colors for ordinary component styling.

Two surface themes drive the majority of the visual system:

- `data-surface="bone"`
- `data-surface="ink"`

Each surface rebinds semantic variables. A button, heading, card, border, or field can therefore render on either material without component-level theme conditionals.

## Accessibility

Accessibility is incorporated at the primitive and route levels:

- A skip link targets `#main-content`.
- Each page renders a semantic `main`.
- Heading semantics are independent of heading size.
- Eyebrows can become real section headings where required.
- Cards accept route-controlled heading levels.
- Breadcrumbs use a labelled navigation landmark.
- JSON-LD breadcrumbs derive from the same breadcrumb arrays as the visible UI.
- Form inputs and selects are explicitly labelled.
- Native form validation is retained.
- Search filters use `role="search"`.
- Filter counts and enquiry status use `aria-live`.
- Loading state uses `role="status"`.
- Decorative elements and separators use `aria-hidden`.
- Images carry subject-based alt text.
- Contact details use actual `mailto:` and normalized `tel:` links.
- The mobile menu uses a native modal `dialog`, providing browser focus containment and background inertness.
- Menu state, dialog state, body scroll locking, and dismissal are synchronized.
- The interface supplies visible focus outlines through semantic focus-ring tokens.
- Reduced-motion users receive static or immediately visible content.
- No-script CSS prevents reveal states or immersive chapters from hiding essential content.
- Empty states remain actionable and informative.
- Error and not-found pages provide keyboard-reachable recovery routes.

## Animation Philosophy

Motion follows the Luxury design language: unhurried, symmetrical, and functional.

The system avoids bounce, elastic easing, and decorative loops. The only continuous animation is the loading indicator because it communicates an ongoing state.

Motion categories include:

- Hero image settling and ordered headline entrance.
- Intersection-based content reveals.
- Mask reveals for photography.
- Hairline drawing.
- Minor card-image scale on hover.
- Small magnetic displacement on one homepage action.
- Scroll-linked homepage hero parallax.
- Count-up figures that retain the final value in server-rendered markup.
- One pinned homepage editorial chapter.

GSAP registration is centralized and guarded against server execution. Media queries scope pointer and scroll effects to appropriate devices and motion preferences.

## Responsive Strategy

The application is mobile-first.

Key strategies include:

- Fluid typography based on `clamp()`.
- Fluid section spacing.
- Responsive container padding.
- Single-column reading order before grid enhancement.
- Aspect-ratio-controlled media.
- Route-specific `sizes` hints for optimized images.
- Collection grids that expand from one to two or three columns.
- A full-screen native navigation drawer below the desktop breakpoint.
- Compact and default page-hero variants.
- Wide-screen gallery offsets that collapse into a simple mobile sequence.
- No horizontal scrolling for primary content.

The pinned homepage chapter is restricted to genuinely wide viewports with no reduced-motion preference. Mobile, compact, reduced-motion, and no-script contexts receive a static editorial edition with the same content and reading order.

# Design System

## Typography

The design uses two font families loaded through `next/font/google`:

- **Cormorant Garamond:** display typography, weights 300 and 400.
- **Jost:** body, labels, navigation, controls, and supporting text, weights 300, 400, and 500.

The display face is used at large scale and light weight. The sans-serif face handles functional reading.

The fluid type scale includes:

| Token | Intended use |
| --- | --- |
| `--text-hero` | Homepage hero |
| `--text-display` | Route titles and major statements |
| `--text-title` | Section titles |
| `--text-heading` | Card and content headings |
| `--text-subheading` | Supporting headings and quotations |
| `--text-lead` | Introductory copy |
| `--text-body` | Standard reading text |
| `--text-small` | Metadata and supporting detail |
| `--text-label` | Navigation, eyebrows, tags, and captions |

Display and semantic hierarchy are decoupled through the `Heading` component. An `h2` can use display sizing, while an `h1` or paragraph can use another scale without compromising document structure.

Labels use uppercase text with wide tracking. Long-form copy uses generous leading and constrained measures.

## Spacing

The spacing system is intentionally sparse:

- `--space-section`: primary section rhythm.
- `--space-section-tight`: continuations and secondary sections.
- `--space-block`: internal content grouping.

Containers use:

- `84rem` maximum page width.
- `52rem` narrow editorial width.
- Prose width for long-form and legal content.
- Responsive horizontal padding of 1.5rem, 2.5rem, and 3.5rem.

Spacing establishes hierarchy more often than borders, cards, or backgrounds.

## Color

The palette consists of:

- Warm near-black ink tones.
- Bone and paper neutrals.
- Stone text neutrals.
- Low-chroma brass accents.

The brass accent is used sparingly for hairlines, labels, and status emphasis rather than large gold surfaces.

Bone is the default editorial surface. Ink is used for route openings, signature sections, trust sections, and the footer.

Muted text colors are separately tuned for light and dark surfaces. The bone-surface muted tone was selected to meet WCAG AA at the small sizes where it appears.

## Layout

Layout characteristics include:

- Large editorial margins.
- Alternating ink and bone surfaces.
- Full-bleed photography contained by text overlays or adjacent editorial copy.
- Asymmetric galleries and feature cards.
- Tall portrait crops for properties and people.
- Wide landscape crops for places and editorial features.
- Hairline-separated metadata rather than boxed cards.
- Stable maximum widths and readable line lengths.
- Consistent route openings on ink.

Cards are largely frameless. Separation comes from photography, whitespace, typography, and subtle rules.

## Component Language

The component system uses:

- Sharp architectural surfaces.
- A slight radius only on controls.
- A restrained rounded radius on the floating navigation.
- Thin, low-contrast borders.
- Almost no conventional card shadows.
- One soft navigation shadow for genuine floating elevation.
- Transparent fields with bottom rules.
- Subtle image movement rather than card translation.
- Semantic surface inheritance rather than per-component themes.

The `Button` primitive supports:

- Solid conversion actions.
- Outlined secondary actions.
- Quiet tertiary actions.
- Link and native button rendering from one visual API.
- Medium and small sizing.
- Disabled and reduced-motion behavior.

## Interaction Patterns

Primary patterns are:

- Slight tonal shifts on hover.
- Fine hairline changes for focus and selection.
- Image scale capped at approximately 1.025.
- Active navigation indicated by an accent line.
- Buttons using a minimal active press scale.
- Surface-aware floating navigation.
- Native modal navigation on smaller screens.
- Progressive reveals that do not gate content.
- User-controlled scroll motion rather than autoplay sequences.
- Static presentation where motion would reduce usability.

# Features

## Property Portfolio

**Purpose:** Allow visitors to discover and compare the full inventory.

**Implementation:**

- Three entry points: all residences, for-sale inventory, and seasonal inventory.
- Shared `ResidenceCollectionPage` avoids duplicating collection-page composition.
- Collection-specific content, metadata, photography, and availability constraints remain data-driven.
- Residence cards expose availability, location, pricing model, bedroom count, and internal area.

**Engineering considerations:**

- Reserved properties remain visible as evidence of completed work and demand.
- Availability-specific routes lock the corresponding filter.
- Static collection pages have unique editorial copy, preventing thin pages that differ only by filter state.

## Client-Side Residence Filtering

**Purpose:** Filter a small portfolio without introducing unnecessary backend infrastructure.

**Implementation:**

- Filters for text search, availability, neighbourhood, and minimum bedroom count.
- `useMemo` derives visible results.
- Search covers property name, subtitle, and summary.
- Clear-filter behavior restores collection defaults.
- Result count is announced through an `aria-live` region.
- A designed zero-result state provides both reset and enquiry actions.

**Engineering considerations:**

- Browser filtering is appropriate for nine records.
- The blueprint intentionally avoids simulating a search service.
- Filtering does not change URLs or persist state between sessions.

## Residence Detail Pages

**Purpose:** Provide enough information to evaluate an individual property and identify the next human contact.

**Implementation:**

- Statically generated from residence slugs.
- Hero with title, subtitle, availability, neighbourhood, and photography.
- Property facts including guide, bedroom and bathroom counts, area, land, and completion year.
- Narrative story and highlights.
- Composed photographic gallery.
- Detailed construction specification.
- Architect and tenure.
- Named advisor with direct contact information.
- Neighbourhood context.
- Related residences.
- Residence, Offer, and Breadcrumb structured data.

**Engineering considerations:**

- Seasonal properties show weekly rates.
- Reserved properties are explicitly marked.
- Missing optional values, such as land for apartments, are omitted rather than replaced with artificial data.
- Related properties prefer the same neighbourhood before filling from the wider portfolio.

## Neighbourhood Guides

**Purpose:** Support location research and connect local context to inventory and advisors.

**Implementation:**

- Five statically generated neighbourhood pages.
- Each contains position, summary, narrative, character notes, travel connections, local inventory, and relevant advisors.
- The index uses intentionally varied card spans rather than a uniform catalogue grid.
- Residence counts are derived from relationships rather than stored separately.
- Empty neighbourhood inventory has a designed registration path.
- Place and Breadcrumb structured data are emitted.

**Engineering considerations:**

- Reverse relationships are derived from the residence and advisor collections.
- The empty state acknowledges the portfolio’s small size rather than implying missing data.

## Advisor Profiles

**Purpose:** Make property representation accountable to named individuals.

**Implementation:**

- Four statically generated profiles.
- Role, focus, joining year, direct email, telephone, biography, and covered neighbourhoods.
- Reverse-linked represented residences.
- Reverse-linked authored journal articles.
- Person and Breadcrumb structured data.

**Engineering considerations:**

- Advisor details are normalized through the content model.
- Pages derive related content rather than duplicating lists in advisor records.

## Journal

**Purpose:** Demonstrate market knowledge, buying guidance, architectural expertise, and internal linking.

**Implementation:**

- Six articles across market, buying, selling, architecture, and land categories.
- Articles are sorted by publication date.
- The newest article receives feature treatment on the index.
- Article bodies use a discriminated union of paragraph, heading, quote, and list blocks.
- Author relationships resolve to advisor profiles.
- Article metadata includes publication time and article Open Graph type.
- Article and Breadcrumb structured data are emitted.

**Engineering considerations:**

- Typed blocks prevent arbitrary HTML from bypassing design and semantic conventions.
- Article headings consistently enter the document outline at `h2`.
- No rich-text CMS or HTML sanitizer is required because content is trusted and repository-local.

## Contact and Enquiry

**Purpose:** Convert evaluated interest into a human enquiry without pretending a backend exists.

**Implementation:**

- Contact page includes enquiry types, business offices, opening hours, direct contact links, and FAQs.
- The form collects name, email, optional telephone, enquiry type, optional property, and message.
- Submission creates a URL-encoded `mailto:` subject and body.
- The visitor’s email client performs the actual sending.
- A pre-form notice explains this behavior.
- An `aria-live` status reports that the email application should have opened.
- FAQ and Breadcrumb structured data are included.

**Engineering considerations:**

- No data is silently discarded.
- No false success state is displayed.
- The approach depends on a configured local mail client and is not equivalent to server-side lead capture.

## Homepage Narrative

**Purpose:** Establish the brand, explain the practice, expose current inventory, demonstrate architectural thinking, and reach one enquiry action.

**Implementation sequence:**

1. Full-viewport photographic hero.
2. Practice positioning statement.
3. Architectural residence study.
4. Available portfolio subset.
5. Signature pinned editorial chapter.
6. Quantitative measures.
7. Neighbourhood overview.
8. Practice explanation.
9. Testimonials.
10. Final enquiry invitation.

**Engineering considerations:**

- The homepage is composed from content selectors, so property and neighbourhood counts remain accurate.
- Supporting animations remain secondary to the signature chapter.
- Testimonials are rendered together rather than hidden in a carousel.

## Architectural Residence Study

**Purpose:** Explain one residence at site, material, and landscape scales.

**Implementation:**

- A large aerial image establishes the complete property.
- Two supporting images focus on a material junction and the pool/quarry relationship.
- Five architectural annotations describe glazing, granite, courtyard, pool shelf, and approach.
- The section is static, responsive, and server-rendered.

**Engineering considerations:**

- A prior realtime 3D implementation was removed because prototype-quality geometry reduced perceived fidelity beside campaign-grade photography.
- The replacement lowers client complexity and rendering cost while improving visual consistency.

## Signature Cinematic Chapter

**Purpose:** Interrupt normal homepage pacing with one restrained, defining interaction.

**Implementation:**

- Six architectural and lifestyle topics share a single full-screen photographic stage.
- Wide screens use a GSAP ScrollTrigger timeline pinned for approximately 4.6 viewport heights.
- Images crossfade and settle from a slight scale.
- Editorial annotations enter and leave with overlap, avoiding copy-free transition gaps.
- A transform-based progress hairline indicates position.
- Per-image focal points control editorial crops.

**Engineering considerations:**

- The timeline animates opacity and transforms only.
- The sequence is scoped to viewports at least 1024px wide with no reduced-motion preference.
- Mobile, compact, reduced-motion, and no-script contexts render a static grid with the same content.
- Both editions exist in deterministic markup, while CSS selects the applicable presentation.
- All GSAP timelines and ScrollTriggers are explicitly cleaned up.

## Floating Surface-Aware Navigation

**Purpose:** Keep navigation readable while visually integrating it with alternating page surfaces and photography.

**Implementation:**

- Fixed navigation is centered inside the maximum-width container and detached from browser edges.
- At the top of a route, its material is nearly transparent.
- After scrolling, it gains a translucent surface, blur, border, soft shadow, slight height condensation, and subtle logo scaling.
- `useSurfaceUnderHeader` observes a one-pixel horizontal band at the navigation’s center.
- The header adopts the semantic ink or bone theme of the section beneath it.
- Surface, elevation, and menu state remain independent.

**Engineering considerations:**

- The sampled band is measured from the bar’s actual height with `ResizeObserver`.
- Backdrop-filter absence falls back to a more opaque solid material.
- Reduced-transparency preferences disable blur.
- The initial surface is ink because every route intentionally opens on ink, preventing hydration color flashes.

## Mobile Navigation

**Purpose:** Provide a complete, accessible navigation experience on compact screens.

**Implementation:**

- Uses a native modal `dialog`.
- Includes primary navigation descriptions, conversion action, contact information, and legal navigation.
- Supports trigger dismissal, Escape, dialog close events, and link-follow dismissal.
- Locks body scrolling while open.
- Uses separate navigation landmark names to prevent ambiguity.

**Engineering considerations:**

- React state is the source of truth for the dialog.
- Browser top-layer behavior avoids stacking-context failures.
- Native dialog behavior supplies focus containment and page inertness.

## Metadata and Structured Data

**Purpose:** Make listings, locations, advisors, articles, business details, and navigation hierarchy machine-readable.

**Implementation:**

- Root metadata centralizes title templates, description, canonical defaults, icons, social cards, publisher, and robots behavior.
- `createMetadata` composes page-specific titles, descriptions, canonical URLs, keywords, Open Graph properties, and Twitter cards.
- JSON-LD generators cover:
  - Organization
  - RealEstateAgent
  - WebSite
  - Residence
  - Offer
  - Place
  - Person
  - Article
  - FAQPage
  - BreadcrumbList
- JSON-LD serialization escapes `<` characters.
- Sitemap entries derive from content collections.
- Robots and manifest use centralized configuration.

**Engineering considerations:**

- Visible breadcrumbs and structured-data breadcrumbs share the same source arrays.
- Offer availability maps reserved properties to `SoldOut`.
- Seasonal residences expose weekly pricing semantics.
- Sitemap priorities reflect property-first information architecture.

## Global Lifecycle States

**Purpose:** Ensure loading, failure, and missing-route experiences retain the blueprint’s semantic and visual standards.

**Implementation:**

- Loading uses a status message and one animated hairline.
- Error boundary logs the error, exposes a digest when available, and offers retry, home, and contact actions.
- Not-found page provides residence, home, and full primary navigation paths.
- Privacy and terms share a legal-document renderer.

## Photography

**Purpose:** Provide the primary visual evidence for architecture, materials, places, and people.

**Implementation:**

- 61 local JPEG assets totaling approximately 19.1 MB at source.
- Assets are stored below `public/images`.
- All images are referenced from content modules or components.
- Next.js generates appropriately sized optimized variants.
- Route and component contexts provide explicit `sizes` hints.
- Hero images use priority loading where they are expected to be the largest contentful element.
- Every image has descriptive alt text.
- Editorial focal points are supported by the `ContentImage` type.

# Engineering Decisions

## Static Content Instead of a Database

The portfolio is intentionally small and fixed. Typed repository content provides simpler deployment, deterministic builds, and direct editorial review.

**Tradeoff:** Content changes require a code deployment. There is no editorial UI, live inventory synchronization, or runtime content API.

## Build-Time Relationship Validation

Slug-based relationships preserve content portability, while module-load validation prevents broken internal references.

**Tradeoff:** Validation is imperative rather than expressed through a database schema or external content graph. Failures occur during import or build.

## Static Generation for Domain Pages

All known entity routes are generated in advance.

**Benefits:**

- Fast delivery.
- Stable metadata.
- No runtime data dependency.
- Complete crawlability.

**Tradeoff:** Newly added content requires a rebuild.

## Selective Client Islands

Browser code is used only where necessary.

**Benefits:**

- Most content ships as server-rendered HTML.
- Smaller behavioral surface.
- Easier hydration reasoning.
- Lower runtime cost than a client-only application.

**Tradeoff:** Interactive state does not persist between navigation or sessions unless explicitly encoded.

## Client-Side Filtering

Nine residences do not justify an indexed search service.

**Tradeoff:** The approach does not scale to thousands of records, faceted server queries, geospatial search, or shareable filter URLs.

## Honest Mailto Enquiry Flow

The blueprint avoids presenting a fake backend success state.

**Tradeoff:** The experience depends on the visitor having an email client configured. It does not guarantee delivery or produce CRM records.

## Reserved Inventory Remains Visible

Reserved properties demonstrate work quality and demand while being labelled honestly.

**Tradeoff:** Visitors may encounter properties they cannot purchase. Sorting ensures reserved inventory does not outrank available inventory.

## Typed Article Blocks Instead of Arbitrary HTML

A constrained content model preserves semantic and visual consistency.

**Tradeoff:** Editors cannot introduce arbitrary layouts without extending the union and renderer.

## Semantic Surface Tokens

Ink and bone themes redefine semantic roles rather than duplicating component variants.

**Tradeoff:** Nested surfaces and fixed overlays require deliberate surface declaration and observation.

## Native Dialog for Mobile Navigation

The native platform supplies focus containment, inertness, and top-layer rendering.

**Tradeoff:** Visual transitions require careful synchronization with React state and browser dialog lifecycle events.

## Static Architectural Study Instead of Realtime 3D

High-quality photography produces stronger architectural credibility at lower runtime cost.

**Tradeoff:** The study is not interactively explorable and does not demonstrate WebGL capability.

## One Signature Scroll Interaction

The homepage concentrates complex motion in one chapter rather than distributing scroll effects across every section.

**Tradeoff:** Wide-screen users receive a more elaborate experience than mobile and reduced-motion users. Content parity is maintained through a separate static edition.

## Fixed Locale and UTC Formatting

All prices, numbers, measurements, and dates use centralized `en-GB`, GBP, metric, and UTC conventions.

**Benefits:**

- No server/client locale divergence.
- Stable metadata and snapshots.
- Consistent editorial output.

**Tradeoff:** The application is not currently internationalized.

## No Carousel for Testimonials

All testimonials remain visible and user-controlled.

**Tradeoff:** The section consumes more vertical space than a carousel but avoids hidden evidence, autoplay, and additional controls.

# Reusable Patterns

1. **Map-indexed local content with `find` and `get` semantics.**
2. **Module-load cross-reference validation for static content graphs.**
3. **Reserved route-segment checks for dynamic namespaces.**
4. **Server-first route composition with small browser behavior islands.**
5. **Shared collection-page composition driven by intent-specific data.**
6. **Semantic surface tokens that re-theme descendants automatically.**
7. **Visible breadcrumbs and JSON-LD derived from one data structure.**
8. **Metadata factories that combine global defaults with route overrides.**
9. **Content-derived sitemap generation.**
10. **Heading components that decouple visual size from semantic level.**
11. **Cards with caller-controlled heading levels and responsive image hints.**
12. **IntersectionObserver primitives that expose state while CSS owns motion.**
13. **Reduced-motion hooks implemented through `useSyncExternalStore`.**
14. **SSR-safe locale, currency, measurement, and date formatting.**
15. **Direct text-node animation for figures without frame-by-frame React renders.**
16. **Native modal dialog controlled by React state.**
17. **Surface-aware fixed navigation using an observed viewport band.**
18. **No-script CSS fallbacks for reveal and immersive content.**
19. **Static fallback editions for complex scroll interactions.**
20. **Honest mail-client form composition when no submission backend exists.**
21. **Typed long-form content blocks instead of uncontrolled HTML.**
22. **Designed empty states for legitimate zero-result conditions.**
23. **Centralized availability terminology and pricing logic.**
24. **Editorial image focal points as content metadata.**
25. **Centralized GSAP plugin registration guarded from server execution.**

# Lessons Learned

- A small real-estate portfolio benefits more from accurate relationships, rich detail pages, and designed empty states than from enterprise search infrastructure.
- Static content still needs referential integrity. Plain slug relationships are maintainable only when validated automatically.
- Server-rendered final values should remain authoritative even when client animation changes their temporary visual presentation.
- Luxury design is more robust when encoded as semantic constraints rather than repeated styling judgment.
- Image quality and crop direction affect perceived engineering quality because photography is the dominant interface material.
- A technically complex realtime feature can lower product quality when its visual fidelity does not match the rest of the site.
- One carefully directed scroll sequence creates more identity than many unrelated effects.
- Motion alternatives should be treated as complete compositions, not merely animation-disabled versions.
- Native browser primitives reduce accessibility and layering risk when application state remains the clear source of truth.
- Internal linking is strongest when relationships are derived from domain data rather than manually maintained page lists.
- Real-estate conversion is relationship-driven. Advisor, neighbourhood, journal, and listing content must form one graph rather than separate site areas.
- Honest constraints produce better demonstrations than simulated services. A mailto form with explicit behavior is preferable to a fake submission endpoint.
- Deterministic locale and time-zone formatting is both an editorial decision and a hydration-safety requirement.
- Semantic structure must be configurable at the usage site; reusable cards cannot independently know their correct heading level.
- Accessibility fallbacks should exist in HTML and CSS before animation JavaScript runs.

# Notable Components

## `Header`

Owns floating navigation, surface detection, scroll elevation, active-route indication, mobile dialog state, scroll locking, and dismissal behavior.

## `ResidenceFilters`

Implements the browser-side property search, live result count, collection-locked availability, reset behavior, and designed empty state.

## `ResidenceCollectionPage`

Provides the common route composition for all, for-sale, and seasonal portfolio pages while retaining unique collection content and metadata.

## `ResidenceCard`

Normalizes property presentation across homepage, collections, neighbourhoods, advisor pages, and related-property sections.

## `ChapterSequence`

Implements the homepage’s pinned photographic chapter and the static mobile, reduced-motion, and no-script edition.

## `OrbitSequence`

Presents the signature residence as a static architectural study using an aerial, two detail plates, and five annotations.

## `HomeHero`

Provides priority photography, ordered entrance choreography, restrained parallax, and primary conversion actions.

## `Reveal`

Reports viewport visibility and reduced-motion state through data attributes. It deliberately delegates visual motion to CSS.

## `CountUp`

Animates numerical evidence without React state updates on every frame and preserves the final server-rendered value.

## `PageHero`

Standardizes route openings, priority imagery, breadcrumbs, heading hierarchy, and compact/default spacing.

## `EnquiryForm`

Implements an accessible, transparent mail-client enquiry flow with native validation and live status reporting.

## `ArticleBody`

Renders typed editorial blocks into consistent semantic markup.

## `JsonLd`

Serializes one or more structured-data objects and escapes HTML-significant characters.

## `Section`

Declares semantic surface material and spacing rhythm.

## `Heading`

Separates document-outline semantics from visual scale.

## `Button`

Uses one variant system for both links and native buttons.

## `useSurfaceUnderHeader`

Determines the material currently beneath the fixed navigation without coupling the header to route structure or section heights.

## `useReducedMotion`

Provides an SSR-safe subscription to the system motion preference.

# Developer Notes

- Business identity belongs in `src/config/site.ts`.
- Primary, footer, conversion, and legal navigation belong in `src/config/navigation.ts`.
- Root metadata belongs in `src/config/metadata.ts`.
- Page metadata should be created with `createMetadata`.
- Editorial data belongs in the matching `src/content` module.
- New content relationships should be validated in `src/content/index.ts`.
- New residence collection routes must not collide with dynamic residence slugs.
- Currency, dates, areas, land, counts, and telephone links should use `src/utils/format.ts`.
- New visual decisions should resolve through `src/styles/tokens.css`.
- Components should consume semantic colors rather than raw palette variables.
- New section surfaces should declare `data-surface`.
- Fixed overlays with their own surface must be excluded from surface observation when appropriate.
- New card contexts must specify the correct heading level.
- New image contexts should provide accurate `sizes` values.
- Image content should include descriptive alt text and may include `focalPoint`.
- Above-the-fold images should use `priority` selectively.
- Complex motion must be scoped through media queries and cleaned up on unmount.
- Essential content must remain available with reduced motion and without scripting.
- Avoid adding GSAP plugin registration outside `src/lib/gsap.ts`.
- The enquiry form is not a backend integration. Replacing it with actual submission requires validation, spam protection, consent handling, failure states, delivery observability, and storage policy.
- `AppProvider` is an extension point with no current runtime responsibility; Base 2.1 removed the unused `ThemeProvider`.
- Environment validation currently covers only `NODE_ENV`.
- Verification scripts are:
  - `npm run lint`
  - `npm run typecheck`
  - `npm run build`
- The current optimized build passes all three checks.
- There is no automated unit, integration, visual-regression, or end-to-end test suite configured.
- The README still contains an obsolete photography-deferred section. The implementation contains all 61 images, and `PHOTOGRAPHY.md` has been removed.
- The demonstration domain, contact information, social links, and company details are fictional and must be replaced before real deployment.
- `.hubzero` is Blueprint Core and must not be modified inside this project.

# Interesting Engineering

## Surface Sampling Instead of Route-Specific Header Themes

The header does not infer its colors from the route, hero state, or scroll distance. It observes which declared surface intersects a one-pixel band beneath its own measured center. This makes it independent of page structure and section height.

## Deterministic Static Content Graph

The project obtains many database-like benefits from local TypeScript content:

- Typed records.
- Indexed lookup.
- Reverse queries.
- Referential-integrity checks.
- Derived counts.
- Static route generation.
- Structured data.
- Metadata.
- Internal linking.

This retains static deployment while preventing common content drift.

## Shared Breadcrumb Semantics

Visible breadcrumb navigation and `BreadcrumbList` JSON-LD are generated from the same arrays. Search-engine hierarchy cannot silently diverge from the rendered interface.

## Progressive Signature Sequence

The cinematic chapter is not an animated component with content added afterward. It is two complete presentations of the same content:

- A pinned, wide-screen edition.
- A static editorial edition.

CSS and motion preferences select the appropriate presentation. This is more reliable than attempting to collapse one complex desktop timeline into a mobile stack.

## Frame-Efficient Count Animation

`CountUp` keeps the final value in server markup and writes intermediate values directly to a text node. React does not reconcile on every animation frame.

## Honest Functional Degradation

The blueprint repeatedly preserves truth when infrastructure is absent:

- No backend becomes a transparent mailto workflow.
- No realtime inventory becomes static, clearly labelled availability.
- No full search platform becomes a browser filter appropriate to nine records.
- No campaign-quality 3D asset becomes a photographic architectural study.
- Reduced motion becomes a composed static edition.

## Typed Editorial Rendering

Article content is expressive enough for structured editorial pages while remaining constrained enough to guarantee heading levels, quote semantics, list treatment, and design consistency.

# Limitations

The blueprint intentionally does not provide:

- A content management system.
- A database or external content API.
- Authentication or user accounts.
- Saved properties or favourites.
- Recently viewed properties.
- CRM integration.
- Server-side lead capture.
- Email delivery.
- Viewing-calendar integration.
- Appointment scheduling.
- Live property availability.
- Real-time pricing.
- Property-feed ingestion.
- Multiple agencies or tenants.
- Role-based editorial permissions.
- Map browsing or geospatial search.
- Directions or live travel-time calculation.
- Mortgage calculators or financial qualification.
- Payment or booking transactions.
- Offer management.
- Document exchange.
- E-signature.
- Localization or multiple currencies.
- Automatic unit conversion.
- Search-engine-backed large-catalogue filtering.
- Shareable query-string filter state.
- Analytics or conversion tracking.
- Consent-management tooling.
- Automated image moderation.
- Remote image-host configuration.
- Offline support or a service worker; the manifest alone does not make the site offline-capable.
- Automated unit, integration, accessibility, visual-regression, or end-to-end tests.
- A deployment manifest or hosting-provider configuration.
- Production monitoring, tracing, alerting, or error-reporting service integration.
- A genuine business, inventory, location, testimonial set, advisor team, or legal policy.

The architecture is optimized for a small, curated portfolio. A large brokerage, marketplace, multi-region developer, or high-frequency inventory source would require server-side search, pagination, cache strategy, content operations, and stronger data infrastructure.

# Suggested Tags

- hubzero
- blueprint
- focused-blueprint
- real-estate
- luxury
- property
- residential-development
- estate-agency
- coastal-property
- listings
- property-search
- neighbourhood-guides
- advisor-profiles
- editorial
- journal
- lead-generation
- nextjs
- app-router
- react
- typescript
- tailwind-css
- gsap
- scrolltrigger
- static-generation
- server-components
- structured-data
- json-ld
- seo
- accessibility
- reduced-motion
- responsive-design
- image-optimization
- design-system
- semantic-tokens
- content-modeling
- build-time-validation
- architectural-visualization
- cinematic-scroll

# Structured Summary

```yaml
name: "Real Estate / Luxury"
type: "HubZero Focused Blueprint"
status: "engineering-complete reference implementation; production build verified"
repository: "https://github.com/HubZeroHQ/blueprint-real-estate-luxury.git"
technologies:
  - "Next.js 16.2.10"
  - "React 19.2.4"
  - "TypeScript 5"
  - "Tailwind CSS 4"
  - "GSAP 3.15"
  - "ScrollTrigger"
  - "Class Variance Authority"
  - "Zod 4"
architecture:
  - "Next.js App Router"
  - "React Server Components by default"
  - "selective client islands"
  - "static site generation"
  - "typed repository-local content"
  - "build-time content relationship validation"
  - "semantic design-token system"
design_language:
  - "Luxury"
  - "architectural editorial"
  - "restrained"
  - "photography-led"
  - "ink and bone surfaces"
domains:
  - "real estate"
  - "residential development"
  - "property listings"
  - "seasonal rentals"
  - "neighbourhood discovery"
  - "advisor relationships"
  - "property editorial"
  - "lead generation"
primary_language: "TypeScript"
platforms:
  - "responsive web"
  - "desktop"
  - "tablet"
  - "mobile"
difficulty: "advanced"
maturity: "engineering-complete blueprint demonstration"
key_features:
  - "nine-residence portfolio"
  - "for-sale and seasonal collections"
  - "client-side property filtering"
  - "residence detail pages"
  - "five neighbourhood guides"
  - "four advisor profiles"
  - "six-article journal"
  - "mailto enquiry composition"
  - "surface-aware floating navigation"
  - "native modal mobile navigation"
  - "signature pinned photographic chapter"
  - "static architectural residence study"
  - "responsive optimized photography"
  - "metadata and domain-specific JSON-LD"
  - "generated sitemap, robots, and manifest"
  - "reduced-motion and no-script fallbacks"
engineering_highlights:
  - "Map-indexed content with find/get lookup semantics"
  - "module-load referential-integrity checks"
  - "statically generated entity routes"
  - "content-derived internal relationships"
  - "visible and structured breadcrumbs from one source"
  - "semantic surface tokens"
  - "SSR-safe locale and date formatting"
  - "frame-efficient count animation"
  - "surface sampling for fixed navigation"
  - "separate static edition for complex scroll interaction"
  - "typed long-form article blocks"
  - "honest no-backend enquiry behavior"
related_projects:
  - "HubZero Blueprint Base"
  - "HubZero Blueprint Core"
keywords:
  - "hubzero"
  - "real-estate"
  - "luxury"
  - "nextjs"
  - "react"
  - "typescript"
  - "tailwind"
  - "gsap"
  - "static-generation"
  - "server-components"
  - "structured-data"
  - "accessibility"
  - "responsive-design"
  - "content-modeling"
  - "architectural-editorial"
```
