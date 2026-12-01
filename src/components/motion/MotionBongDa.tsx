import type { MotionProps } from "./types";

export function MotionBongDa({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Khung thành và quả bóng lăn theo đường cong"}
    >
      <path d="M124 268V116H356V268" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="124" y1="166" x2="356" y2="166" stroke="var(--line)" strokeWidth="2" />
      <line x1="124" y1="216" x2="356" y2="216" stroke="var(--line)" strokeWidth="2" />
      <line x1="202" y1="116" x2="202" y2="268" stroke="var(--line)" strokeWidth="2" />
      <line x1="278" y1="116" x2="278" y2="268" stroke="var(--line)" strokeWidth="2" />
      <line x1="92" y1="268" x2="388" y2="268" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <ellipse className="m-shadow-scale" cx="182" cy="268" rx="28" ry="6" fill="var(--club)" />
      <g className="m-arc-ball">
        <circle cx="182" cy="236" r="28" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <polygon points="182,222 195,231 190,246 174,246 169,231" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      </g>
    </svg>
  );
}
