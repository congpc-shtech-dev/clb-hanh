import type { MotionProps } from "./types";

export function MotionVovinam({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Đai võ đạo và vòng tròn cân bằng chuyển động"}
    >
      <circle className="m-ripple" cx="240" cy="176" r="102" stroke="var(--club)" strokeWidth="2" />
      <rect x="118" y="156" width="244" height="36" rx="18" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-sway">
        <path d="M222 192L186 276L218 286L242 206" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M258 192L294 276L262 286L238 206" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <rect x="216" y="148" width="48" height="52" rx="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="240" cy="174" r="10" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
