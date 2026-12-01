import type { MotionProps } from "./types";

export function MotionDichVuSo({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Điện thoại và tín hiệu dịch vụ số lan tỏa"}
    >
      <rect x="174" y="76" width="132" height="212" rx="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="220" y1="98" x2="260" y2="98" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <rect x="192" y="116" width="96" height="124" rx="10" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M222 178L235 191L260 164" stroke="var(--surface)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="240" cy="264" r="8" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-ripple">
        <path d="M326 144C346 164 346 196 326 216" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
        <path d="M154 144C134 164 134 196 154 216" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
