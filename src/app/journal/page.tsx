import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { sortedArticles } from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd } from "@/seo/jsonLd";
import { revealDelay } from "@/utils/motion";

const hero = {
  src: "/images/collections/journal.jpg",
  alt: "A desk with survey drawings, a stone sample and a notebook, lit by flat north light.",
};

export const metadata = createMetadata({
  title: "Journal",
  description:
    "Market notes, buying and selling guides, land checklists and material studies from Velora Properties on the Vellan Coast.",
  canonical: "/journal",
  image: hero.src,
  imageAlt: hero.alt,
  keywords: [
    "Vellan Coast market",
    "buying guide coastal property",
    "selling a designed house",
    "coastal land checklist",
  ],
});

export default function JournalPage() {
  const [lead, ...rest] = sortedArticles();

  return (
    <Page>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
        ])}
      />

      <PageHero
        eyebrow="The Journal"
        title="What we know about this coast, written down"
        lead="Market notes that are deliberately unexciting, guides to a process that takes longer here than elsewhere, and the occasional argument about materials."
        media={hero}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Journal", href: "/journal" },
        ]}
        size="compact"
      />

      <Section surface="bone">
        <Container>
          <Reveal>
            <ArticleCard
              article={lead}
              emphasis="feature"
              sizes="(min-width: 1024px) 80vw, 100vw"
            />
          </Reveal>

          <ul className="mt-24 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, index) => (
              <li key={article.slug}>
                <Reveal style={revealDelay(index % 3)}>
                  <ArticleCard article={article} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </Page>
  );
}
