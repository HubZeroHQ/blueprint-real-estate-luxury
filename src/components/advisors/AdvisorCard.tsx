import Image from "next/image";
import Link from "next/link";

import { Heading } from "@/components/ui/Heading";
import type { Advisor } from "@/types/content";

interface AdvisorCardProps {
  advisor: Advisor;
  sizes?: string;
}

export function AdvisorCard({
  advisor,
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
            className="object-cover transition-transform duration-[var(--duration-cinematic)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
          />
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <Heading
            as="h3"
            size="subheading"
            className="transition-colors duration-[var(--duration-fast)] group-hover:text-accent"
          >
            {advisor.name}
          </Heading>

          <p
            className="text-label uppercase text-muted"
            style={{ letterSpacing: "var(--tracking-label)" }}
          >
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
