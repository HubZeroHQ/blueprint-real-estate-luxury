import type { CSSProperties } from "react";

/**
 * Stagger, expressed as a custom property rather than as timing code.
 *
 * `Reveal` marks content; the stylesheet owns the movement. This lets a list
 * hand each child its place in the sequence without any component computing
 * durations, and it keeps every staggered group in the blueprint on the same
 * step by default.
 */
export function revealDelay(index: number, step = 90): CSSProperties {
  const rangeOffset = (index * step) / 30;
  return { "--reveal-range-offset": `${rangeOffset}%` } as CSSProperties;
}
