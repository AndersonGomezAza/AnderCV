"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);
  return reduced;
}

function Orb({ reducedMotion }: { reducedMotion: boolean }) {
  const core = useRef<Mesh>(null);
  const shell = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (core.current) {
      core.current.rotation.y += delta * 0.6;
      core.current.rotation.x += delta * 0.25;
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.3;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 2]} intensity={12} color="#d946ef" />
      <pointLight position={[-2, -1, 1]} intensity={6} color="#8b5cf6" />
      <mesh ref={core}>
        <icosahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.9}
          roughness={0.25}
          metalness={0.4}
        />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.98, 0]} />
        <meshBasicMaterial color="#e9d5ff" wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function LogoOrbScene() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 3], fov: 40 }}
    >
      <Orb reducedMotion={reducedMotion} />
    </Canvas>
  );
}
