import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const heading = cva("font-display font-light text-balance", {
  variants: {
    size: {
      hero: "text-hero leading-[var(--leading-display)] tracking-[var(--tracking-hero)]",
      display:
        "text-display leading-[var(--leading-display)] tracking-[var(--tracking-display)]",
      title:
        "text-title leading-[var(--leading-title)] tracking-[var(--tracking-display)]",
      heading: "text-heading leading-[1.15] tracking-[-0.01em]",
      subheading: "text-subheading leading-[1.3]",
    },
  },
  defaultVariants: {
    size: "title",
  },
});

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface HeadingProps
  extends HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof heading> {
  /**
   * The element to render. Kept independent of `size` so document outline is
   * a semantic decision and scale is a visual one — a page never has to
   * choose between correct heading order and correct typographic weight.
   */
  as?: HeadingLevel;
}

export function Heading({
  as: Component = "h2",
  size,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Component className={cn(heading({ size }), className)} {...props}>
      {children}
    </Component>
  );
}
