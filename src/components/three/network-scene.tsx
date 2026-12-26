"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const POINT_COUNT = 130;
const LINK_DISTANCE = 1.15;
const VIOLET = new THREE.Color("#8b5cf6");
const FUCHSIA = new THREE.Color("#d946ef");

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function buildPoints() {
  const positions = new Float32Array(POINT_COUNT * 3);
  for (let i = 0; i < POINT_COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 11;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  return positions;
}

function buildLinks(positions: Float32Array) {
  const verts: number[] = [];
  const colors: number[] = [];
  for (let i = 0; i < POINT_COUNT; i++) {
    const ax = positions[i * 3];
    const ay = positions[i * 3 + 1];
    const az = positions[i * 3 + 2];
    for (let j = i + 1; j < POINT_COUNT; j++) {
      const bx = positions[j * 3];
      const by = positions[j * 3 + 1];
      const bz = positions[j * 3 + 2];
      const d = Math.hypot(ax - bx, ay - by, az - bz);
      if (d < LINK_DISTANCE) {
        verts.push(ax, ay, az, bx, by, bz);
        const t = d / LINK_DISTANCE;
        const c = VIOLET.clone().lerp(FUCHSIA, t);
        colors.push(c.r, c.g, c.b, c.r, c.g, c.b);
      }
    }
  }
  return {
    positions: new Float32Array(verts),
    colors: new Float32Array(colors),
  };
}

function Network({ reducedMotion }: { reducedMotion: boolean }) {
  const points = useMemo(() => buildPoints(), []);
  const links = useMemo(() => buildLinks(points), [points]);
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion || !group.current) return;
    group.current.rotation.y += delta * 0.045;
    group.current.rotation.x = Math.sin(Date.now() * 0.00008) * 0.08;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color="#c4b5fd"
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[links.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[links.colors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export function NetworkScene() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 6], fov: 50 }}
    >
      <Network reducedMotion={reducedMotion} />
    </Canvas>
  );
}
