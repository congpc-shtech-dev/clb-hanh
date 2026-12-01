import type { MotionProps } from "./types";

export function MotionGuitar({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Cần đàn guitar với dây rung và nốt nhạc bay lên"}
    >
      <circle cx="192" cy="196" r="86" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="192" cy="196" r="34" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="192" y="168" width="210" height="56" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <line className="m-strum-1" x1="158" y1="180" x2="396" y2="180" stroke="var(--ink)" strokeWidth="2" />
      <line className="m-strum-2" x1="158" y1="191" x2="396" y2="191" stroke="var(--club)" strokeWidth="2" />
      <line className="m-strum-3" x1="158" y1="202" x2="396" y2="202" stroke="var(--ink)" strokeWidth="2" />
      <line className="m-strum-1" x1="158" y1="213" x2="396" y2="213" stroke="var(--club)" strokeWidth="2" />
      <g className="m-rise-1">
        <circle cx="290" cy="126" r="8" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M298 126V92L318 86" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="m-rise-2">
        <circle cx="348" cy="136" r="7" fill="var(--surface)" stroke="var(--club)" strokeWidth="2" />
        <path d="M355 136V106L372 100" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
