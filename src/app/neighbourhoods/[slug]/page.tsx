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
import { ResidenceCard } from "@/components/residences/ResidenceCard";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import {
  advisorsForNeighbourhood,
  findNeighbourhood,
  neighbourhoods,
  residencesInNeighbourhood,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd, placeJsonLd } from "@/seo/jsonLd";
import { revealDelay } from "@/utils/motion";

interface NeighbourhoodPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return neighbourhoods.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({ params }: NeighbourhoodPageProps) {
  const { slug } = await params;
  const place = findNeighbourhood(slug);

  if (!place) {
    return createMetadata({ title: "Neighbourhood not found" });
  }

  return createMetadata({
    title: `${place.name}, Vellan Coast`,
    description: place.summary,
    canonical: `/neighbourhoods/${place.slug}`,
    image: place.hero.src,
    imageAlt: place.hero.alt,
    keywords: [
      `${place.name} property`,
      `${place.name} houses`,
      "Vellan Coast",
      "coastal neighbourhood guide",
    ],
  });
}

export default async function NeighbourhoodPage({
  params,
}: NeighbourhoodPageProps) {
  const { slug } = await params;
  const place = findNeighbourhood(slug);

  if (!place) {
    notFound();
  }

  const here = residencesInNeighbourhood(place.slug);
  const advisors = advisorsForNeighbourhood(place.slug);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Neighbourhoods", href: "/neighbourhoods" },
    { label: place.name, href: `/neighbourhoods/${place.slug}` },
  ];

  return (
    <Page>
      <JsonLd
        data={[
          placeJsonLd(place),
          breadcrumbJsonLd(breadcrumbEntries(breadcrumbs)),
        ]}
      />

      <PageHero
        eyebrow={place.position}
        title={place.name}
        lead={place.summary}
        media={place.hero}
        breadcrumbs={breadcrumbs}
      />

      <Section surface="bone">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
            <Reveal>
              <Eyebrow rule>The place</Eyebrow>

              <div className="mt-10 flex flex-col gap-6 text-body leading-relaxed text-secondary">
                {place.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="flex flex-col gap-16">
              <Reveal>
                <Eyebrow rule>What it is like</Eyebrow>

                <ul className="mt-10 flex flex-col">
                  {place.character.map((line) => (
                    <li
                      key={line}
                      className="border-b border-line py-5 text-small leading-relaxed text-secondary first:border-t"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal>
                <Eyebrow rule>Getting there</Eyebrow>

                <dl className="mt-10 flex flex-col">
                  {place.connections.map((connection) => (
                    <div
                      key={connection.label}
                      className="flex items-baseline justify-between gap-6 border-b border-line py-5 first:border-t"
                    >
                      <dt className="text-small text-secondary">
                        {connection.label}
                      </dt>

                      <dd className="text-right text-small text-primary">
                        {connection.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="ink">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow rule>Represented here</Eyebrow>

              <Heading as="h2" size="title" className="mt-6 max-w-xl">
                {here.length === 0
                  ? `Nothing available at ${place.name} today`
                  : `${here.length} ${
                      here.length === 1 ? "residence" : "residences"
                    } at ${place.name}`}
              </Heading>
            </div>

            <Button href="/residences" variant="outline">
              All residences
            </Button>
          </div>

          {here.length > 0 ? (
            <ul className="mt-20 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
              {here.map((residence, index) => (
                <li key={residence.slug}>
                  <Reveal style={revealDelay(index)}>
                    <ResidenceCard residence={residence} />
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-16 max-w-xl border-t border-line pt-12">
              <p className="text-body leading-relaxed text-secondary">
                Velora builds four to six houses a year across the whole coast,
                so any single neighbourhood is empty more often than not. Tell
                us that {place.name} is where you want to be and we will let you
                know what is coming, usually several months before it is
                finished.
              </p>

              <div className="mt-10">
                <Button href="/contact">Register your requirements</Button>
              </div>
            </div>
          )}
        </Container>
      </Section>

      {advisors.length > 0 ? (
        <Section surface="bone" spacing="tight">
          <Container>
            <Eyebrow as="h2" rule>Who to speak to about {place.name}</Eyebrow>

            <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
              {advisors.map((advisor, index) => (
                <li key={advisor.slug}>
                  <Reveal style={revealDelay(index)}>
                    <AdvisorCard advisor={advisor} />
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
