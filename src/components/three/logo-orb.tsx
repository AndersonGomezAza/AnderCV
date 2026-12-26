"use client";

import dynamic from "next/dynamic";

const LogoOrbScene = dynamic(
  () => import("./logo-orb-scene").then((mod) => mod.LogoOrbScene),
  { ssr: false }
);

export function LogoOrb({ className }: { className?: string }) {
  return (
    <div className={className}>
      <LogoOrbScene />
    </div>
  );
}
