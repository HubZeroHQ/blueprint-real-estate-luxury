"use client";

import { useEffect, useMemo } from "react";
import { BackSide, Color, Vector3 } from "three";

/**
 * The sky.
 *
 * Written rather than imported. A physically-derived sky model renders a
 * saturated holiday blue that fights everything else in this palette, and the
 * one bundled with the ecosystem also emits shader-compiler warnings on some
 * drivers. This is three colours and a sun, which is all the scene needs: a
 * cool zenith, a pale horizon, and a warm bloom around the sun that grows as
 * it drops.
 *
 * The sun direction is a uniform, so the sky follows the key light through
 * the sequence without a single React re-render.
 */
const vertexShader = /* glsl */ `
  varying vec3 vWorldDirection;

  void main() {
    vWorldDirection = normalize((modelMatrix * vec4(position, 1.0)).xyz);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGlow;
  uniform vec3 uSun;

  varying vec3 vWorldDirection;

  void main() {
    vec3 direction = normalize(vWorldDirection);

    // Height in the dome, eased so the horizon band stays low and wide.
    float height = clamp(direction.y * 0.5 + 0.5, 0.0, 1.0);
    float gradient = pow(smoothstep(0.42, 0.96, height), 0.85);

    vec3 colour = mix(uHorizon, uZenith, gradient);

    // A broad warm bloom toward the sun, strongest just above the horizon.
    float toSun = max(dot(direction, normalize(uSun)), 0.0);
    float bloom = pow(toSun, 6.0) * 0.55 + pow(toSun, 1.6) * 0.18;
    float lowSun = 1.0 - smoothstep(0.0, 0.55, normalize(uSun).y);

    colour = mix(colour, uGlow, clamp(bloom * (0.45 + lowSun * 0.75), 0.0, 1.0));

    // A little haze immediately above the water line.
    colour = mix(colour, uHorizon, smoothstep(0.52, 0.44, height) * 0.5);

    gl_FragColor = vec4(colour, 1.0);
  }
`;

export interface SkyUniforms {
  /** Present so the set satisfies the renderer's uniform map; the named
   *  members below are what the rig actually drives. */
  [uniform: string]: { value: Vector3 | Color };
  uSun: { value: Vector3 };
  uZenith: { value: Color };
  uHorizon: { value: Color };
  uGlow: { value: Color };
}

interface SkyDomeProps {
  /** Populated on mount so the rig can drive the sun without re-rendering. */
  uniformsRef: React.RefObject<SkyUniforms | null>;
}

export function SkyDome({ uniformsRef }: SkyDomeProps) {
  const uniforms = useMemo<SkyUniforms>(
    () => ({
      uSun: { value: new Vector3(-0.9, 0.4, -0.2) },
      uZenith: { value: new Color("#5d7387") },
      uHorizon: { value: new Color("#cdd2cf") },
      uGlow: { value: new Color("#f4d9b4") },
    }),
    []
  );

  useEffect(() => {
    uniformsRef.current = uniforms;

    return () => {
      uniformsRef.current = null;
    };
  }, [uniforms, uniformsRef]);

  return (
    <mesh scale={1400} renderOrder={-1}>
      <sphereGeometry args={[1, 32, 20]} />
      <shaderMaterial
        side={BackSide}
        depthWrite={false}
        fog={false}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}
