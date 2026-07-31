import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";
import { NeighbourhoodCard } from "@/components/neighbourhoods/NeighbourhoodCard";
import { neighbourhoodsWithCounts } from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd } from "@/seo/jsonLd";
import { revealDelay } from "@/utils/motion";

const hero = {
  src: "/images/collections/neighbourhoods.jpg",
  alt: "The Vellan Coast seen from the air in flat morning light, headland, bay and estuary in one frame.",
};

export const metadata = createMetadata({
  title: "Neighbourhoods on the Vellan Coast",
  description:
    "Guides to the five places Velora Properties builds on: Trevance Head, Carrowen Bay, Wynstowe, the Alderleigh Valley and Penhallow Point.",
  canonical: "/neighbourhoods",
  image: hero.src,
  imageAlt: hero.alt,
  keywords: [
    "Vellan Coast neighbourhoods",
    "Trevance Head",
    "Carrowen Bay",
    "Wynstowe",
    "coastal area guides",
  ],
});

export default function NeighbourhoodsPage() {
  const places = neighbourhoodsWithCounts();

  return (
    <Page>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Neighbourhoods", path: "/neighbourhoods" },
        ])}
      />

      <PageHero
        eyebrow="The coast"
        title="Five places, and what each one asks of you"
        lead="Twenty miles from the northern headland to the southern point. The right one depends on how much weather you want, how far you will drive for bread, and whether you would rather have land or a horizon."
        media={hero}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Neighbourhoods", href: "/neighbourhoods" },
        ]}
        size="compact"
      />

      <Section surface="bone">
        <Container>
          <ul className="grid gap-x-12 gap-y-24 lg:grid-cols-2">
            {places.map((place, index) => (
              <li
                key={place.slug}
                className={index % 3 === 0 ? "lg:col-span-2" : undefined}
              >
                <Reveal style={revealDelay(index % 2)}>
                  <NeighbourhoodCard
                    neighbourhood={place}
                    meta={`${place.residenceCount} ${
                      place.residenceCount === 1 ? "residence" : "residences"
                    } represented here`}
                    sizes={
                      index % 3 === 0
                        ? "(min-width: 1024px) 80vw, 100vw"
                        : "(min-width: 1024px) 45vw, 100vw"
                    }
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </Page>
  );
}
