"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { gsap } from "@/lib/gsap";
import { chapters } from "@/content/home";

/**
 * The six chapters.
 *
 * On a wide screen the chapters are read across rather than down: the section
 * holds still and the sequence travels sideways, which is what makes six
 * panels feel like one continuous argument instead of six stacked sections.
 *
 * On a handheld — and for anyone who has asked for reduced motion — the same
 * six panels are read as a vertical sequence with taller crops. That is not
 * the desktop layout collapsed; it is the composition a thumb-driven, single
 * column context actually wants, and it is why the horizontal treatment is
 * scoped by `gsap.matchMedia` rather than applied everywhere and hidden.
 */
export function ChapterSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) {
      return;
    }

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (railRef.current) {
          gsap.fromTo(
            railRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${distance()}`,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-surface="ink"
      className="flex flex-col overflow-hidden pt-[var(--space-section)] lg:h-[100svh] lg:pt-0"
    >
      <Container className="shrink-0 lg:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow rule>{chapters.eyebrow}</Eyebrow>

            <Heading as="h2" size="title" className="mt-6 max-w-xl">
              {chapters.title}
            </Heading>
          </div>

          <span
            aria-hidden
            className="relative hidden h-px w-56 bg-line-strong lg:block"
          >
            <span
              ref={railRef}
              className="absolute inset-y-0 left-0 w-full origin-left bg-accent"
            />
          </span>
        </div>
      </Container>

      <div className="mt-16 min-h-0 flex-1 lg:mt-14">
        <ol
          ref={trackRef}
          className="flex h-full flex-col lg:w-max lg:flex-row"
        >
          {chapters.panels.map((panel) => (
            <li
              key={panel.id}
              className="flex shrink-0 flex-col lg:h-full lg:w-screen lg:flex-row lg:items-stretch"
            >
              <div className="flex flex-col justify-center px-6 pb-14 md:px-10 lg:w-[52%] lg:px-14 lg:pb-24 lg:pt-0">
                <p
                  className="text-label uppercase text-accent"
                  style={{ letterSpacing: "var(--tracking-label)" }}
                >
                  {panel.index}
                </p>

                <Heading as="h3" size="heading" className="mt-6">
                  {panel.title}
                </Heading>

                <p className="mt-4 font-display text-subheading font-light text-secondary">
                  {panel.lead}
                </p>

                <p className="mt-6 max-w-sm text-small leading-relaxed text-secondary">
                  {panel.body}
                </p>
              </div>

              <div className="relative aspect-4/5 w-full lg:aspect-auto lg:h-full lg:w-[48%]">
                <Image
                  src={panel.image.src}
                  alt={panel.image.alt}
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
