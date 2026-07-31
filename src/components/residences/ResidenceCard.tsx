import Image from "next/image";
import Link from "next/link";

import { AvailabilityTag } from "./AvailabilityTag";
import { residencePriceLabel } from "./ResidencePrice";
import { Heading } from "@/components/ui/Heading";
import { getNeighbourhood } from "@/content";
import type { Residence } from "@/types/content";
import { formatArea } from "@/utils/format";
import { cn } from "@/utils/cn";

interface ResidenceCardProps {
  residence: Residence;
  /** `feature` gives the card a wider crop, for the first item in a listing. */
  emphasis?: "default" | "feature";
  /** Governs the `sizes` hint, so the browser fetches the right file. */
  sizes?: string;
  priority?: boolean;
}

/**
 * The residence card.
 *
 * One card, used on the listing, on neighbourhood pages, on advisor pages and
 * in the related panel, so a residence looks the same wherever a visitor
 * meets it. The hover state is a slow settle of the image inside its frame —
 * quiet enough that a grid of nine does not feel restless.
 */
export function ResidenceCard({
  residence,
  emphasis = "default",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: ResidenceCardProps) {
  const neighbourhood = getNeighbourhood(residence.neighbourhood);

  return (
    <article className="group">
      <Link href={`/residences/${residence.slug}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden bg-surface-sunken",
            emphasis === "feature" ? "aspect-16/10" : "aspect-4/5"
          )}
        >
          <Image
            src={residence.hero.src}
            alt={residence.hero.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[var(--duration-cinematic)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
          />
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <AvailabilityTag availability={residence.availability} />

            <span className="text-label uppercase text-muted" style={{ letterSpacing: "var(--tracking-label)" }}>
              {neighbourhood.name}
            </span>
          </div>

          <Heading
            as="h3"
            size="heading"
            className="transition-colors duration-[var(--duration-fast)] group-hover:text-accent"
          >
            {residence.name}
          </Heading>

          <p className="max-w-sm text-small leading-relaxed text-secondary">
            {residence.subtitle}
          </p>

          <dl className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-line pt-4 text-small text-secondary">
            <div className="flex gap-2">
              <dt className="sr-only">Guide</dt>
              <dd className="text-primary">{residencePriceLabel(residence)}</dd>
            </div>

            <div className="flex gap-2">
              <dt className="sr-only">Bedrooms</dt>
              <dd>
                {residence.bedrooms} bed
              </dd>
            </div>

            <div className="flex gap-2">
              <dt className="sr-only">Internal area</dt>
              <dd>{formatArea(residence.interiorArea)}</dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
