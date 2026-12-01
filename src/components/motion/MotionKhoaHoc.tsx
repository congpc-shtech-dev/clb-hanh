import type { MotionProps } from "./types";

export function MotionKhoaHoc({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Mô hình nguyên tử với quỹ đạo chuyển động"}
    >
      <g className="m-orbit">
        <ellipse cx="240" cy="180" rx="112" ry="44" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="352" cy="180" r="9" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <g transform="rotate(60 240 180)">
        <g className="m-orbit-rev">
          <ellipse cx="240" cy="180" rx="112" ry="44" stroke="var(--ink)" strokeWidth="2" />
          <circle cx="128" cy="180" r="9" fill="var(--surface)" stroke="var(--club)" strokeWidth="2" />
        </g>
      </g>
      <g transform="rotate(120 240 180)">
        <ellipse cx="240" cy="180" rx="112" ry="44" stroke="var(--club)" strokeWidth="2" />
      </g>
      <circle className="m-pulse" cx="240" cy="180" r="22" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
