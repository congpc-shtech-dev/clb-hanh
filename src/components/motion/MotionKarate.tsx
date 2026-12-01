import type { MotionProps } from "./types";

export function MotionKarate({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Vòng mặt trời võ đạo cùng dải đai karate cân đối"}
    >
      <circle className="m-pulse" cx="240" cy="146" r="64" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="116" y="210" width="248" height="32" rx="16" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-sway">
        <path d="M226 242L194 294L220 302L242 252" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M254 242L286 294L260 302L238 252" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <rect x="220" y="202" width="40" height="48" rx="10" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
