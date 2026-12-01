import type { MotionProps } from "./types";

export function MotionCauLong({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Vợt cầu lông và quả cầu bay theo vòng cung"}
    >
      <path d="M164 218C214 114 306 104 358 176" stroke="var(--ink)" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
      <g transform="rotate(-24 148 214)">
        <ellipse cx="148" cy="158" rx="44" ry="56" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <line x1="148" y1="102" x2="148" y2="214" stroke="var(--line)" strokeWidth="2" />
        <line x1="104" y1="158" x2="192" y2="158" stroke="var(--line)" strokeWidth="2" />
        <line x1="148" y1="214" x2="148" y2="286" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        <rect x="140" y="256" width="16" height="34" rx="6" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <g className="m-shuttle">
        <path d="M236 164L276 144L268 184Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="234" cy="166" r="10" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      </g>
    </svg>
  );
}
