import type { MotionProps } from "./types";

export function MotionVoCoTruyen({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Vòng tròn âm dương võ cổ truyền xoay chậm"}
    >
      <g className="m-orbit">
        <circle cx="240" cy="180" r="96" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <path
          d="M240 84A96 96 0 0 1 240 276A48 48 0 0 1 240 180A48 48 0 0 0 240 84Z"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
        <circle cx="240" cy="132" r="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="240" cy="228" r="14" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      </g>
    </svg>
  );
}
