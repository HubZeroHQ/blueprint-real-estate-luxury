"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import type { Surface } from "@/components/layout/Section";

/**
 * Which material is currently passing beneath the floating navigation.
 *
 * Sections declare their own surface; this observes a one-pixel horizontal
 * band at the navigation's vertical centre and reports whichever section
 * crosses it. The navigation therefore never needs to know which page it is
 * on, how tall the hero is, or how many sections precede it — it reads the
 * material in front of it and colours itself accordingly.
 *
 * Returns `null` until the first measurement lands, so callers can render a
 * neutral state during hydration rather than guessing.
 */
export function useSurfaceUnderHeader(bandOffset: number): Surface | null {
  const pathname = usePathname();
  const [surface, setSurface] = useState<Surface | null>(null);

  useEffect(() => {
    // The navigation declares its own surface, and so does its drawer.
    // Observing either would make the bar read its own colour back.
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-surface]")
    ).filter((element) => element.closest("header") === null);

    if (sections.length === 0) {
      return;
    }

    const intersecting = new Set<HTMLElement>();
    let observer: IntersectionObserver | null = null;

    const readSurface = () => {
      // Later elements in document order sit above earlier ones when both
      // cross the band, which is what makes a nested surface win.
      for (let index = sections.length - 1; index >= 0; index -= 1) {
        const section = sections[index];

        if (intersecting.has(section)) {
          const value = section.dataset.surface;

          if (value === "ink" || value === "bone") {
            setSurface(value);
          }

          return;
        }
      }
    };

    const observe = () => {
      observer?.disconnect();
      intersecting.clear();

      const bottomMargin = Math.max(
        0,
        window.innerHeight - bandOffset - 1
      );

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const target = entry.target as HTMLElement;

            if (entry.isIntersecting) {
              intersecting.add(target);
            } else {
              intersecting.delete(target);
            }
          }

          readSurface();
        },
        {
          rootMargin: `-${bandOffset}px 0px -${bottomMargin}px 0px`,
          threshold: 0,
        }
      );

      for (const section of sections) {
        observer.observe(section);
      }
    };

    observe();

    window.addEventListener("resize", observe);

    return () => {
      window.removeEventListener("resize", observe);
      observer?.disconnect();
    };
  }, [bandOffset, pathname]);

  return surface;
}
