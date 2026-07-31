import Image from "next/image";
import Link from "next/link";

import { Heading } from "@/components/ui/Heading";
import type { Advisor } from "@/types/content";

interface AdvisorCardProps {
  advisor: Advisor;
  sizes?: string;
  /**
   * The card's place in the document outline. A card sits at h3 beneath a
   * labelled section, and at h2 where the grid is the page's own content
   * directly beneath its title — which is a decision only the page can make.
   */
  headingLevel?: "h2" | "h3";
}

export function AdvisorCard({
  advisor,
  headingLevel = "h3",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
}: AdvisorCardProps) {
  return (
    <article className="group">
      <Link href={`/advisors/${advisor.slug}`} className="block">
        <div className="relative aspect-4/5 overflow-hidden bg-surface-sunken">
          <Image
            src={advisor.portrait.src}
            alt={advisor.portrait.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-[var(--duration-normal)] ease-[var(--ease-entrance)] group-hover:scale-[1.025]"
          />
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <Heading
            as={headingLevel}
            size="subheading"
            className="transition-colors duration-[var(--duration-fast)] group-hover:text-secondary"
          >
            {advisor.name}
          </Heading>

          <p className="text-label uppercase text-muted">
            {advisor.role}
          </p>

          <p className="mt-2 text-small leading-relaxed text-secondary">
            {advisor.focus}
          </p>
        </div>
      </Link>
    </article>
  );
}
