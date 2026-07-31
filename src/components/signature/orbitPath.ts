/**
 * The camera path for the signature sequence.
 *
 * Kept as pure functions with no dependency on React or three.js so the shot
 * can be reasoned about — and adjusted — as a piece of camerawork rather than
 * as animation code. Distances are metres; the residence stands at the origin
 * with the Atlantic to negative X and the approach at positive Z.
 *
 * The move is one complete revolution followed by a descent to the entrance:
 * a drone brought up, walked around the building once, and then flown in.
 * Radius and height fall continuously through the orbit, so the building is
 * read from further away at the start than at the end and the arrival feels
 * inevitable rather than abrupt.
 */

const DEG = Math.PI / 180;

interface OrbitKey {
  at: number;
  /** Degrees. 270 looks in from the sea, 360 from the approach. */
  azimuth: number;
  radius: number;
  height: number;
  target: [number, number, number];
}

const keys: OrbitKey[] = [
  // Opens high and wide, with the cliff, the shelf and the water all in frame.
  { at: 0, azimuth: -90, radius: 118, height: 76, target: [-4, 2, -2] },
  { at: 0.1, azimuth: -52, radius: 98, height: 60, target: [-2, 3, -2] },
  { at: 0.28, azimuth: 6, radius: 78, height: 43, target: [0, 3, -2] },
  { at: 0.46, azimuth: 64, radius: 62, height: 31, target: [0, 3, 0] },
  { at: 0.64, azimuth: 138, radius: 52, height: 21, target: [-1, 3, -4] },
  { at: 0.8, azimuth: 212, radius: 45, height: 14, target: [-3, 3, -6] },
  // One full revolution is complete here: back over the sea, low and close.
  { at: 0.9, azimuth: 270, radius: 38, height: 8.5, target: [-1, 2.8, 0] },
  // The approach. Radius collapses and the camera settles to standing height.
  { at: 1, azimuth: 360, radius: 17, height: 3.2, target: [0, 2.4, 8] },
];

/** Symmetrical easing between keyframes; no overshoot anywhere in the move. */
function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

function mix(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

export interface OrbitSample {
  position: [number, number, number];
  target: [number, number, number];
  /** Unit vector toward the sun, for both the sky and the key light. */
  sun: [number, number, number];
  /** 0 at the top of the sequence, 1 at the entrance. Drives warmth. */
  eveningness: number;
}

/**
 * The sun drops from a high afternoon angle to a low western one across the
 * sequence. Nothing else about the lighting changes: the shadows lengthen and
 * warm because the sun moved, which is the only reason light ever changes on
 * a building.
 */
const SUN_AZIMUTH = -105 * DEG;
const SUN_ELEVATION_START = 27 * DEG;
const SUN_ELEVATION_END = 6.5 * DEG;

export function sampleOrbit(progress: number): OrbitSample {
  const p = Math.min(1, Math.max(0, progress));

  let index = 0;

  while (index < keys.length - 2 && p > keys[index + 1].at) {
    index += 1;
  }

  const from = keys[index];
  const to = keys[index + 1];
  const span = to.at - from.at;
  const t = smooth(span === 0 ? 0 : (p - from.at) / span);

  const azimuth = mix(from.azimuth, to.azimuth, t) * DEG;
  const radius = mix(from.radius, to.radius, t);
  const height = mix(from.height, to.height, t);

  const elevation = mix(SUN_ELEVATION_START, SUN_ELEVATION_END, smooth(p));

  return {
    position: [
      Math.sin(azimuth) * radius,
      height,
      Math.cos(azimuth) * radius,
    ],
    target: [
      mix(from.target[0], to.target[0], t),
      mix(from.target[1], to.target[1], t),
      mix(from.target[2], to.target[2], t),
    ],
    sun: [
      Math.cos(elevation) * Math.sin(SUN_AZIMUTH),
      Math.sin(elevation),
      Math.cos(elevation) * Math.cos(SUN_AZIMUTH),
    ],
    eveningness: smooth(p),
  };
}
