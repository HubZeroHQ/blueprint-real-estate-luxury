import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbEntries } from "@/components/shared/Breadcrumbs";
import { Reveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { AvailabilityTag } from "@/components/residences/AvailabilityTag";
import { residencePriceLabel } from "@/components/residences/ResidencePrice";
import { ResidenceCard } from "@/components/residences/ResidenceCard";
import {
  findResidence,
  getAdvisor,
  getNeighbourhood,
  relatedResidences,
  residences,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd, residenceJsonLd } from "@/seo/jsonLd";
import { formatArea, formatLand, telHref } from "@/utils/format";
import { revealDelay } from "@/utils/motion";
import { cn } from "@/utils/cn";

interface ResidencePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return residences.map((residence) => ({ slug: residence.slug }));
}

export async function generateMetadata({ params }: ResidencePageProps) {
  const { slug } = await params;
  const residence = findResidence(slug);

  if (!residence) {
    return createMetadata({ title: "Residence not found" });
  }

  const neighbourhood = getNeighbourhood(residence.neighbourhood);

  return createMetadata({
    title: `${residence.name}, ${neighbourhood.name}`,
    description: residence.summary,
    canonical: `/residences/${residence.slug}`,
    image: residence.hero.src,
    imageAlt: residence.hero.alt,
    keywords: [
      residence.name,
      `${neighbourhood.name} property`,
      "Vellan Coast",
      residence.availability === "seasonal"
        ? "seasonal residence"
        : "house for sale",
    ],
  });
}

export default async function ResidencePage({ params }: ResidencePageProps) {
  const { slug } = await params;
  const residence = findResidence(slug);

  if (!residence) {
    notFound();
  }

  const neighbourhood = getNeighbourhood(residence.neighbourhood);
  const advisor = getAdvisor(residence.advisor);
  const related = relatedResidences(residence);

  const facts = [
    { label: "Guide", value: residencePriceLabel(residence) },
    { label: "Bedrooms", value: String(residence.bedrooms) },
    { label: "Bathrooms", value: String(residence.bathrooms) },
    { label: "Internal area", value: formatArea(residence.interiorArea) },
    residence.plotArea
      ? { label: "Land", value: formatLand(residence.plotArea) }
      : null,
    { label: "Completed", value: String(residence.yearCompleted) },
  ].filter((fact) => fact !== null);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Residences", href: "/residences" },
    { label: residence.name, href: `/residences/${residence.slug}` },
  ];

  return (
    <Page>
      <JsonLd
        data={[
          residenceJsonLd(residence, neighbourhood),
          breadcrumbJsonLd(breadcrumbEntries(breadcrumbs)),
        ]}
      />

      <PageHero
        title={residence.name}
        lead={residence.subtitle}
        media={residence.hero}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <AvailabilityTag availability={residence.availability} />

          <Link
            href={`/neighbourhoods/${neighbourhood.slug}`}
            className="text-label uppercase text-secondary hover:text-primary"
            style={{ letterSpacing: "var(--tracking-label)" }}
          >
            {neighbourhood.name}
          </Link>
        </div>
      </PageHero>

      <Section surface="bone" spacing="tight">
        <Container>
          <dl className="grid gap-x-10 gap-y-10 border-b border-line pb-14 sm:grid-cols-3 lg:grid-cols-6">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2">
                <dt
                  className="text-label uppercase text-muted"
                  style={{ letterSpacing: "var(--tracking-label)" }}
                >
                  {fact.label}
                </dt>

                <dd className="font-display text-subheading font-light text-primary">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-20 grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
            <Reveal>
              <Eyebrow rule>The residence</Eyebrow>

              <div className="mt-10 flex flex-col gap-6 text-body leading-relaxed text-secondary">
                {residence.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <Eyebrow rule>Of note</Eyebrow>

              <ul className="mt-10 flex flex-col">
                {residence.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="border-b border-line py-5 text-body leading-relaxed text-secondary first:border-t"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section surface="bone" spacing="tight" aria-label="Gallery">
        <Container>
          <ul className="flex flex-col gap-[var(--space-block)]">
            {residence.gallery.map((image, index) => (
              <li
                key={image.src}
                className={cn(
                  // The gallery is composed rather than gridded: images take
                  // different widths and sides so the page reads as a
                  // sequence of considered frames rather than a contact sheet.
                  index % 2 === 0
                    ? "lg:mr-[8%]"
                    : "lg:ml-[18%] lg:mr-0 lg:max-w-[74%]"
                )}
              >
                <Reveal
                  data-motion="mask"
                  className={cn(
                    "relative w-full overflow-hidden bg-surface-sunken",
                    index % 2 === 0 ? "aspect-16/10" : "aspect-4/3"
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 80vw, 100vw"
                    className="object-cover"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section surface="ink">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
            <div>
              <Eyebrow rule>Specification</Eyebrow>

              <Heading as="h2" size="heading" className="mt-8 max-w-xs">
                Everything behind the walls
              </Heading>

              <p className="mt-6 max-w-xs text-small leading-relaxed text-secondary">
                The full construction record — drawings, certificates and the
                trades who did the work — is handed over at completion and
                reissued at every resale.
              </p>
            </div>

            <dl className="grid gap-x-12 sm:grid-cols-2">
              {residence.specification.map((entry, index) => (
                <Reveal
                  key={entry.label}
                  style={revealDelay(index, 50)}
                  className="flex flex-col gap-2 border-t border-line py-6"
                >
                  <dt
                    className="text-label uppercase text-muted"
                    style={{ letterSpacing: "var(--tracking-label)" }}
                  >
                    {entry.label}
                  </dt>

                  <dd className="text-small leading-relaxed text-primary">
                    {entry.value}
                  </dd>
                </Reveal>
              ))}

              <Reveal className="flex flex-col gap-2 border-t border-line py-6">
                <dt
                  className="text-label uppercase text-muted"
                  style={{ letterSpacing: "var(--tracking-label)" }}
                >
                  Architect
                </dt>

                <dd className="text-small leading-relaxed text-primary">
                  {residence.architect}
                </dd>
              </Reveal>

              <Reveal className="flex flex-col gap-2 border-t border-line py-6">
                <dt
                  className="text-label uppercase text-muted"
                  style={{ letterSpacing: "var(--tracking-label)" }}
                >
                  Tenure
                </dt>

                <dd className="text-small leading-relaxed text-primary">
                  {residence.tenure}
                </dd>
              </Reveal>
            </dl>
          </div>
        </Container>
      </Section>

      <Section surface="bone">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            <Reveal>
              <Eyebrow rule>Represented by</Eyebrow>

              <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-start">
                <Link
                  href={`/advisors/${advisor.slug}`}
                  className="relative aspect-4/5 w-40 shrink-0 overflow-hidden bg-surface-sunken"
                >
                  <Image
                    src={advisor.portrait.src}
                    alt={advisor.portrait.alt}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-col gap-3">
                  <Heading as="h2" size="subheading">
                    <Link
                      href={`/advisors/${advisor.slug}`}
                      className="hover:text-accent"
                    >
                      {advisor.name}
                    </Link>
                  </Heading>

                  <p
                    className="text-label uppercase text-muted"
                    style={{ letterSpacing: "var(--tracking-label)" }}
                  >
                    {advisor.role}
                  </p>

                  <p className="mt-2 max-w-xs text-small leading-relaxed text-secondary">
                    {advisor.focus}
                  </p>

                  <div className="mt-4 flex flex-col gap-1 text-small">
                    <a
                      href={telHref(advisor.phone)}
                      className="text-secondary hover:text-primary"
                    >
                      {advisor.phone}
                    </a>

                    <a
                      href={`mailto:${advisor.email}`}
                      className="text-secondary hover:text-primary"
                    >
                      {advisor.email}
                    </a>
                  </div>

                  <div className="mt-6">
                    <Button href="/contact">Arrange a viewing</Button>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <Eyebrow rule>The neighbourhood</Eyebrow>

              <Link
                href={`/neighbourhoods/${neighbourhood.slug}`}
                className="group mt-10 block"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-surface-sunken">
                  <Image
                    src={neighbourhood.hero.src}
                    alt={neighbourhood.hero.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[var(--duration-cinematic)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
                  />
                </div>

                <Heading
                  as="h2"
                  size="subheading"
                  className="mt-6 transition-colors duration-[var(--duration-fast)] group-hover:text-accent"
                >
                  {neighbourhood.name}
                </Heading>

                <p className="mt-3 max-w-md text-small leading-relaxed text-secondary">
                  {neighbourhood.summary}
                </p>
              </Link>
            </Reveal>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section surface="ink" spacing="tight">
          <Container>
            <Eyebrow rule>Also represented</Eyebrow>

            <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2">
              {related.map((item, index) => (
                <li key={item.slug}>
                  <Reveal style={revealDelay(index)}>
                    <ResidenceCard
                      residence={item}
                      sizes="(min-width: 640px) 45vw, 100vw"
                    />
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}
