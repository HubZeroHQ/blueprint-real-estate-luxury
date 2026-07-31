import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { advisors } from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd } from "@/seo/jsonLd";
import { revealDelay } from "@/utils/motion";

const hero = {
  src: "/images/collections/advisors.jpg",
  alt: "The map room of the Velora atelier, flat files and rolled drawings lit by a tall quayside window.",
};

export const metadata = createMetadata({
  title: "Advisors",
  description:
    "The four people who answer enquiries at Velora Properties, and the parts of the Vellan Coast each of them covers.",
  canonical: "/advisors",
  image: hero.src,
  imageAlt: hero.alt,
  keywords: [
    "Vellan Coast estate agents",
    "property advisors",
    "Velora Properties team",
  ],
});

export default function AdvisorsPage() {
  return (
    <Page>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Advisors", path: "/advisors" },
        ])}
      />

      <PageHero
        eyebrow="The people"
        title="Four people, and no call centre"
        lead="Every enquiry is read by one of the four, and answered by whoever's part of the coast it concerns. Each residence is represented by one advisor, and the number shown on it is the one that reaches them."
        media={hero}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advisors", href: "/advisors" },
        ]}
        size="compact"
      />

      <Section surface="bone">
        <Container>
          <ul className="grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-4">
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
    </Page>
  );
}
