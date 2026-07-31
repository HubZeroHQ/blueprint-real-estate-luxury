"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { gsap } from "@/lib/gsap";
import { hero } from "@/content/home";

/**
 * The opening frame.
 *
 * A single held shot of the coast, a title that arrives in reading order, and
 * one instruction. The only scroll-linked movement is a slow parallax on the
 * image, which exists to make the hero feel like a plate the page moves past
 * rather than a banner it scrolls away — and which is scoped out entirely for
 * anyone who has asked for reduced motion.
 */
export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(mediaRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(cueRef.current, {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "18% top",
          scrub: true,
        },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-surface="ink"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <div ref={mediaRef} data-hero-media className="absolute inset-0">
        <Image
          src={hero.media.src}
          alt={hero.media.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-[color-mix(in_oklab,var(--palette-ink-950)_55%,transparent)] via-[color-mix(in_oklab,var(--palette-ink-950)_18%,transparent)] to-[color-mix(in_oklab,var(--palette-ink-950)_88%,transparent)]"
      />

      <Container className="relative pb-24 pt-40 md:pb-28">
        <div data-hero-follow style={{ "--index": 0 } as CSSProperties}>
          <Eyebrow rule>{hero.eyebrow}</Eyebrow>
        </div>

        <Heading as="h1" size="hero" className="mt-8 max-w-5xl">
          {hero.lines.map((line, index) => (
            <span
              key={line}
              data-hero-line
              style={{ "--index": index } as CSSProperties}
            >
              {line}
            </span>
          ))}
        </Heading>

        <p
          data-hero-follow
          style={{ "--index": 1 } as CSSProperties}
          className="mt-10 max-w-lg text-lead font-light leading-relaxed text-secondary"
        >
          {hero.lead}
        </p>

        <div
          data-hero-follow
          style={{ "--index": 2 } as CSSProperties}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <Button href={hero.primaryAction.href}>
              {hero.primaryAction.label}
            </Button>
          </Magnetic>

          <Button href={hero.secondaryAction.href} variant="outline">
            {hero.secondaryAction.label}
          </Button>
        </div>
      </Container>

      <div
        ref={cueRef}
        className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center md:flex"
      >
        <span
          className="text-label uppercase text-muted"
          style={{ letterSpacing: "var(--tracking-label)" }}
        >
          {hero.scrollCue}
        </span>
      </div>
    </section>
  );
}
