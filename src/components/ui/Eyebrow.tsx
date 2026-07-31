import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Draws a short hairline before the label, used to open a section. */
  rule?: boolean;
}

/**
 * The section label. Wide tracking and a small size let it sit above a
 * display heading without competing with it — hierarchy through proportion
 * rather than weight.
 */
export function Eyebrow({
  rule = false,
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-4 text-label font-normal uppercase text-muted",
        className
      )}
      style={{ letterSpacing: "var(--tracking-label)" }}
      {...props}
    >
      {rule ? (
        <span aria-hidden className="h-px w-10 shrink-0 bg-line-strong" />
      ) : null}

      {children}
    </p>
  );
}
