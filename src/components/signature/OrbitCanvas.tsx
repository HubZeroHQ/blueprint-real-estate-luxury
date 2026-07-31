"use client";

import { useEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Color, PCFShadowMap, Vector3 } from "three";
import type { DirectionalLight, Fog } from "three";

import type { RenderQuality } from "@/hooks/useRenderCapability";

import { sampleOrbit } from "./orbitPath";
import { SkyDome, type SkyUniforms } from "./SkyDome";
import { VellanHouse } from "./VellanHouse";

/** Afternoon key light, and the low western one it becomes. */
const KEY_HIGH = new Color("#fff5e6");
const KEY_LOW = new Color("#ffc384");

/** Distance haze at the top of the sequence, and at the end of it. */
const HAZE_HIGH = new Color("#c3cbcb");
const HAZE_LOW = new Color("#dcc3a4");

/** The sky's zenith and horizon, cooling and warming with the sun. */
const ZENITH_HIGH = new Color("#5b7488");
const ZENITH_LOW = new Color("#42536a");
const HORIZON_HIGH = new Color("#d0d5d1");
const HORIZON_LOW = new Color("#e8cdaa");

interface RigProps {
  progressRef: RefObject<number>;
  /** Set by the rig so the sequence can request a frame when scroll moves. */
  invalidateRef: RefObject<(() => void) | null>;
  quality: RenderQuality;
}

/**
 * The camera, the sun, and the air between them.
 *
 * Everything that changes across the sequence changes here, driven by one
 * scalar. Nothing in this component holds React state: scroll writes a number
 * into a ref, the sequence asks for a frame, and this runs once per requested
 * frame. A pinned sequence that re-rendered a React tree on every scroll tick
 * would not hold sixty frames a second on a phone.
 */
function Rig({ progressRef, invalidateRef, quality }: RigProps) {
  const invalidate = useThree((state) => state.invalidate);

  const sunRef = useRef<DirectionalLight>(null);
  const fogRef = useRef<Fog>(null);
  const skyRef = useRef<SkyUniforms | null>(null);

  const target = useMemo(() => new Vector3(), []);
  const sunPosition = useMemo(() => new Vector3(), []);
  const scratch = useMemo(() => new Color(), []);

  useEffect(() => {
    invalidateRef.current = invalidate;

    return () => {
      invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef]);

  useFrame(({ camera }) => {
    const sample = sampleOrbit(progressRef.current);
    const evening = sample.eveningness;

    camera.position.set(...sample.position);
    target.set(...sample.target);
    camera.lookAt(target);

    sunPosition.set(...sample.sun);

    const sun = sunRef.current;

    if (sun) {
      sun.position.copy(sunPosition).multiplyScalar(180);
      sun.color.copy(scratch.copy(KEY_HIGH).lerp(KEY_LOW, evening));
      sun.intensity = 3.2 - evening * 0.5;
    }

    fogRef.current?.color.copy(
      scratch.copy(HAZE_HIGH).lerp(HAZE_LOW, evening)
    );

    const sky = skyRef.current;

    if (sky) {
      sky.uSun.value.copy(sunPosition);
      sky.uZenith.value.copy(scratch.copy(ZENITH_HIGH).lerp(ZENITH_LOW, evening));
      sky.uHorizon.value.copy(
        scratch.copy(HORIZON_HIGH).lerp(HORIZON_LOW, evening)
      );
    }
  });

  const shadowSize = quality === "high" ? 2048 : 1024;

  return (
    <>
      {/*
        Distance haze, declared rather than assigned onto the scene, so its
        lifetime belongs to this component and its colour can warm with the
        sun through a ref instead of a re-render.
      */}
      <fog ref={fogRef} attach="fog" args={[HAZE_HIGH.getHex(), 150, 620]} />

      <SkyDome uniformsRef={skyRef} />

      <hemisphereLight args={["#b9c8d2", "#3f3f31", 0.75]} />

      <directionalLight
        ref={sunRef}
        castShadow
        intensity={3.2}
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.05}
        shadow-camera-near={80}
        shadow-camera-far={340}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
      />

      {/*
        Reflections are built once from three light shapes rather than loaded
        from an environment file: it keeps the glass and the water reading
        correctly without a network request the page would otherwise wait on.
      */}
      <Environment resolution={quality === "high" ? 128 : 64} frames={1}>
        <Lightformer
          intensity={1.5}
          position={[0, 14, 0]}
          rotation-x={Math.PI / 2}
          scale={[40, 40, 1]}
          color="#dae4e9"
        />
        <Lightformer
          intensity={3}
          position={[-18, 5, -4]}
          rotation-y={-Math.PI / 2}
          scale={[24, 12, 1]}
          color="#ffe3c0"
        />
        <Lightformer
          intensity={0.45}
          position={[0, -12, 0]}
          rotation-x={-Math.PI / 2}
          scale={[50, 50, 1]}
          color="#33352c"
        />
      </Environment>

      <VellanHouse />
    </>
  );
}

interface OrbitCanvasProps {
  progressRef: RefObject<number>;
  invalidateRef: RefObject<(() => void) | null>;
  quality: RenderQuality;
}

/**
 * The rendering surface for the signature sequence.
 *
 * `frameloop="demand"` is the important decision here. The scene is
 * completely static unless the page is scrolling, so rendering continuously
 * would spend a device's battery to show an unchanged image. Frames are
 * requested by the sequence instead, one per scroll update.
 */
export default function OrbitCanvas({
  progressRef,
  invalidateRef,
  quality,
}: OrbitCanvasProps) {
  return (
    <Canvas
      frameloop="demand"
      shadows={{ type: PCFShadowMap }}
      dpr={[1, quality === "high" ? 1.75 : 1.25]}
      camera={{ fov: 32, near: 1, far: 3000, position: [-115, 78, 0] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.02;
      }}
    >
      <Rig
        progressRef={progressRef}
        invalidateRef={invalidateRef}
        quality={quality}
      />
    </Canvas>
  );
}
