import type { CSSProperties } from "react";

import { site } from "@/config/site";
import { cn } from "@/utils/cn";

interface WordmarkProps {
  /** `lockup` is the mark plus the name; `mark` is the mark alone. */
  variant?: "lockup" | "mark";
  /** Rendered height in CSS units. Width follows the asset's proportions. */
  height?: string;
  className?: string;
}

/**
 * The Velora identity.
 *
 * The asset is drawn once, in one colour, and tinted at the point of use by
 * masking `currentColor` through it. That is what allows the same file to
 * read correctly on ink and on bone, and to cross-fade with the navigation
 * as the material behind it changes, without shipping a second inverted
 * file that could fall out of sync with the first.
 *
 * The asset path comes from configuration, so replacing the brand replaces a
 * file and a string — never a component.
 */
export function Wordmark({
  variant = "lockup",
  height = "1.25rem",
  className,
}: WordmarkProps) {
  const source = variant === "lockup" ? site.brand.logo : site.brand.mark;
  const ratio =
    variant === "lockup"
      ? site.brand.logoAspectRatio
      : site.brand.markAspectRatio;

  const style: CSSProperties = {
    height,
    width: `calc(${height} * ${ratio})`,
    backgroundColor: "currentColor",
    maskImage: `url(${source})`,
    WebkitMaskImage: `url(${source})`,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  };

  return (
    <span
      role="img"
      aria-label={site.name}
      className={cn("block shrink-0", className)}
      style={style}
    />
  );
}
