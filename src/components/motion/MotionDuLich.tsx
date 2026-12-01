import type { MotionProps } from "./types";

export function MotionDuLich({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "La bàn xoay nhẹ cùng tuyến đường hành trình"}
    >
      <path
        d="M92 268C144 210 198 256 244 190C290 124 342 152 388 96"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeDasharray="7 7"
        strokeLinecap="round"
      />
      <circle cx="92" cy="268" r="9" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="388" cy="96" r="9" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="240" cy="182" r="78" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="240" cy="182" r="64" stroke="var(--club)" strokeWidth="2" />
      <g className="m-sway-wide">
        <polygon
          points="240,126 254,182 240,238 226,182"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon points="240,182 254,182 240,238 226,182" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="240" cy="182" r="6" fill="var(--ink)" />
      </g>
    </svg>
  );
}
