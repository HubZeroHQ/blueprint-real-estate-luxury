import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  Breadcrumbs,
  breadcrumbEntries,
} from "@/components/shared/Breadcrumbs";
import { Reveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { ArticleBody } from "@/components/journal/ArticleBody";
import { ArticleCard } from "@/components/journal/ArticleCard";
import {
  articles,
  findArticle,
  getAdvisor,
  sortedArticles,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/seo/jsonLd";
import { formatDate } from "@/utils/format";
import { revealDelay } from "@/utils/motion";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    return createMetadata({ title: "Article not found" });
  }

  return createMetadata({
    title: article.title,
    description: article.excerpt,
    canonical: `/journal/${article.slug}`,
    image: article.hero.src,
    imageAlt: article.hero.alt,
    type: "article",
    publishedTime: article.publishedAt,
    keywords: [article.category, "Vellan Coast", "Velora Properties"],
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    notFound();
  }

  const author = getAdvisor(article.author);
  const more = sortedArticles()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Journal", href: "/journal" },
    { label: article.title, href: `/journal/${article.slug}` },
  ];

  return (
    <Page>
      <JsonLd
        data={[
          articleJsonLd(article, author),
          breadcrumbJsonLd(breadcrumbEntries(breadcrumbs)),
        ]}
      />

      <article>
        <section
          data-surface="ink"
          className="pb-[var(--space-section-tight)] pt-40 md:pt-44"
        >
          <Container size="narrow">
            <Breadcrumbs items={breadcrumbs} className="mb-12" />

            <Eyebrow rule>{article.category}</Eyebrow>

            <Heading as="h1" size="display" className="mt-7">
              {article.title}
            </Heading>

            <p className="mt-8 text-lead font-light leading-relaxed text-secondary">
              {article.excerpt}
            </p>

            <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-muted">
              <Link
                href={`/advisors/${author.slug}`}
                className="text-secondary hover:text-primary"
              >
                {author.name}
              </Link>

              <span aria-hidden>·</span>

              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>

              <span aria-hidden>·</span>

              <span>{article.readingMinutes} minute read</span>
            </p>
          </Container>
        </section>

        <Section surface="bone" spacing="tight">
          <Container>
            <Reveal
              data-motion="mask"
              className="relative aspect-16/9 w-full overflow-hidden bg-surface-sunken"
            >
              <Image
                src={article.hero.src}
                alt={article.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 80vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </Container>

          <Container size="narrow" className="mt-20">
            <ArticleBody blocks={article.body} />

            <div className="mt-20 border-t border-line pt-12">
              <Eyebrow>Written by</Eyebrow>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link
                  href={`/advisors/${author.slug}`}
                  className="relative aspect-square w-16 shrink-0 overflow-hidden bg-surface-sunken"
                >
                  <Image
                    src={author.portrait.src}
                    alt={author.portrait.alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </Link>

                <div>
                  <p className="font-display text-subheading font-light">
                    <Link
                      href={`/advisors/${author.slug}`}
                      className="hover:text-accent"
                    >
                      {author.name}
                    </Link>
                  </p>

                  <p className="text-small text-muted">{author.role}</p>
                </div>

                <div className="ml-auto">
                  <Button href="/contact" variant="outline" size="sm">
                    Make an enquiry
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </article>

      <Section surface="ink" spacing="tight">
        <Container>
          <Eyebrow as="h2" rule>More from the Journal</Eyebrow>

          <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((item, index) => (
              <li key={item.slug}>
                <Reveal style={revealDelay(index)}>
                  <ArticleCard article={item} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </Page>
  );
}
