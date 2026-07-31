import Link from "next/link";

import { cn } from "@/utils/cn";

export interface Breadcrumb {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: Breadcrumb[];
  className?: string;
}

/**
 * The visible trail.
 *
 * Every page that renders this also emits the matching `BreadcrumbList`
 * structured data, so what a search engine is told about the hierarchy and
 * what a visitor can see and click are the same thing.
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className={cn(className)}>
      <ol
        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-label uppercase text-muted"
        style={{ letterSpacing: "var(--tracking-label)" }}
      >
        {items.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-3">
            {index > 0 ? <span aria-hidden>—</span> : null}

            <Link href={crumb.href} className="hover:text-primary">
              {crumb.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The structured-data shape, derived from the same array the trail renders. */
export function breadcrumbEntries(items: Breadcrumb[]) {
  return items.map((crumb) => ({ name: crumb.label, path: crumb.href }));
}
