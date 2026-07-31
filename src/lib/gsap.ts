"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * A single registration point for GSAP.
 *
 * Registering plugins in every component that animates leads to duplicate
 * registration and to plugins being pulled into bundles that do not need
 * them. Modules that drive scroll sequences import from here instead.
 *
 * Registration is guarded because ScrollTrigger reaches for `window` and
 * `document` the moment it is installed.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
