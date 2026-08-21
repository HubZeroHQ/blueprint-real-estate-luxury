import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Breadcrumbs, type Breadcrumb } from "@/components/shared/Breadcrumbs";
import type { ContentImage } from "@/types/content";
import { cn } from "@/utils/cn";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  media?: ContentImage;
  breadcrumbs?: Breadcrumb[];
  /** Rendered beneath the lead: actions, key facts, or a filter summary. */
  children?: ReactNode;
  /** Compact is used where the page's own content should begin sooner. */
  size?: "default" | "compact";
}

/**
 * Every route in this blueprint opens on ink.
 *
 * That is a design convention rather than a coincidence: it gives the site a
 * consistent first beat, it lets each page state what it is before it starts
 * proving it, and it is why the floating navigation can resolve its colour
 * instantly on load rather than guessing during hydration.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  media,
  breadcrumbs = [],
  children,
  size = "default",
}: PageHeroProps) {
  return (
    <section
      data-surface="ink"
      className={cn(
        "relative flex flex-col justify-end overflow-hidden",
        size === "default"
          ? "min-h-[78svh] pb-[var(--space-section-tight)] pt-32 md:pt-40"
          : "pb-[var(--space-section-tight)] pt-32 md:pt-40"
      )}
    >
      {media ? (
        <>
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority
            sizes="100vw"
            className="scale-[1.01] object-cover"
          />

          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--palette-ink-950)_76%,transparent)_0%,color-mix(in_oklab,var(--palette-ink-950)_42%,transparent)_48%,color-mix(in_oklab,var(--palette-ink-950)_12%,transparent)_100%)]"
          />

          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--palette-ink-950)_84%,transparent)] to-transparent"
          />
        </>
      ) : null}

      <Container className="relative">
        <Breadcrumbs items={breadcrumbs} className="mb-10" />

        {/*
          The hero is above the fold on every route, so its entrance plays on
          load rather than waiting for an intersection observer. A page title
          that is invisible until JavaScript has hydrated is not an entrance;
          it is a page that has not loaded yet.
        */}
        <div style={{ "--hero-delay": "120ms" } as CSSProperties}>
          {eyebrow ? (
            <div data-hero-follow style={{ "--index": 0 } as CSSProperties}>
              <Eyebrow rule>{eyebrow}</Eyebrow>
            </div>
          ) : null}

          <Heading
            as="h1"
            size="display"
            data-hero-follow
            style={{ "--index": 1 } as CSSProperties}
            className="mt-7 max-w-[13ch]"
          >
            {title}
          </Heading>

          {lead ? (
            <p
              data-hero-follow
              style={{ "--index": 2 } as CSSProperties}
              className="mt-8 max-w-xl text-lead font-light leading-relaxed text-secondary"
            >
              {lead}
            </p>
          ) : null}
        </div>

        {children ? <div className="mt-12">{children}</div> : null}
      </Container>
    </section>
  );
}
