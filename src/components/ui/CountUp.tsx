"use client";

import { useEffect, useRef } from "react";

import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { formatNumber } from "@/utils/format";

interface CountUpProps {
  value: number;
  suffix?: string;
  /** Milliseconds. Long enough to read the count, short enough not to wait. */
  duration?: number;
  className?: string;
}

/**
 * A figure that counts up when it is reached.
 *
 * The animation earns its place by making the number legible — the eye lands
 * on a moving digit and stays there long enough to register the value — not
 * by being decorative.
 *
 * React renders the final figure and nothing else. The count itself is
 * written straight to the text node, because a value that changed through
 * state would re-render this component sixty times a second to animate four
 * characters. That also means the correct number is in the markup for the
 * server, for a crawler, for a reduced-motion visitor, and for anyone whose
 * JavaScript never arrives.
 */
export function CountUp({
  value,
  suffix = "",
  duration = 1400,
  className,
}: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -8% 0px",
  });
  const reducedMotion = useReducedMotion();
  const figureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const figure = figureRef.current;

    if (!inView || reducedMotion || !figure) {
      return;
    }

    let frame = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      // Symmetrical easing, matching the Motion Language: it settles onto the
      // final figure rather than snapping to it, and never overshoots.
      const eased =
        elapsed < 0.5
          ? 4 * elapsed * elapsed * elapsed
          : 1 - Math.pow(-2 * elapsed + 2, 3) / 2;

      figure.textContent = formatNumber(Math.round(value * eased));

      if (elapsed < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      // Whatever interrupted the count, the correct figure is what remains.
      figure.textContent = formatNumber(value);
    };
  }, [duration, inView, reducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      <span ref={figureRef}>{formatNumber(value)}</span>
      {suffix}
    </span>
  );
}
