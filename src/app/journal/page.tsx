import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { sortedArticles } from "@/content";
import { pageHeroes } from "@/content/collections";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd } from "@/seo/jsonLd";
import { revealDelay } from "@/utils/motion";

const hero = pageHeroes.journal;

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
              headingLevel="h2"
              sizes="(min-width: 1024px) 80vw, 100vw"
            />
          </Reveal>

          <ul className="mt-28 grid gap-x-10 gap-y-24 md:grid-cols-12">
            {rest.map((article, index) => (
              <li
                key={article.slug}
                className={
                  index % 4 === 0
                    ? "md:col-span-7"
                    : index % 4 === 1
                      ? "md:col-span-5 md:pt-24"
                      : index % 4 === 2
                        ? "md:col-span-4 md:col-start-2"
                        : "md:col-span-6 md:col-start-7"
                }
              >
                <Reveal style={revealDelay(index % 3)}>
                  <ArticleCard article={article} headingLevel="h2" />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </Page>
  );
}
