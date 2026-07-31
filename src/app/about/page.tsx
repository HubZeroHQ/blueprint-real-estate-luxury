import Image from "next/image";

import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { AdvisorCard } from "@/components/advisors/AdvisorCard";
import { about } from "@/content/about";
import { advisors } from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { breadcrumbJsonLd } from "@/seo/jsonLd";
import { revealDelay } from "@/utils/motion";

export const metadata = createMetadata({
  title: "About Velora Properties",
  description:
    "Velora Properties completes four to six coastal residences a year on twenty miles of the Vellan Coast, and represents everything it builds.",
  canonical: "/about",
  image: about.hero.src,
  imageAlt: about.hero.alt,
  keywords: [
    "Velora Properties",
    "coastal developer",
    "Vellan Coast practice",
    "architect-led developer",
  ],
});

export default function AboutPage() {
  return (
    <Page>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        lead={about.lead}
        media={about.hero}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      <Section surface="bone">
        <Container size="narrow">
          <div className="flex flex-col gap-6 text-body leading-relaxed text-secondary">
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="ink" spacing="tight">
        <Container>
          <Eyebrow rule>Seventeen years</Eyebrow>

          <ol className="mt-16 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {about.timeline.map((entry, index) => (
              <li key={entry.year}>
                <Reveal
                  style={revealDelay(index % 3)}
                  className="flex h-full flex-col gap-4 border-t border-line py-10 pr-8"
                >
                  <span className="font-display text-heading font-light text-accent">
                    {entry.year}
                  </span>

                  <span className="font-display text-subheading font-light text-primary">
                    {entry.title}
                  </span>

                  <span className="text-small leading-relaxed text-secondary">
                    {entry.detail}
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section surface="bone">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
            <div>
              <Eyebrow rule>{about.principlesEyebrow}</Eyebrow>

              <Heading as="h2" size="title" className="mt-6 max-w-xs">
                Four rules we have not broken
              </Heading>
            </div>

            <ul className="flex flex-col">
              {about.principles.map((principle, index) => (
                <li key={principle.title}>
                  <Reveal
                    style={revealDelay(index, 70)}
                    className="flex flex-col gap-3 border-b border-line py-8 first:border-t"
                  >
                    <Heading as="h3" size="subheading">
                      {principle.title}
                    </Heading>

                    <p className="max-w-xl text-small leading-relaxed text-secondary">
                      {principle.detail}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section surface="ink">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <Reveal
              data-motion="mask"
              className="relative aspect-4/3 overflow-hidden"
            >
              <Image
                src={about.atelier.image.src}
                alt={about.atelier.image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </Reveal>

            <Reveal>
              <Eyebrow rule>{about.atelier.eyebrow}</Eyebrow>

              <Heading as="h2" size="title" className="mt-6 max-w-md">
                {about.atelier.title}
              </Heading>

              <p className="mt-8 max-w-md text-body leading-relaxed text-secondary">
                {about.atelier.body}
              </p>

              <div className="mt-10">
                <Button href="/contact" variant="outline">
                  Arrange a visit
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section surface="bone" spacing="tight">
        <Container>
          <Eyebrow as="h2" rule>The four of us</Eyebrow>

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

      {/*
        Provenance. Deliberately the quietest section on the page: present and
        honest, in the same register as a template credit, and never competing
        with the brand it accompanies.
      */}
      <Section surface="bone" spacing="tight">
        <Container>
          <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <div>
              <Eyebrow>{about.provenance.eyebrow}</Eyebrow>

              <p className="mt-4 font-display text-subheading font-light text-primary">
                {about.provenance.title}
              </p>
            </div>

            <div className="flex flex-col gap-4 text-small leading-relaxed text-muted">
              {about.provenance.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <p>
                <a
                  href={about.provenance.action.href}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="text-secondary underline underline-offset-4 hover:text-primary"
                >
                  {about.provenance.action.label}
                </a>
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </Page>
  );
}
