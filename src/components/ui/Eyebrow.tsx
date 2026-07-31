import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Draws a short hairline before the label, used to open a section. */
  rule?: boolean;
  /**
   * The element to render. Where the eyebrow is the only thing naming a
   * section — a group of cards with no display heading above it — it is that
   * section's heading and should say so, at no cost to the visual design.
   */
  as?: "p" | "h2" | "h3";
}

/**
 * The section label. Wide tracking and a small size let it sit above a
 * display heading without competing with it — hierarchy through proportion
 * rather than weight.
 */
export function Eyebrow({
  rule = false,
  as: Component = "p",
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <Component
      className={cn(
        "flex items-center gap-4 text-label font-normal uppercase text-muted",
        className
      )}
      {...props}
    >
      {rule ? (
        <span aria-hidden className="h-px w-10 shrink-0 bg-line-strong" />
      ) : null}

      {children}
    </Component>
  );
}
