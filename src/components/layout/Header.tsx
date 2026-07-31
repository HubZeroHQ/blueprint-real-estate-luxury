"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent } from "react";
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
 * trapped by the bar's own stacking context, and it brings focus containment
 * and background inertness without reimplementing either.
 *
 * Dismissal, however, is handled here rather than left to the element. Every
 * way of closing the drawer — the trigger, Escape, following a link — sets
 * the same piece of state, and the element is told what that state is. The
 * alternative, letting the dialog close itself and following its events,
 * leaves the trigger and the body's scroll lock stranded wherever those
 * events do not arrive.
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

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openMenu = useCallback(() => setMenuOpen(true), []);

  /*
   * `menuOpen` is the drawer's open state, and the element is told what it is.
   *
   * The reverse — treating the dialog as the source of truth and following its
   * `close` event — leaves the trigger, the scroll lock and the element out of
   * step with each other on any browser where that event does not arrive as
   * expected. The visible symptom is a page that can no longer be scrolled
   * after the menu has apparently been dismissed, which is exactly the class
   * of failure that comes from deriving state from something you do not own.
   */
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (menuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  /*
   * Escape closes the drawer the same way the trigger does.
   *
   * Left to the element, Escape dismisses the dialog and announces it after
   * the fact; a keydown handler routes the same gesture through the state
   * that owns the drawer, so there is one way in and one way out.
   */
  const onMenuKeyDown = useCallback((event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setMenuOpen(false);
    }
  }, []);

  // A last line of sync, for any dismissal the browser performs on its own.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const dismissed = () => setMenuOpen(false);

    dialog.addEventListener("close", dismissed);

    return () => dialog.removeEventListener("close", dismissed);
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
  // not finished the interaction. Following the click rather than the route
  // also closes the drawer when the link points at the page already open,
  // which a route change would never report.
  const followLink = useCallback((event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) {
      setMenuOpen(false);
    }
  }, []);

  return (
    <header
      data-surface={menuOpen ? "ink" : (material ?? "ink")}
      data-elevation={settled ? "settled" : "resting"}
      className="site-header pointer-events-none fixed inset-x-0 top-0 z-[var(--z-fixed)] bg-transparent text-primary"
    >
      <div
        ref={barRef}
        className={cn(
          "site-nav pointer-events-auto relative z-[var(--z-modal)] mx-auto mt-3 flex h-[4.75rem] items-center justify-between",
          "w-[calc(100%-1.5rem)] max-w-[var(--container-width)] px-5 md:mt-5 md:w-[calc(100%-2.5rem)] md:px-7 lg:px-8"
        )}
      >
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="transition-opacity duration-[var(--duration-fast)] hover:opacity-80"
        >
          <Wordmark
            height="1.08rem"
            className={cn(
              "origin-left transition-transform duration-[var(--duration-normal)] ease-[var(--ease-standard)]",
              settled ? "scale-[0.92]" : "scale-100"
            )}
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-9 lg:flex xl:gap-11"
        >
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
              >
                {item.label}

                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px origin-left bg-accent",
                    "transition-transform duration-[var(--duration-fast)] ease-[var(--ease-entrance)]",
                    active ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </Link>
            );
          })}

          <Button
            href={primaryAction.href}
            variant="outline"
            size="sm"
            className="bg-[color-mix(in_oklab,var(--surface)_14%,transparent)]"
          >
            {primaryAction.label}
          </Button>
        </nav>

        <button
          type="button"
          onClick={menuOpen ? closeMenu : openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          className="px-2 py-2 text-label uppercase text-primary lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="primary-menu"
        onKeyDown={onMenuKeyDown}
        data-menu
        data-surface="ink"
        aria-label="Menu"
        className="pointer-events-auto fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-surface p-0 text-primary"
      >
        <div className="fixed inset-x-0 top-0 z-10 mx-auto mt-3 flex h-[4.75rem] w-[calc(100%-1.5rem)] items-center justify-between rounded-[var(--radius-navigation)] border border-[var(--navigation-border)] bg-[var(--navigation-solid)] px-5 shadow-[var(--shadow-navigation)] md:mt-5 md:w-[calc(100%-2.5rem)] md:px-7">
          <Link
            href="/"
            onClick={closeMenu}
            aria-label={`${site.name} — home`}
            className="transition-opacity duration-[var(--duration-fast)] hover:opacity-80"
          >
            <Wordmark height="1.08rem" />
          </Link>

          <form method="dialog">
            <button
              type="submit"
              value="close"
              onClick={closeMenu}
              className="px-2 py-2 text-label uppercase text-primary"
            >
              Close
            </button>
          </form>
        </div>

        <div
          onClick={followLink}
          className="flex min-h-full flex-col px-6 pb-14 pt-28 md:px-10"
        >
          {/*
            Named distinctly from the bar's own navigation: both can be in the
            document at once — a drawer opened on a narrow screen survives a
            resize past the breakpoint — and two landmarks called "Primary"
            help nobody navigating by landmark.
          */}
          <nav aria-label="Menu" className="flex-1">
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
                          "font-display text-[clamp(2rem,9vw,2.75rem)] font-light leading-none tracking-display",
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

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-label uppercase text-muted">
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
