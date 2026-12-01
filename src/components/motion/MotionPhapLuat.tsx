import type { MotionProps } from "./types";

export function MotionPhapLuat({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Cán cân công lý dao động thăng bằng"}
    >
      <line x1="240" y1="92" x2="240" y2="274" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <path d="M188 274H292" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <rect x="210" y="260" width="60" height="14" rx="5" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-tilt">
        <line x1="132" y1="126" x2="348" y2="126" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        <line x1="148" y1="126" x2="128" y2="196" stroke="var(--ink)" strokeWidth="2" />
        <line x1="148" y1="126" x2="168" y2="196" stroke="var(--ink)" strokeWidth="2" />
        <path d="M116 196H180C176 218 164 228 148 228C132 228 120 218 116 196Z" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
        <line x1="332" y1="126" x2="312" y2="196" stroke="var(--ink)" strokeWidth="2" />
        <line x1="332" y1="126" x2="352" y2="196" stroke="var(--ink)" strokeWidth="2" />
        <path d="M300 196H364C360 218 348 228 332 228C316 228 304 218 300 196Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <circle cx="240" cy="126" r="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
