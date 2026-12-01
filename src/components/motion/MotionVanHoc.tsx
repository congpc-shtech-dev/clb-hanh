import type { MotionProps } from "./types";

export function MotionVanHoc({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Trang giấy và ngòi bút máy lướt nhẹ"}
    >
      <rect x="128" y="84" width="188" height="206" rx="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="160" y1="132" x2="272" y2="132" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
      <line x1="160" y1="164" x2="282" y2="164" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <line x1="160" y1="196" x2="260" y2="196" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <line x1="160" y1="228" x2="232" y2="228" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <g className="m-slide-x">
        <path
          d="M276 238L348 124L374 140L302 254L266 266Z"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="330" y1="152" x2="356" y2="168" stroke="var(--surface)" strokeWidth="2" />
      </g>
    </svg>
  );
}
