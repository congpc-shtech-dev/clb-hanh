import type { MotionProps } from "./types";

export function MotionDiaLy({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Quả địa cầu cùng lá cây đung đưa nhẹ"}
    >
      <circle cx="240" cy="184" r="92" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <ellipse cx="240" cy="184" rx="46" ry="92" stroke="var(--ink)" strokeWidth="2" />
      <line x1="148" y1="184" x2="332" y2="184" stroke="var(--ink)" strokeWidth="2" />
      <path d="M162 140C196 152 284 152 318 140" stroke="var(--ink)" strokeWidth="2" />
      <path d="M162 228C196 216 284 216 318 228" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-sway">
        <path
          d="M286 122C312 88 358 84 374 96C368 134 334 156 294 148"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M292 144L344 108" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle className="m-float" cx="122" cy="116" r="14" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <circle className="m-float-alt" cx="364" cy="252" r="10" fill="var(--surface)" stroke="var(--club)" strokeWidth="2" />
    </svg>
  );
}
