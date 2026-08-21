import Image from "next/image";
import Link from "next/link";

import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";
import { HomeHero } from "@/components/home/HomeHero";
import { ChapterSequence } from "@/components/home/ChapterSequence";
import { Measures } from "@/components/home/Measures";
import { Testimonials } from "@/components/home/Testimonials";
import { OrbitSequence } from "@/components/signature/OrbitSequence";
import { ResidenceCard } from "@/components/residences/ResidenceCard";
import { NeighbourhoodCard } from "@/components/neighbourhoods/NeighbourhoodCard";
import {
  coast,
  invitation,
  portfolio,
  practice,
  statement,
} from "@/content/home";
import {
  neighbourhoodsWithCounts,
  residences,
  residencesByAvailability,
} from "@/content";
import { revealDelay } from "@/utils/motion";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({ canonical: "/" });

/**
 * The home page is one journey rather than a stack of sections:
 *
 *   the coast       — an establishing frame
 *   the practice    — stated once, plainly
 *   one residence   — examined in full, in a single camera move
 *   the portfolio   — what is available now
 *   six chapters    — what living here actually involves
 *   the evidence    — four numbers, then three voices
 *   the invitation  — one action
 */
export default function HomePage() {
  const available = residencesByAvailability(["for-sale", "seasonal"]).slice(
    0,
    3
  );
  const places = neighbourhoodsWithCounts();

  return (
    <Page>
      <HomeHero />

      <Section surface="bone">
        <Container>
          <Reveal>
            <Eyebrow rule>{statement.eyebrow}</Eyebrow>

            <Heading as="p" size="title" className="mt-10 max-w-4xl">
              {statement.text}
            </Heading>

            <p className="mt-10 text-small text-muted">{statement.note}</p>
          </Reveal>
        </Container>
      </Section>

      <OrbitSequence />

      <Section surface="bone">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow rule>{portfolio.eyebrow}</Eyebrow>

              <Heading as="h2" size="title" className="mt-6 max-w-xl">
                {portfolio.title(available.length, residences.length)}
              </Heading>
            </div>

            <Button href={portfolio.action.href} variant="outline">
              {portfolio.action.label}
            </Button>
          </div>

          <ul className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-12">
            {available.map((residence, index) => (
              <li
                key={residence.slug}
                className={
                  index === 0
                    ? "md:col-span-8"
                    : index === 1
                      ? "md:col-span-4 md:pt-28"
                      : "md:col-span-5 md:col-start-7"
                }
              >
                <Reveal style={revealDelay(index)}>
                  <ResidenceCard
                    residence={residence}
                    emphasis={index === 0 ? "feature" : "default"}
                    sizes={index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ChapterSequence />

      <Measures />

      <Section surface="ink">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow rule>{coast.eyebrow}</Eyebrow>

              <Heading as="h2" size="title" className="mt-6 max-w-xl">
                {coast.title(places.length)}
              </Heading>
            </div>

            <Button href={coast.action.href} variant="outline">
              {coast.action.label}
            </Button>
          </div>

          <ul className="mt-20 grid gap-x-10 gap-y-20 lg:grid-cols-12 lg:items-start">
            {places.slice(0, 2).map((place, index) => (
              <li key={place.slug} className={index === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:pt-36"}>
                <Reveal style={revealDelay(index)}>
                  <NeighbourhoodCard
                    neighbourhood={place}
                    meta={`${place.residenceCount} ${
                      place.residenceCount === 1 ? "residence" : "residences"
                    } represented here`}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                  />
                </Reveal>
              </li>
            ))}
          </ul>

          <ul className="mt-20 grid border-t border-line sm:grid-cols-3">
            {places.slice(2).map((place) => (
              <li key={place.slug} className="border-b border-line sm:border-b-0">
                <Link
                  href={`/neighbourhoods/${place.slug}`}
                  className="group flex h-full flex-col gap-3 py-8 pr-8"
                >
                  <span className="text-label uppercase text-accent">
                    {place.position}
                  </span>

                  <span className="font-display text-subheading font-light transition-colors duration-[var(--duration-fast)] group-hover:text-accent">
                    {place.name}
                  </span>

                  <span className="max-w-xs text-small leading-relaxed text-secondary">
                    {place.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section surface="bone">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <Reveal>
              <Eyebrow rule>{practice.eyebrow}</Eyebrow>

              <Heading as="h2" size="title" className="mt-6 max-w-lg">
                {practice.title}
              </Heading>

              <div className="mt-8 flex max-w-md flex-col gap-6 text-body leading-relaxed text-secondary">
                {practice.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10">
                <Button href={practice.action.href} variant="outline">
                  {practice.action.label}
                </Button>
              </div>
            </Reveal>

            <Reveal
              data-motion="mask"
              className="relative aspect-4/5 lg:aspect-3/4"
            >
              <Image
                src={practice.image.src}
                alt={practice.image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Testimonials />

      <Section surface="bone">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow rule>{invitation.eyebrow}</Eyebrow>

            <Heading as="h2" size="display" className="mt-8">
              {invitation.title}
            </Heading>

            <p className="mt-8 text-lead font-light leading-relaxed text-secondary">
              {invitation.body}
            </p>

            <div className="mt-12">
              <Button href={invitation.action.href}>
                {invitation.action.label}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </Page>
  );
}
