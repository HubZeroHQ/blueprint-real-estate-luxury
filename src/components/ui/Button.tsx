import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const button = cva(
  [
    "inline-flex min-h-11 items-center justify-center gap-3 whitespace-nowrap",
    "rounded-[var(--radius-control)] border text-label uppercase",
    "transition-[color,background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-entrance)]",
    "active:scale-[0.98] motion-reduce:active:scale-100",
    "disabled:pointer-events-none disabled:opacity-40",
  ],
  {
    variants: {
      variant: {
        /** The conversion action. One block of the surface's own ink. */
        solid:
          "border-transparent bg-control-solid text-control-solid-text hover:bg-control-solid-hover",
        /** Secondary actions. A hairline that firms up rather than fills. */
        outline:
          "border-line-strong bg-transparent text-primary hover:border-primary hover:bg-control-quiet-hover",
        /** Tertiary actions inside dense layouts. */
        quiet:
          "border-transparent bg-transparent text-secondary hover:bg-control-quiet-hover hover:text-primary",
      },
      size: {
        md: "px-7 py-3.5",
        sm: "min-h-10 px-5 py-2.5",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  }
);

type ButtonVariants = VariantProps<typeof button>;

type ButtonAsButton = ButtonVariants &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = ButtonVariants &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * The single button in the system. Everything that invites an action uses it,
 * which is what stops secondary calls to action drifting into their own
 * styles page by page.
 *
 * Passing `href` renders a link; omitting it renders a button. Both share one
 * appearance, because a visitor should not have to know which is which.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { href, variant, size, className, children, ...rest } = props;

    return (
      <Link
        href={href}
        className={cn(button({ variant, size }), className)}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { variant, size, className, children, type, ...rest } = props;

  return (
    <button
      type={type ?? "button"}
      className={cn(button({ variant, size }), className)}
      {...rest}
    >
      {children}
    </button>
  );
}
