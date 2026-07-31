"use client";

import { useSyncExternalStore } from "react";

import { useReducedMotion } from "./useReducedMotion";

export type RenderTier = "still" | "immersive";
export type RenderQuality = "standard" | "high";

export interface RenderCapability {
  /**
   * `still` means the expensive experience must not mount at all and its
   * static composition should be shown instead. `immersive` means the device
   * has been measured and can carry it.
   */
  tier: RenderTier;
  /** How much the immersive experience may ask of the device once mounted. */
  quality: RenderQuality;
}

const STILL: RenderCapability = { tier: "still", quality: "standard" };

interface NavigatorWithMemory extends Navigator {
  /** Chromium-only, reported in gigabytes. Absent elsewhere. */
  deviceMemory?: number;
}

function hasWebGl(): boolean {
  try {
    const canvas = document.createElement("canvas");

    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * The measurement is taken once per page load and cached.
 *
 * `getSnapshot` must return a stable reference or React will re-render
 * forever, and re-measuring on every read would allocate a canvas each time
 * a component asked the question.
 */
let measurement: RenderCapability | null = null;

function measureDevice(): RenderCapability {
  if (measurement) {
    return measurement;
  }

  const cores = navigator.hardwareConcurrency ?? 0;
  const memory = (navigator as NavigatorWithMemory).deviceMemory ?? 4;

  if (cores < 4 || memory < 4 || !hasWebGl()) {
    measurement = STILL;

    return measurement;
  }

  const compact = window.matchMedia(
    "(max-width: 1023px), (pointer: coarse)"
  ).matches;

  measurement = {
    tier: "immersive",
    quality: compact ? "standard" : "high",
  };

  return measurement;
}

/** Hardware does not change under a running page; there is nothing to watch. */
function subscribe(): () => void {
  return () => {};
}

function serverSnapshot(): RenderCapability {
  return STILL;
}

/**
 * Decides whether this device should be given the three-dimensional
 * experience or its static equivalent.
 *
 * The answer is deliberately `still` on the server and during hydration: the
 * still composition is complete, accessible content in its own right, so
 * rendering it first costs nothing, matches the server exactly, and means a
 * device that turns out to be incapable never sees a flash of something it
 * cannot run.
 */
export function useRenderCapability(): RenderCapability {
  const reducedMotion = useReducedMotion();
  const device = useSyncExternalStore(
    subscribe,
    measureDevice,
    serverSnapshot
  );

  return reducedMotion ? STILL : device;
}
