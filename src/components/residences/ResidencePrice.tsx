import type { Residence } from "@/types/content";
import { formatPrice, formatWeeklyRate } from "@/utils/format";

/**
 * What a residence costs, expressed in the terms it is actually offered on.
 *
 * A seasonal residence has a weekly rate rather than a price, and a reserved
 * one is described honestly instead of being shown as though it were still
 * available. Keeping that decision here means no page has to remember it.
 */
export function residencePriceLabel(residence: Residence): string {
  if (residence.availability === "seasonal" && residence.weeklyRate) {
    return formatWeeklyRate(residence.weeklyRate);
  }

  if (residence.price) {
    return residence.availability === "reserved"
      ? `${formatPrice(residence.price)} — reserved`
      : formatPrice(residence.price);
  }

  return "Price on application";
}

interface ResidencePriceProps {
  residence: Residence;
  className?: string;
}

export function ResidencePrice({ residence, className }: ResidencePriceProps) {
  return <span className={className}>{residencePriceLabel(residence)}</span>;
}
