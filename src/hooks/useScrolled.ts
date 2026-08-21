"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });

  return () => window.removeEventListener("scroll", callback);
}

/**
 * Whether the page has scrolled past a threshold.
 *
 * Deliberately narrow: this reports scroll position and nothing else. The
 * navigation's colour, its background, and the drawer's state are derived
 * independently and composed at the point of use, rather than being chained
 * through this one value.
 */
export function useScrolled(threshold = 24): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false
  );
}
