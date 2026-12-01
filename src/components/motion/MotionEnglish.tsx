import type { MotionProps } from "./types";

export function MotionEnglish({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Hai bong bóng thoại nổi nhẹ với dấu đang gõ"}
    >
      <g className="m-float">
        <rect
          x="104"
          y="88"
          width="196"
          height="118"
          rx="22"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
        <path
          d="M148 206L128 232L176 206"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="138" y1="128" x2="246" y2="128" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
        <line x1="138" y1="152" x2="214" y2="152" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        <line x1="138" y1="176" x2="188" y2="176" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="m-float-alt">
        <rect
          x="212"
          y="162"
          width="172"
          height="98"
          rx="20"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
        <path
          d="M326 260L348 284L302 260"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle className="m-dot-1" cx="268" cy="211" r="7" fill="var(--surface)" />
        <circle className="m-dot-2" cx="298" cy="211" r="7" fill="var(--surface)" />
        <circle className="m-dot-3" cx="328" cy="211" r="7" fill="var(--surface)" />
      </g>
    </svg>
  );
}
