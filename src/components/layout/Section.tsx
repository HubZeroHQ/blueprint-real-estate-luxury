import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

/**
 * The two materials the blueprint is built from. Declaring one on a section
 * re-binds the semantic colour tokens for everything inside it, which is how
 * a card or a button renders correctly on either without a conditional.
 */
export type Surface = "ink" | "bone";

const spacingScale = {
  /** The default rhythm. Deliberately oversized; sections are given room. */
  default: "py-[var(--space-section)]",
  /** For a section that continues the thought of the one before it. */
  tight: "py-[var(--space-section-tight)]",
  /** For sections that manage their own height, such as pinned sequences. */
  none: "",
} as const;

interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: Surface;
  spacing?: keyof typeof spacingScale;
}

export function Section({
  surface,
  spacing = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-surface={surface}
      className={cn("relative", spacingScale[spacing], className)}
      {...props}
    >
      {children}
    </section>
  );
}
