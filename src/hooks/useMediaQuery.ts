"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * SSR-safe media query subscription.
 *
 * The server snapshot is always `false`, so the first client render matches
 * the server exactly and the value only changes after mount. Components that
 * need to render something different at small widths should therefore treat
 * `false` as the safe default rather than as "definitely not matching".
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mediaQueryList = window.matchMedia(query);

      mediaQueryList.addEventListener("change", callback);

      return () => mediaQueryList.removeEventListener("change", callback);
    },
    [query]
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query]
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/**
 * Viewport helpers, named after the intent rather than the pixel value so a
 * breakpoint change is a single edit.
 */
export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)");
}

export function useIsCoarsePointer(): boolean {
  const query = useMemo(() => "(pointer: coarse)", []);

  return useMediaQuery(query);
}
