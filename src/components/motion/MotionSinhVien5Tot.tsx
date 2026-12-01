import type { MotionProps } from "./types";

export function MotionSinhVien5Tot({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Biểu trưng năm cánh tỏa nhịp đều"}
    >
      <circle className="m-ripple" cx="240" cy="180" r="102" stroke="var(--club)" strokeWidth="2" />
      <g className="m-pulse">
        <polygon
          points="240,82 268,144 336,152 286,198 299,264 240,231 181,264 194,198 144,152 212,144"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="240" cy="182" r="32" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
        <path
          d="M226 182L236 192L256 172"
          stroke="var(--surface)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
