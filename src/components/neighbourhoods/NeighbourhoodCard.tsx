import Image from "next/image";
import Link from "next/link";

import { Heading } from "@/components/ui/Heading";
import type { Neighbourhood } from "@/types/content";

interface NeighbourhoodCardProps {
  neighbourhood: Neighbourhood;
  /** Rendered beneath the summary — usually the number of residences here. */
  meta?: string;
  sizes?: string;
}

export function NeighbourhoodCard({
  neighbourhood,
  meta,
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: NeighbourhoodCardProps) {
  return (
    <article className="group">
      <Link href={`/neighbourhoods/${neighbourhood.slug}`} className="block">
        <div className="relative aspect-16/10 overflow-hidden bg-surface-sunken">
          <Image
            src={neighbourhood.hero.src}
            alt={neighbourhood.hero.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-[var(--duration-cinematic)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
          />
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <p
            className="text-label uppercase text-accent"
            style={{ letterSpacing: "var(--tracking-label)" }}
          >
            {neighbourhood.position}
          </p>

          <Heading
            as="h3"
            size="heading"
            className="transition-colors duration-[var(--duration-fast)] group-hover:text-accent"
          >
            {neighbourhood.name}
          </Heading>

          <p className="max-w-md text-small leading-relaxed text-secondary">
            {neighbourhood.summary}
          </p>

          {meta ? (
            <p className="mt-1 border-t border-line pt-4 text-small text-muted">
              {meta}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
