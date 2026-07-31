"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { useRenderCapability } from "@/hooks/useRenderCapability";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { orbit } from "@/content/home";
import { cn } from "@/utils/cn";

const OrbitCanvas = dynamic(() => import("./OrbitCanvas"), { ssr: false });

/**
 * The signature experience.
 *
 * One residence, circled once by a camera the visitor is driving with the
 * scroll wheel, then flown in to the entrance. It is the only pinned,
 * scrubbed sequence of its kind in the blueprint — the horizontal chapter
 * that follows is deliberately quieter, because a page with two competing
 * signature moments has none.
 *
 * There are two complete versions of this section, and the second is not a
 * fallback in the apologetic sense:
 *
 *   still      — the composed aerial photograph with every annotation set
 *                beneath it as running text. Reduced motion, a device that
 *                cannot carry the scene, and the server all get this.
 *   immersive  — the same content, with the photograph replaced by a live
 *                camera move and the annotations timed to what it is
 *                looking at.
 *
 * The still version is what renders first in every case, so nobody sees a
 * blank frame while a device is measured, and nobody is shown something
 * their hardware cannot finish.
 */
export function OrbitSequence() {
  const { tier, quality } = useRenderCapability();

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const annotationsRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);

  const progressRef = useRef(0);
  const invalidateRef = useRef<(() => void) | null>(null);

  const immersive = tier === "immersive";

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (!immersive || !section || !stage) {
      return;
    }

    const context = gsap.context(() => {
      const annotations = gsap.utils.toArray<HTMLElement>(
        "[data-annotation]",
        annotationsRef.current
      );

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          // Four viewports of scroll for one revolution: slow enough that
          // the building is read rather than spun.
          end: () => `+=${window.innerHeight * 4}`,
          scrub: 1.1,
          pin: stage,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            invalidateRef.current?.();
          },
        },
      });

      // A timeline exactly one unit long lets every annotation be placed at
      // the same position it occupies in the camera path.
      timeline.to({}, { duration: 1 });

      if (railRef.current) {
        timeline.fromTo(
          railRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 1 },
          0
        );
      }

      annotations.forEach((element) => {
        const from = Number(element.dataset.from ?? 0);
        const to = Number(element.dataset.to ?? 1);
        const hold = 0.05;

        timeline
          .fromTo(
            element,
            { autoAlpha: 0, y: 22 },
            { autoAlpha: 1, y: 0, duration: hold },
            from
          )
          .to(
            element,
            { autoAlpha: 0, y: -22, duration: hold },
            Math.max(from + hold, to - hold)
          );
      });
    }, section);

    return () => {
      context.revert();
      ScrollTrigger.refresh();
    };
  }, [immersive]);

  return (
    <section ref={sectionRef} data-surface="ink" className="relative">
      <div
        ref={stageRef}
        className={cn(
          "relative flex w-full flex-col justify-between overflow-hidden",
          // Pinned, the stage is exactly a viewport. Static, it grows to fit
          // the annotations rather than clipping them on a short screen.
          immersive ? "h-[100svh]" : "min-h-[100svh]"
        )}
      >
        <Image
          src={orbit.still.src}
          alt={immersive ? "" : orbit.still.alt}
          aria-hidden={immersive || undefined}
          fill
          sizes="100vw"
          className="object-cover"
          priority={false}
        />

        {immersive ? (
          <div className="absolute inset-0" aria-hidden>
            <OrbitCanvas
              progressRef={progressRef}
              invalidateRef={invalidateRef}
              quality={quality}
            />
          </div>
        ) : null}

        {/* A quiet gradient so type stays legible over any frame of the move. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[color-mix(in_oklab,var(--palette-ink-950)_62%,transparent)] via-transparent to-[color-mix(in_oklab,var(--palette-ink-950)_78%,transparent)]"
        />

        <Container className="relative pt-28 md:pt-32">
          <Eyebrow rule>{orbit.eyebrow}</Eyebrow>

          <Heading as="h2" size="title" className="mt-6 max-w-2xl">
            {orbit.title}
          </Heading>

          <p className="mt-5 max-w-md text-small text-secondary">{orbit.lead}</p>
        </Container>

        <Container className="relative pb-14 md:pb-20">
          {immersive ? (
            <div className="flex items-end justify-between gap-10">
              <div
                ref={annotationsRef}
                className="relative h-32 flex-1 sm:h-28"
              >
                {orbit.annotations.map((annotation) => (
                  <div
                    key={annotation.id}
                    data-annotation
                    data-from={annotation.from}
                    data-to={annotation.to}
                    className="absolute inset-x-0 bottom-0 max-w-md"
                  >
                    <p
                      className="text-label uppercase text-accent"
                      style={{ letterSpacing: "var(--tracking-label)" }}
                    >
                      {annotation.label}
                    </p>

                    <p className="mt-3 font-display text-subheading font-light leading-snug text-primary">
                      {annotation.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="hidden shrink-0 items-center gap-4 sm:flex">
                <span className="relative block h-24 w-px bg-line-strong">
                  <span
                    ref={railRef}
                    className="absolute inset-x-0 top-0 h-full origin-top bg-accent"
                  />
                </span>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl">
              <ol className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                {orbit.annotations.map((annotation) => (
                  <li key={annotation.id}>
                    <p
                      className="text-label uppercase text-accent"
                      style={{ letterSpacing: "var(--tracking-label)" }}
                    >
                      {annotation.label}
                    </p>

                    <p className="mt-2 text-small leading-relaxed text-secondary">
                      {annotation.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-10">
            <Button href={orbit.action.href} variant="outline">
              {orbit.action.label}
            </Button>
          </div>
        </Container>
      </div>
    </section>
  );
}
