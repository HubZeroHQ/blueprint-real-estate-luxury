import type { Availability } from "@/types/content";
import { cn } from "@/utils/cn";

/**
 * How each state is named, in one place.
 *
 * Terminology consistency is the point: a residence described as a "seasonal
 * residence" in navigation must not become a "holiday let" on a card and a
 * "rental" on its own page.
 */
export const availabilityLabels: Record<Availability, string> = {
  "for-sale": "For sale",
  seasonal: "Seasonal residence",
  reserved: "Reserved",
};

interface AvailabilityTagProps {
  availability: Availability;
  className?: string;
}

export function AvailabilityTag({
  availability,
  className,
}: AvailabilityTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-label uppercase",
        availability === "reserved" ? "text-muted" : "text-accent",
        className
      )}
      style={{ letterSpacing: "var(--tracking-label)" }}
    >
      <span
        aria-hidden
        className={cn(
          "block h-px w-5",
          availability === "reserved" ? "bg-muted" : "bg-accent"
        )}
      />

      {availabilityLabels[availability]}
    </span>
  );
}
