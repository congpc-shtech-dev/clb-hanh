"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

interface ClubLogo3DProps {
  src: string;
  clubName: string;
}

export function ClubLogo3D({ src, clubName }: ClubLogo3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, active: false });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 26).toFixed(2)),
      ry: Number((nx * 28).toFixed(2)),
      tx: Number((-nx * 14).toFixed(2)),
      active: true,
    });
  }

  function handlePointerLeave() {
    setTilt({ rx: 0, ry: 0, tx: 0, active: false });
  }

  const stageStyle = {
    "--rx": `${tilt.rx}deg`,
    "--ry": `${tilt.ry}deg`,
    "--tx": `${tilt.tx}px`,
  } as CSSProperties;

  return (
    <div
      ref={stageRef}
      className={tilt.active ? "logo-3d-stage is-tilting" : "logo-3d-stage"}
      style={stageStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="logo-3d-rig">
        {/* Dark-mode running LED aura layers */}
        <span className="logo-3d__led-glow" aria-hidden="true" />
        <span className="logo-3d__led-ring" aria-hidden="true" />
        {/* Back depth layer gives genuine 3D medallion thickness following alpha silhouette */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          aria-hidden="true"
          width={384}
          height={384}
          className="logo-3d__depth"
          decoding="async"
        />
        {/* Front crisp cutout logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`Logo ${clubName}`}
          width={384}
          height={384}
          className="logo-3d__face"
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="logo-3d__floor" aria-hidden="true" />
    </div>
  );
}
