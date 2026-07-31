import type { ReactNode } from "react";

interface SkipLinkProps {
  targetId?: string;
  children?: ReactNode;
}

/**
 * The first thing a keyboard visitor reaches, so it is drawn from the same
 * design system as everything after it: the blueprint's own ink, its label
 * type, and its square corners.
 *
 * It uses the inverse tokens rather than declaring a surface of its own,
 * because a `data-surface` here would be a section for the navigation's
 * surface observer to find — and it is not a section.
 */
export function SkipLink({
  targetId = "main-content",
  children = "Skip to main content",
}: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-6 focus-visible:top-6 focus-visible:z-[var(--z-tooltip)] focus-visible:bg-surface-inverse focus-visible:px-6 focus-visible:py-4 focus-visible:text-label focus-visible:uppercase focus-visible:text-inverse"
    >
      {children}
    </a>
  );
}
