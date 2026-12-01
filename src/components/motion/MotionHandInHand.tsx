import type { MotionProps } from "./types";

export function MotionHandInHand({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Hai vòng tròn kết nối đan nhịp vào nhau"}
    >
      <circle className="m-ripple" cx="240" cy="180" r="104" stroke="var(--club)" strokeWidth="2" />
      <g className="m-float">
        <circle cx="196" cy="180" r="68" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <g className="m-float-alt">
        <circle cx="284" cy="180" r="68" fill="var(--club)" fillOpacity="0.88" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <circle cx="240" cy="180" r="18" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <circle className="m-pulse" cx="240" cy="180" r="8" fill="var(--club)" />
    </svg>
  );
}
