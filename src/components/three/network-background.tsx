"use client";

import dynamic from "next/dynamic";

const NetworkScene = dynamic(
  () => import("./network-scene").then((mod) => mod.NetworkScene),
  { ssr: false }
);

export function NetworkBackground({ className }: { className?: string }) {
  return (
    <div className={className ?? "pointer-events-none absolute inset-0"}>
      <NetworkScene />
    </div>
  );
}
