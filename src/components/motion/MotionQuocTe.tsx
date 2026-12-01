import type { MotionProps } from "./types";

export function MotionQuocTe({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Quả địa cầu với đường kết nối xoay nhịp"}
    >
      <circle cx="240" cy="180" r="84" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <ellipse cx="240" cy="180" rx="40" ry="84" stroke="var(--ink)" strokeWidth="2" />
      <line x1="156" y1="180" x2="324" y2="180" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-orbit">
        <circle cx="240" cy="180" r="114" stroke="var(--club)" strokeWidth="2" strokeDasharray="10 10" />
        <circle cx="354" cy="180" r="10" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="126" cy="180" r="10" fill="var(--surface)" stroke="var(--club)" strokeWidth="2" />
      </g>
    </svg>
  );
}
