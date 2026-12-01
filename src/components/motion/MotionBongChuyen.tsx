import type { MotionProps } from "./types";

export function MotionBongChuyen({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Quả bóng chuyền nảy qua lưới theo đường parabol"}
    >
      <line x1="92" y1="276" x2="388" y2="276" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <line x1="240" y1="138" x2="240" y2="276" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="240" y="148" width="108" height="62" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="276" y1="148" x2="276" y2="210" stroke="var(--line)" strokeWidth="2" />
      <line x1="312" y1="148" x2="312" y2="210" stroke="var(--line)" strokeWidth="2" />
      <line x1="240" y1="179" x2="348" y2="179" stroke="var(--line)" strokeWidth="2" />
      <ellipse className="m-shadow-scale" cx="176" cy="276" rx="26" ry="5" fill="var(--club)" />
      <g className="m-arc-ball">
        <circle cx="176" cy="194" r="30" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M150 184C172 192 184 204 190 222" stroke="var(--club)" strokeWidth="2" />
        <path d="M168 166C184 182 194 194 206 196" stroke="var(--club)" strokeWidth="2" />
        <path d="M156 212C174 202 186 190 194 170" stroke="var(--ink)" strokeWidth="2" />
      </g>
    </svg>
  );
}
