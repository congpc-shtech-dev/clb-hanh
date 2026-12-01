import type { MotionProps } from "./types";

export function MotionLichSu({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Cuộn sử liệu mở ra cùng khung cột di sản"}
    >
      <line x1="112" y1="274" x2="368" y2="274" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <rect x="136" y="138" width="24" height="136" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="320" y="138" width="24" height="136" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M114 138L240 84L366 138Z" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <g className="m-float">
        <rect x="186" y="156" width="108" height="96" rx="10" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <line x1="206" y1="184" x2="274" y2="184" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
        <line x1="206" y1="206" x2="262" y2="206" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        <line x1="206" y1="228" x2="248" y2="228" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
