"use client";

import { useMemo } from "react";
import type { ThreeElements } from "@react-three/fiber";

/** The subset of material properties the palette below actually sets. */
type SurfaceMaterial = ThreeElements["meshStandardMaterial"];

/**
 * Vellan House and its headland, built as geometry.
 *
 * The model is described the way the house is: in plan, by the corners of
 * each volume rather than by centres and offsets. `Block` does the arithmetic,
 * so the code below reads as a set of dimensions an architect would recognise
 * and moving a wall is a one-number change.
 *
 * Everything is in metres. The Atlantic lies at negative X, forty-six metres
 * below the cliff edge; the approach is at positive Z; ground level is Y zero.
 *
 * The palette is the practice's own — granite, lime, oak, glass — held
 * deliberately low in chroma so the scene reads as a building in daylight
 * rather than as a rendering of one.
 */

type Corner = [number, number, number];

interface BlockProps {
  /** Minimum corner: [x, y, z]. */
  from: Corner;
  /** Maximum corner: [x, y, z]. */
  to: Corner;
  material: SurfaceMaterial;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

function Block({
  from,
  to,
  material,
  castShadow = true,
  receiveShadow = true,
}: BlockProps) {
  const size: Corner = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
  const centre: Corner = [
    from[0] + size[0] / 2,
    from[1] + size[1] / 2,
    from[2] + size[2] / 2,
  ];

  return (
    <mesh
      position={centre}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    >
      <boxGeometry args={size} />
      <meshStandardMaterial {...material} />
    </mesh>
  );
}

const surface = {
  granite: { color: "#77736c", roughness: 0.93, metalness: 0 },
  graniteDark: { color: "#565048", roughness: 0.95, metalness: 0 },
  graniteJoint: { color: "#4a453e", roughness: 0.98, metalness: 0 },
  lime: { color: "#d6cfc2", roughness: 0.97, metalness: 0 },
  oak: { color: "#7c5f3e", roughness: 0.66, metalness: 0 },
  roof: { color: "#2c2b28", roughness: 0.78, metalness: 0 },
  heath: { color: "#575643", roughness: 1, metalness: 0 },
  gorse: { color: "#41412f", roughness: 1, metalness: 0 },
  gravel: { color: "#8f887b", roughness: 1, metalness: 0 },
  surf: { color: "#c9cfcd", roughness: 0.6, metalness: 0 },
  water: {
    color: "#1d3a43",
    roughness: 0.05,
    metalness: 0.45,
    envMapIntensity: 1.8,
  },
  sea: {
    color: "#1a2c34",
    roughness: 0.14,
    metalness: 0.55,
    envMapIntensity: 1.5,
  },
  glass: {
    color: "#9db3bd",
    roughness: 0.04,
    metalness: 0.1,
    transparent: true,
    opacity: 0.3,
    envMapIntensity: 2.6,
  },
} satisfies Record<string, SurfaceMaterial>;

/** Mullion positions along the western glazed elevation. */
const MULLIONS = [-8.6, -5.8, -3, -0.2, 2.6, 5.4, 7.6];

/** Coursing lines cut into the granite spine, read from a distance as stone. */
const COURSES = [1.1, 2.2, 3.3];

/**
 * Gorse and heather are scattered from a fixed seed rather than written out by
 * hand: the distribution needs to look unplanned, and it needs to be identical
 * on every render so the scene is reproducible.
 */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;

    let t = Math.imul(state ^ (state >>> 15), 1 | state);

    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Clump {
  position: Corner;
  scale: Corner;
}

function scatterClumps(count: number): Clump[] {
  const random = seededRandom(20260731);
  const clumps: Clump[] = [];

  while (clumps.length < count) {
    const x = -24 + random() * 96;
    const z = -80 + random() * 160;

    // Nothing grows on the built shelf, the pool terrace or the drive.
    const onShelf = x > -17 && x < 15 && z > -32 && z < 26;
    const onDrive = x > 5 && x < 14 && z > 18 && z < 50;

    if (onShelf || onDrive) {
      continue;
    }

    const spread = 1.1 + random() * 2.2;

    clumps.push({
      position: [x, 0.05, z],
      scale: [spread, 0.42 + random() * 0.5, spread * (0.7 + random() * 0.6)],
    });
  }

  return clumps;
}

/** The cliff, stepped rather than sheer, so it catches light on each ledge. */
const CLIFF_STEPS: Array<{ from: Corner; to: Corner }> = [
  { from: [-30, -12, -90], to: [-26, 0, 90] },
  { from: [-35, -24, -90], to: [-30, -11, 90] },
  { from: [-39, -37, -90], to: [-34, -23, 90] },
  { from: [-44, -47, -90], to: [-38, -36, 90] },
];

export function VellanHouse() {
  const clumps = useMemo(() => scatterClumps(64), []);

  return (
    <group>
      {/* ---------------------------------------------------------------
       * The headland. Heath on top, a stepped granite cliff falling to
       * the Atlantic at negative X, and a line of white water at its foot.
       * ------------------------------------------------------------- */}
      <Block
        from={[-26, -14, -90]}
        to={[110, 0, 90]}
        material={surface.heath}
        castShadow={false}
      />

      {CLIFF_STEPS.map((step) => (
        <Block
          key={`cliff-${step.from[1]}`}
          from={step.from}
          to={step.to}
          material={surface.graniteDark}
          castShadow={false}
        />
      ))}

      <Block
        from={[-52, -46.4, -90]}
        to={[-42, -46.1, 90]}
        material={surface.surf}
        castShadow={false}
        receiveShadow={false}
      />

      <mesh
        position={[-420, -46.6, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow={false}
      >
        <planeGeometry args={[900, 900]} />
        <meshStandardMaterial {...surface.sea} />
      </mesh>

      {/* The quarried shelf: the level ground that made the house possible. */}
      <Block
        from={[-17, 0, -32]}
        to={[15, 0.35, 26]}
        material={surface.granite}
        castShadow={false}
      />

      {clumps.map((clump) => (
        <mesh
          key={`clump-${clump.position[0]}-${clump.position[2]}`}
          position={clump.position}
          scale={clump.scale}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial {...surface.gorse} />
        </mesh>
      ))}

      {/* ---------------------------------------------------------------
       * The house. One granite spine running the length of the plan, with
       * everything that wants the view to the west of it and everything
       * that wants shelter to the east.
       * ------------------------------------------------------------- */}
      <Block
        from={[-0.45, 0, -16]}
        to={[0.45, 4.6, 10]}
        material={surface.granite}
      />

      {COURSES.map((y) => (
        <Block
          key={`course-${y}`}
          from={[-0.5, y, -16]}
          to={[0.5, y + 0.07, 10]}
          material={surface.graniteJoint}
          castShadow={false}
        />
      ))}

      {/* Western living volume: glazed to the sea, closed at both ends. */}
      <Block from={[-10, 0.35, -9]} to={[-0.45, 4.3, 8]} material={surface.glass} />
      <Block
        from={[-10.3, 0, -9.5]}
        to={[-0.45, 4.3, -9]}
        material={surface.granite}
      />
      <Block
        from={[-10.3, 0, 8]}
        to={[-0.45, 4.3, 8.5]}
        material={surface.granite}
      />
      <Block
        from={[-10.3, 0, -9.5]}
        to={[-0.45, 0.4, 8.5]}
        material={surface.granite}
        castShadow={false}
      />

      {MULLIONS.map((z) => (
        <Block
          key={`mullion-${z}`}
          from={[-10.14, 0.35, z - 0.08]}
          to={[-9.98, 4.3, z + 0.08]}
          material={surface.oak}
        />
      ))}

      {/* A thin roof with a short overhang: any more becomes a sail here. */}
      <Block
        from={[-10.9, 4.3, -10.1]}
        to={[1.1, 4.56, 9.1]}
        material={surface.roof}
      />

      {/* The terrace between the glazing and the cliff. */}
      <Block
        from={[-15.4, 0.3, -10]}
        to={[-10.3, 0.4, 9]}
        material={surface.granite}
        castShadow={false}
      />

      {/* Eastern accommodation: two lime-rendered blocks holding a courtyard. */}
      <Block from={[0.45, 0, -16]} to={[7.5, 3.6, -5]} material={surface.lime} />
      <Block from={[0.45, 0, 1]} to={[7.5, 3.6, 10]} material={surface.lime} />

      <Block
        from={[0.2, 3.6, -16.6]}
        to={[8.1, 3.84, -4.6]}
        material={surface.roof}
      />
      <Block
        from={[0.2, 3.6, 0.6]}
        to={[8.1, 3.84, 10.6]}
        material={surface.roof}
      />

      {/* Openings in the eastern blocks, read as recesses from the air. */}
      <Block
        from={[7.44, 1, -13.5]}
        to={[7.56, 2.9, -10]}
        material={surface.glass}
        castShadow={false}
      />
      <Block
        from={[7.44, 1, 3]}
        to={[7.56, 2.9, 6.5]}
        material={surface.glass}
        castShadow={false}
      />

      {/* The sheltered courtyard, walled to the east. */}
      <Block
        from={[0.45, 0.35, -5]}
        to={[7.5, 0.45, 1]}
        material={surface.gravel}
        castShadow={false}
      />
      <Block from={[7.1, 0, -5]} to={[7.5, 2.6, 1]} material={surface.granite} />

      {/* Chimney mass, with a cap. */}
      <Block
        from={[2.8, 0, -13.8]}
        to={[4.3, 7.4, -12.3]}
        material={surface.granite}
      />
      <Block
        from={[2.6, 7.4, -14]}
        to={[4.5, 7.7, -12.1]}
        material={surface.graniteDark}
      />

      {/* ---------------------------------------------------------------
       * The twenty-metre lap pool, cut into the shelf the quarry left.
       * ------------------------------------------------------------- */}
      <Block
        from={[-11.2, 0.35, -26.2]}
        to={[-6.2, 0.5, -4.8]}
        material={surface.granite}
        castShadow={false}
      />
      <Block
        from={[-10.4, 0.36, -25.6]}
        to={[-7, 0.46, -5.4]}
        material={surface.water}
        castShadow={false}
      />

      {/* ---------------------------------------------------------------
       * Approach: forecourt, drive, and the separate guest building.
       * ------------------------------------------------------------- */}
      <Block
        from={[-3, 0, 11.5]}
        to={[13, 0.07, 19]}
        material={surface.gravel}
        castShadow={false}
      />
      <Block
        from={[7.5, 0, 19]}
        to={[12, 0.07, 62]}
        material={surface.gravel}
        castShadow={false}
      />

      <Block from={[17, 0, 13]} to={[26, 3.4, 20]} material={surface.lime} />
      <Block
        from={[16.7, 3.4, 12.7]}
        to={[26.3, 3.64, 20.3]}
        material={surface.roof}
      />
    </group>
  );
}
