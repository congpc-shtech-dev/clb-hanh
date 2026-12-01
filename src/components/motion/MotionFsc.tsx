import type { MotionProps } from "./types";

export function MotionFsc({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Các bậc thang tiến lên cùng ngôi sao nổi nhẹ"}
    >
      <rect x="108" y="232" width="64" height="44" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="172" y="196" width="64" height="80" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="236" y="160" width="64" height="116" rx="8" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="300" y="124" width="64" height="152" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-float">
        <polygon
          points="332,68 340,86 360,88 345,101 349,120 332,110 315,120 319,101 304,88 324,86"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
