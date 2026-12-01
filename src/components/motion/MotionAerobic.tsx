import type { MotionProps } from "./types";

export function MotionAerobic({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Vòng tròn nhịp tim và sóng vận động đều đặn"}
    >
      <circle className="m-ripple" cx="240" cy="180" r="98" stroke="var(--club)" strokeWidth="2" />
      <circle cx="240" cy="180" r="82" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-pulse">
        <path
          d="M124 180H184L204 134L232 226L258 156L278 180H356"
          stroke="var(--club)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <circle className="m-float" cx="124" cy="180" r="9" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <circle className="m-float-alt" cx="356" cy="180" r="9" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
