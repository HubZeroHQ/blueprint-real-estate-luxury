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
import { ResidenceCard } from "@/components/residences/ResidenceCard";
import { ArticleCard } from "@/components/journal/ArticleCard";
import {
  advisors,
  articlesByAuthor,
  findAdvisor,
  getNeighbourhood,
  residencesForAdvisor,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { advisorJsonLd, breadcrumbJsonLd } from "@/seo/jsonLd";
import { telHref } from "@/utils/format";
import { revealDelay } from "@/utils/motion";

interface AdvisorPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return advisors.map((advisor) => ({ slug: advisor.slug }));
}

export async function generateMetadata({ params }: AdvisorPageProps) {
  const { slug } = await params;
  const advisor = findAdvisor(slug);

  if (!advisor) {
    return createMetadata({ title: "Advisor not found" });
  }

  return createMetadata({
    title: `${advisor.name}, ${advisor.role}`,
    description: `${advisor.name} covers ${advisor.focus.toLowerCase()} at Velora Properties on the Vellan Coast.`,
    canonical: `/advisors/${advisor.slug}`,
    image: advisor.portrait.src,
    imageAlt: advisor.portrait.alt,
    keywords: [advisor.name, "Vellan Coast", "property advisor"],
  });
}

export default async function AdvisorPage({ params }: AdvisorPageProps) {
  const { slug } = await params;
  const advisor = findAdvisor(slug);

  if (!advisor) {
    notFound();
  }

  const represented = residencesForAdvisor(advisor.slug);
  const written = articlesByAuthor(advisor.slug);
  const places = advisor.neighbourhoods.map(getNeighbourhood);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Advisors", href: "/advisors" },
    { label: advisor.name, href: `/advisors/${advisor.slug}` },
  ];

  return (
    <Page>
      <JsonLd
        data={[
          advisorJsonLd(advisor),
          breadcrumbJsonLd(breadcrumbEntries(breadcrumbs)),
        ]}
      />

      <section
        data-surface="ink"
        className="pb-[var(--space-section-tight)] pt-40 md:pt-44"
      >
        <Container>
          <Breadcrumbs items={breadcrumbs} className="mb-12" />

          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
            <Reveal data-motion="mask" className="relative aspect-4/5">
              <Image
                src={advisor.portrait.src}
                alt={advisor.portrait.alt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </Reveal>

            <Reveal className="flex flex-col justify-center">
              <Eyebrow rule>{advisor.role}</Eyebrow>

              <Heading as="h1" size="display" className="mt-7">
                {advisor.name}
              </Heading>

              <p className="mt-8 max-w-xl text-lead font-light leading-relaxed text-secondary">
                {advisor.focus}
              </p>

              <dl className="mt-12 grid gap-8 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <dt
                    className="text-label uppercase text-muted"
                    style={{ letterSpacing: "var(--tracking-label)" }}
                  >
                    Direct line
                  </dt>

                  <dd>
                    <a
                      href={telHref(advisor.phone)}
                      className="text-body text-primary hover:text-accent"
                    >
                      {advisor.phone}
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col gap-2">
                  <dt
                    className="text-label uppercase text-muted"
                    style={{ letterSpacing: "var(--tracking-label)" }}
                  >
                    Email
                  </dt>

                  <dd>
                    <a
                      href={`mailto:${advisor.email}`}
                      className="break-all text-body text-primary hover:text-accent"
                    >
                      {advisor.email}
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col gap-2">
                  <dt
                    className="text-label uppercase text-muted"
                    style={{ letterSpacing: "var(--tracking-label)" }}
                  >
                    With Velora since
                  </dt>

                  <dd className="text-body text-primary">{advisor.joined}</dd>
                </div>

                <div className="flex flex-col gap-2">
                  <dt
                    className="text-label uppercase text-muted"
                    style={{ letterSpacing: "var(--tracking-label)" }}
                  >
                    Covers
                  </dt>

                  <dd className="flex flex-wrap gap-x-3 gap-y-1">
                    {places.map((place, index) => (
                      <span key={place.slug} className="text-body">
                        <Link
                          href={`/neighbourhoods/${place.slug}`}
                          className="text-primary hover:text-accent"
                        >
                          {place.name}
                        </Link>

                        {index < places.length - 1 ? (
                          <span aria-hidden className="text-muted">
                            {" "}
                            ·
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section surface="bone">
        <Container size="narrow">
          <Eyebrow rule>Background</Eyebrow>

          <div className="mt-10 flex flex-col gap-6 text-body leading-relaxed text-secondary">
            {advisor.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12">
            <Button href="/contact">Make an enquiry</Button>
          </div>
        </Container>
      </Section>

      {represented.length > 0 ? (
        <Section surface="ink" spacing="tight">
          <Container>
            <Eyebrow rule>Represented by {advisor.name}</Eyebrow>

            <ul className="mt-16 grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
              {represented.map((residence, index) => (
                <li key={residence.slug}>
                  <Reveal style={revealDelay(index)}>
                    <ResidenceCard residence={residence} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {written.length > 0 ? (
        <Section surface="bone" spacing="tight">
          <Container>
            <Eyebrow rule>Written for the Journal</Eyebrow>

            <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {written.map((article, index) => (
                <li key={article.slug}>
                  <Reveal style={revealDelay(index)}>
                    <ArticleCard article={article} />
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
