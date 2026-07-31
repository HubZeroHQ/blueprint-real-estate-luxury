import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import {
  breadcrumbEntries,
  type Breadcrumb,
} from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { ResidenceFilters } from "@/components/residences/ResidenceFilters";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";
import {
  neighbourhoods,
  residences,
  residencesByAvailability,
  sortResidences,
} from "@/content";
import { breadcrumbJsonLd } from "@/seo/jsonLd";
import type { ResidenceCollection } from "@/content/collections";

interface ResidenceCollectionPageProps {
  collection: ResidenceCollection;
  breadcrumbs: Breadcrumb[];
}

/**
 * The shape shared by all three ways into the portfolio.
 *
 * The three collections differ in their copy, their crop and their filter,
 * which is exactly what makes them worth being three pages. Everything they
 * have in common — the hero, the filters, the closing note — is composed
 * here rather than copied into each route.
 */
export function ResidenceCollectionPage({
  collection,
  breadcrumbs,
}: ResidenceCollectionPageProps) {
  const listed = collection.availability
    ? residencesByAvailability(collection.availability)
    : sortResidences(residences);

  return (
    <Page>
      <JsonLd data={breadcrumbJsonLd(breadcrumbEntries(breadcrumbs))} />

      <PageHero
        eyebrow={collection.eyebrow}
        title={collection.title}
        lead={collection.lead}
        media={collection.hero}
        breadcrumbs={breadcrumbs}
        size="compact"
      />

      <Section surface="bone">
        <Container>
          <ResidenceFilters
            residences={listed}
            neighbourhoods={neighbourhoods}
            lockedAvailability={collection.availability}
          />
        </Container>
      </Section>

      <Section surface="ink" spacing="tight">
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
            <Heading as="h2" size="heading" className="max-w-sm">
              What is listed, and what is not
            </Heading>

            <div className="flex flex-col gap-6">
              {collection.note.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-body leading-relaxed text-secondary"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-4">
                <Button href="/contact" variant="outline">
                  Register your requirements
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </Page>
  );
}
