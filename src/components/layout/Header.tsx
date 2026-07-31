"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { useScrolled } from "@/hooks/useScrolled";
import { useSurfaceUnderHeader } from "@/hooks/useSurfaceUnderHeader";
import {
  navigation,
  primaryAction,
  legalNavigation,
} from "@/config/navigation";
import { site } from "@/config/site";
import { cn } from "@/utils/cn";
import { isActivePath } from "@/utils/navigation";
import { telHref } from "@/utils/format";

/**
 * Velora's floating navigation.
 *
 * Three appearance states, each derived from its own source and composed
 * only at the point of rendering:
 *
 *   material   — which surface is currently passing beneath the bar, so the
 *                navigation is always drawn in the correct ink
 *   elevation  — `resting` while the page is at the top, `settled` once it
 *                has moved, which is when the bar earns a background
 *   menu       — whether the small-screen drawer is open
 *
 * None of the three is computed from either of the others. Deriving the
 * bar's colour from scroll position, or its background from hero visibility,
 * is exactly the coupling that breaks in combinations nobody tested.
 *
 * Every route in this blueprint opens on an ink surface, which is why ink is
 * the resting default: it is what the bar is over before the first
 * measurement lands, so there is no flash of the wrong ink during hydration.
 *
 * The drawer is a native modal dialog. That is a deliberate choice rather
 * than a shortcut: it renders in the browser's top layer, so it cannot be
 * trapped by the bar's own stacking context, and it brings focus containment,
 * background inertness, and dismissal on Escape without reimplementing any
 * of them.
 */
export function Header() {
  const pathname = usePathname();
  const settled = useScrolled(24);
  const barRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [band, setBand] = useState(42);

  const material = useSurfaceUnderHeader(band);

  // The band the surface observer samples is the bar's own vertical centre,
  // measured rather than assumed, so it stays correct as the bar condenses
  // and across breakpoints.
  useEffect(() => {
    const bar = barRef.current;

    if (!bar) {
      return;
    }

    const measure = () => setBand(Math.round(bar.offsetHeight / 2));

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(bar);

    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const openMenu = useCallback(() => {
    dialogRef.current?.showModal();
    setMenuOpen(true);
  }, []);

  // The dialog can close itself — Escape, or a click on its backdrop — so the
  // open flag follows the element rather than the other way round.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const onClose = () => setMenuOpen(false);

    dialog.addEventListener("close", onClose);

    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const { style } = document.body;
    const previous = style.overflow;

    style.overflow = "hidden";

    return () => {
      style.overflow = previous;
    };
  }, [menuOpen]);

  // A navigation that stays open after taking the visitor somewhere else has
  // not finished the interaction.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <header
      data-surface={menuOpen ? "ink" : (material ?? "ink")}
      data-elevation={settled ? "settled" : "resting"}
      className="fixed inset-x-0 top-0 z-[var(--z-fixed)] bg-transparent text-primary"
    >
      <div
        ref={barRef}
        className={cn(
          "relative z-[var(--z-modal)] flex items-center justify-between",
          "px-6 md:px-10 lg:px-14",
          "border-b transition-[background-color,border-color,padding] duration-[var(--duration-normal)] ease-[var(--ease-standard)]",
          settled
            ? "border-line bg-[color-mix(in_oklab,var(--surface)_86%,transparent)] py-4 backdrop-blur-xl"
            : "border-transparent py-6 md:py-8"
        )}
      >
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="hover:opacity-70"
        >
          <Wordmark
            height={settled ? "0.95rem" : "1.2rem"}
            className="transition-[height,width] duration-[var(--duration-normal)] ease-[var(--ease-standard)]"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
          {navigation.map((item) => {
            const active = isActivePath(pathname, item.href, {
              exact: item.exact,
            });

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 text-label uppercase",
                  active ? "text-primary" : "text-secondary hover:text-primary"
                )}
                style={{ letterSpacing: "var(--tracking-label)" }}
              >
                {item.label}

                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px origin-left bg-accent",
                    "transition-transform duration-[var(--duration-normal)] ease-[var(--ease-standard)]",
                    active ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </Link>
            );
          })}

          <Button href={primaryAction.href} variant="outline" size="sm">
            {primaryAction.label}
          </Button>
        </nav>

        <button
          type="button"
          onClick={menuOpen ? closeMenu : openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          className="text-label uppercase text-primary lg:hidden"
          style={{ letterSpacing: "var(--tracking-label)" }}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="primary-menu"
        data-menu
        data-surface="ink"
        aria-label="Primary"
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-surface p-0 text-primary"
      >
        <div className="flex min-h-full flex-col px-6 pb-14 pt-28 md:px-10">
          <nav aria-label="Primary" className="flex-1">
            <ul className="flex flex-col border-t border-line">
              {navigation.map((item, index) => {
                const active = isActivePath(pathname, item.href, {
                  exact: item.exact,
                });

                return (
                  <li
                    key={item.href}
                    className="border-b border-line"
                    style={{ "--index": index } as CSSProperties}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline justify-between gap-6 py-6"
                    >
                      <span
                        className={cn(
                          "font-display text-[clamp(2rem,9vw,2.75rem)] font-light leading-none tracking-[-0.02em]",
                          active ? "text-primary" : "text-primary/85"
                        )}
                      >
                        {item.label}
                      </span>

                      <span className="max-w-[46%] text-right text-small leading-snug text-muted">
                        {item.description}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-14 flex flex-col gap-8">
            <Button href={primaryAction.href} className="w-full">
              {primaryAction.label}
            </Button>

            <div className="flex flex-col gap-2 text-small text-secondary">
              <a
                href={telHref(site.contact.phone)}
                className="hover:text-primary"
              >
                {site.contact.phone}
              </a>

              <a
                href={`mailto:${site.contact.email}`}
                className="hover:text-primary"
              >
                {site.contact.email}
              </a>
            </div>

            <ul
              className="flex flex-wrap gap-x-6 gap-y-2 text-label uppercase text-muted"
              style={{ letterSpacing: "var(--tracking-label)" }}
            >
              {legalNavigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </header>
  );
}
