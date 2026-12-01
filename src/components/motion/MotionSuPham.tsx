import type { MotionProps } from "./types";

export function MotionSuPham({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Bảng lớp học với nét phấn chuyển động"}
    >
      <rect x="92" y="84" width="296" height="186" rx="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="108" y="100" width="264" height="154" rx="8" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="138" y1="142" x2="258" y2="142" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      <line x1="138" y1="174" x2="312" y2="174" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      <line x1="138" y1="206" x2="232" y2="206" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      <rect x="196" y="270" width="88" height="14" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-slide-x">
        <rect x="278" y="196" width="46" height="12" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      </g>
    </svg>
  );
}
