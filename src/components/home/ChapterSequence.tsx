"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { chapters } from "@/content/home";
import { gsap } from "@/lib/gsap";

/**
 * The homepage's signature chapter.
 *
 * On a wide screen, one photographic field holds while the visitor moves
 * through the six ideas that define a house on this coast. The images change
 * in place and the copy behaves like a sequence of architectural annotations,
 * so the interaction reads as one sustained editorial argument rather than
 * six pages stitched into a horizontal rail.
 *
 * Handheld and reduced-motion contexts receive a separate static edition.
 * The architecture and reading order remain identical, while the composition
 * becomes a deliberate vertical sequence with tall, immersive crops.
 */
export function ChapterSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const intro = introRef.current;
    const progress = progressRef.current;

    if (!section || !stage || !intro || !progress) {
      return;
    }

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const images = gsap.utils.toArray<HTMLElement>(
          "[data-chapter-image]",
          stage
        );
        const annotations = gsap.utils.toArray<HTMLElement>(
          "[data-chapter-annotation]",
          stage
        );
        const indexItems = gsap.utils.toArray<HTMLElement>(
          "[data-chapter-index]",
          stage
        );

        if (images.length === 0 || annotations.length === 0) {
          return;
        }

        gsap.set(images, { opacity: 0, scale: 1.045 });
        gsap.set(images[0], { opacity: 1 });
        gsap.set(annotations, { opacity: 0, y: 18 });
        gsap.set(indexItems, { opacity: 0.38 });
        gsap.set(indexItems[0], { opacity: 1, x: 10 });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 4.6}`,
            pin: stage,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline.to(
          intro,
          {
            opacity: 0,
            y: -18,
            duration: 0.36,
            ease: "power2.inOut",
          },
          0.18
        );

        annotations.forEach((annotation, index) => {
          const position = 0.62 + index;
          const image = images[index];
          const previousImage = images[index - 1];
          const previousIndexItem = indexItems[index - 1];

          if (previousIndexItem) {
            timeline.to(
              previousIndexItem,
              { opacity: 0.38, x: 0, duration: 0.25 },
              position
            );
          }

          timeline.to(
            indexItems[index],
            { opacity: 1, x: 10, duration: 0.25 },
            position
          );

          if (previousImage) {
            timeline.to(
              previousImage,
              {
                opacity: 0,
                duration: 0.42,
                ease: "power1.inOut",
              },
              position
            );
          }

          timeline.to(
            image,
            {
              opacity: 1,
              scale: 1,
              duration: 0.92,
            },
            position
          );

          timeline.to(
            annotation,
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
              ease: "power2.out",
            },
            position + 0.08
          );

          if (index < annotations.length - 1) {
            timeline.to(
              annotation,
              {
                opacity: 0,
                y: -14,
                duration: 0.24,
                ease: "power2.out",
              },
              position + 1.04
            );
          }
        });

        timeline.to({}, { duration: 0.5 });

        const progressTween = gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * 4.6}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );

        return () => {
          progressTween.scrollTrigger?.kill();
          progressTween.kill();
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-surface="ink"
      className="relative overflow-hidden"
    >
      <div
        ref={stageRef}
        className="chapter-immersive relative h-[100dvh] overflow-hidden"
      >
        <div className="absolute inset-0">
          {chapters.panels.map((panel, index) => (
            <div
              key={panel.id}
              data-chapter-image
              className={`absolute inset-0 will-change-[transform,opacity] ${
                index === 0 ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={panel.image.src}
                alt={panel.image.alt}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: panel.image.focalPoint }}
              />
            </div>
          ))}
        </div>

        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[color-mix(in_oklab,var(--palette-ink-950)_88%,transparent)] via-[color-mix(in_oklab,var(--palette-ink-950)_54%,transparent)] to-[color-mix(in_oklab,var(--palette-ink-950)_8%,transparent)]"
        />

        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-[color-mix(in_oklab,var(--palette-ink-950)_24%,transparent)] via-transparent to-[color-mix(in_oklab,var(--palette-ink-950)_66%,transparent)]"
        />

        <Container className="relative grid h-full grid-cols-[10rem_1fr] gap-12 pb-10 pt-32 xl:grid-cols-[13rem_1fr]">
          <div className="flex flex-col justify-end border-r border-line pr-8">
            <ol className="flex flex-col gap-7 pb-12">
              {chapters.panels.map((panel) => (
                <li
                  key={panel.id}
                  data-chapter-index
                  className="editorial-index-link flex items-center text-label uppercase text-primary will-change-[transform,opacity]"
                >
                  {panel.title}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex min-w-0 flex-col">
            <div ref={introRef} className="max-w-2xl">
              <Eyebrow rule>{chapters.eyebrow}</Eyebrow>

              <Heading as="h2" size="title" className="mt-7 max-w-xl">
                {chapters.title}
              </Heading>
            </div>

            <ol className="relative mt-auto min-h-[17rem] max-w-2xl">
              {chapters.panels.map((panel) => (
                <li
                  key={panel.id}
                  data-chapter-annotation
                  className="absolute inset-x-0 bottom-0 opacity-0 will-change-[transform,opacity]"
                >
                  <h3 className="text-label uppercase text-accent">
                    {panel.title}
                  </h3>

                  <p className="mt-5 max-w-xl font-display text-[clamp(2.5rem,4.2vw,4.75rem)] font-light leading-[0.98] tracking-display text-primary">
                    {panel.lead}
                  </p>

                  <p className="mt-6 max-w-lg text-body leading-relaxed text-secondary">
                    {panel.body}
                  </p>
                </li>
              ))}
            </ol>

            <span
              aria-hidden
              className="mt-9 block h-px max-w-2xl bg-line-strong"
            >
              <span
                ref={progressRef}
                className="block h-full w-full origin-left scale-x-0 bg-accent"
              />
            </span>
          </div>
        </Container>
      </div>

      <div className="chapter-static py-[var(--space-section)]">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow rule>{chapters.eyebrow}</Eyebrow>

            <Heading as="h2" size="title" className="mt-7 max-w-xl">
              {chapters.title}
            </Heading>
          </div>

          <ol className="mt-16 flex flex-col gap-20">
            {chapters.panels.map((panel) => (
              <li
                key={panel.id}
                className="grid gap-7 sm:grid-cols-[minmax(0,1.45fr)_minmax(14rem,0.55fr)] sm:items-end"
              >
                <div className="relative aspect-4/5 overflow-hidden bg-surface-sunken sm:aspect-16/10">
                  <Image
                    src={panel.image.src}
                    alt={panel.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: panel.image.focalPoint }}
                  />
                </div>

                <div className="pb-2">
                  <h3 className="text-label uppercase text-accent">
                    {panel.title}
                  </h3>

                  <p className="mt-4 font-display text-subheading font-light leading-snug text-primary">
                    {panel.lead}
                  </p>

                  <p className="mt-4 max-w-sm text-small leading-relaxed text-secondary">
                    {panel.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </div>
    </section>
  );
}
