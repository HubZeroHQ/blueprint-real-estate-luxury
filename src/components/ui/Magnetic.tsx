"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { gsap } from "@/lib/gsap";

interface MagneticProps {
  children: ReactNode;
  /** Maximum displacement in pixels. Deliberately small. */
  strength?: number;
}

/**
 * A control that leans very slightly toward the pointer.
 *
 * Used on the single primary action of the home page and nowhere else. The
 * displacement is a few pixels — enough to register as responsiveness in the
 * hand, not enough to notice as an effect, which is the difference between
 * this reading as craftsmanship and reading as a trick.
 *
 * It is scoped to devices with a fine pointer and no reduced-motion
 * preference: there is nothing for a thumb to hover, and the interaction
 * degrades to an ordinary button with nothing lost.
 */
export function Magnetic({ children, strength = 6 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const media = gsap.matchMedia();

    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const move = gsap.quickTo(element, "x", {
          duration: 0.5,
          ease: "power3.out",
        });
        const lift = gsap.quickTo(element, "y", {
          duration: 0.5,
          ease: "power3.out",
        });

        const onPointerMove = (event: PointerEvent) => {
          const bounds = element.getBoundingClientRect();
          const x = event.clientX - (bounds.left + bounds.width / 2);
          const y = event.clientY - (bounds.top + bounds.height / 2);

          move((x / bounds.width) * strength * 2);
          lift((y / bounds.height) * strength * 2);
        };

        const onPointerLeave = () => {
          move(0);
          lift(0);
        };

        element.addEventListener("pointermove", onPointerMove);
        element.addEventListener("pointerleave", onPointerLeave);

        return () => {
          element.removeEventListener("pointermove", onPointerMove);
          element.removeEventListener("pointerleave", onPointerLeave);
          gsap.set(element, { x: 0, y: 0 });
        };
      }
    );

    return () => media.revert();
  }, [strength]);

  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  );
}
