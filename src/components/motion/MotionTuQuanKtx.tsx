import type { MotionProps } from "./types";

export function MotionTuQuanKtx({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Tòa nhà ký túc xá cùng chiếc khiên bảo vệ nổi nhẹ"}
    >
      <rect x="118" y="102" width="166" height="172" rx="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="144" y="128" width="28" height="28" rx="5" fill="var(--club-soft)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="188" y="128" width="28" height="28" rx="5" fill="var(--club-soft)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="232" y="128" width="28" height="28" rx="5" fill="var(--club-soft)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="144" y="174" width="28" height="28" rx="5" fill="var(--club-soft)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="188" y="174" width="28" height="28" rx="5" fill="var(--club-soft)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="184" y="226" width="36" height="48" rx="4" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-float">
        <path
          d="M312 134L368 152V198C368 232 344 256 312 268C280 256 256 232 256 198V152L312 134Z"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M296 198L308 210L330 186" stroke="var(--surface)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
