import { cn } from "@/utils/cn";

/**
 * Form Language.
 *
 * A Velora field is a hairline and nothing else: no box, no fill, no radius —
 * a ruled line on a page, which is the same mark the rest of the interface
 * uses to separate things. It firms up on focus rather than lighting up.
 *
 * Both forms in the blueprint — the enquiry and the portfolio filters — are
 * built from these, so a field cannot look like one thing on the contact page
 * and another on the residences page.
 */
export const fieldClass = cn(
  "w-full appearance-none border-0 border-b border-line bg-transparent",
  "py-3 text-body font-light text-primary placeholder:text-muted",
  "focus:border-primary focus:outline-none",
  "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]"
);

export const labelClass = "block text-label uppercase text-muted";
