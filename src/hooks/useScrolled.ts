"use client";

import { useEffect, useState } from "react";

/**
 * Whether the page has scrolled past a threshold.
 *
 * Deliberately narrow: this reports scroll position and nothing else. The
 * navigation's colour, its background, and the drawer's state are derived
 * independently and composed at the point of use, rather than being chained
 * through this one value.
 */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > threshold);
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(read);
      }
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [threshold]);

  return scrolled;
}
