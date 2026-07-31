import type { ReactNode, SelectHTMLAttributes } from "react";

import { fieldClass, labelClass } from "./field";
import { cn } from "@/utils/cn";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Required: every select in the blueprint is labelled. */
  label: ReactNode;
  id: string;
}

/**
 * A labelled select.
 *
 * `appearance-none` is what lets the control be a hairline rather than a
 * browser-drawn box, but it removes the dropdown arrow along with the chrome —
 * leaving a field that looks like text a visitor could type into. So the
 * control draws its own mark, in the surface's own ink, and it is the reason
 * this component exists rather than a class string shared between two forms.
 */
export function Select({
  label,
  id,
  className,
  children,
  ...props
}: SelectProps) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>

      <div className="relative">
        <select
          id={id}
          className={cn(fieldClass, "cursor-pointer pr-8", className)}
          {...props}
        >
          {children}
        </select>

        <svg
          aria-hidden
          viewBox="0 0 12 8"
          className="pointer-events-none absolute right-1 top-1/2 h-2 w-3 -translate-y-1/2 text-secondary"
        >
          <path
            d="M1 1.5 6 6.5 11 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}
