import type { MotionProps } from "./types";

export function MotionVietChuDep({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Nét chữ uốn lượn cùng bút lông lướt nhẹ"}
    >
      <rect x="88" y="96" width="304" height="176" rx="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="112" y1="152" x2="368" y2="152" stroke="var(--line)" strokeWidth="2" />
      <line x1="112" y1="216" x2="368" y2="216" stroke="var(--line)" strokeWidth="2" />
      <path
        d="M126 212C154 146 184 146 196 206C210 154 242 154 258 206C276 164 306 164 334 198"
        stroke="var(--club)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="m-slide-x">
        <path
          d="M320 194L374 108L392 120L338 206L312 214Z"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
