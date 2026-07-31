import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { orbit } from "@/content/home";
import { revealDelay } from "@/utils/motion";

/**
 * The signature residence study.
 *
 * The former real-time model asked visitors to compare prototype geometry
 * with campaign-grade photography. This presentation makes one quieter,
 * more credible choice: the aerial establishes the whole site, while two
 * supporting plates move closer to material and water. The annotations remain
 * the same architectural argument, now set beneath imagery that can sustain
 * close scrutiny on every device.
 */
export function OrbitSequence() {
  return (
    <section
      data-surface="ink"
      className="relative py-[var(--space-section)]"
    >
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow rule>{orbit.eyebrow}</Eyebrow>

          <Heading as="h2" size="title" className="mt-7 max-w-2xl">
            {orbit.title}
          </Heading>

          <p className="mt-6 max-w-lg text-lead font-light leading-relaxed text-secondary">
            {orbit.lead}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-3 lg:grid-cols-[1.8fr_1fr]">
          <Reveal
            className="relative aspect-4/5 overflow-hidden bg-surface-sunken md:aspect-16/10 lg:aspect-auto lg:min-h-[42rem]"
          >
            <Image
              src={orbit.still.src}
              alt={orbit.still.alt}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover"
            />

            <span
              aria-hidden
              className="absolute inset-0 ring-1 ring-inset ring-line"
            />
          </Reveal>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:grid-rows-2">
            {orbit.studyImages.map((image, index) => (
              <Reveal
                key={image.src}
                style={revealDelay(index + 1)}
                className="relative aspect-4/5 overflow-hidden bg-surface-sunken lg:aspect-auto"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 31vw, 50vw"
                  className="object-cover"
                />

                <span
                  aria-hidden
                  className="absolute inset-0 ring-1 ring-inset ring-line"
                />
              </Reveal>
            ))}
          </div>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-5">
          {orbit.annotations.map((annotation, index) => (
            <li key={annotation.id}>
              <Reveal style={revealDelay(index)}>
                <p className="text-label uppercase text-accent">
                  {annotation.label}
                </p>

                <p className="mt-3 text-small leading-relaxed text-secondary">
                  {annotation.detail}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex justify-start lg:justify-end">
          <Button href={orbit.action.href} variant="outline">
            {orbit.action.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
