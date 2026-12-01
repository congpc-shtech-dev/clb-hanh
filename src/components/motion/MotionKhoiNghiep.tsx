import type { MotionProps } from "./types";

export function MotionKhoiNghiep({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Bóng đèn ý tưởng tỏa tia sáng nhịp nhàng"}
    >
      <g className="m-pulse">
        <path
          d="M240 100C196 100 166 132 166 172C166 198 182 216 198 232V252H282V232C298 216 314 198 314 172C314 132 284 100 240 100Z"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M222 192L240 162L258 192" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="240" y1="162" x2="240" y2="232" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <rect x="206" y="252" width="68" height="18" rx="6" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="218" y="270" width="44" height="14" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-blink">
        <line x1="240" y1="56" x2="240" y2="78" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
        <line x1="142" y1="98" x2="160" y2="114" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
        <line x1="338" y1="98" x2="320" y2="114" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
        <line x1="118" y1="172" x2="142" y2="172" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
        <line x1="338" y1="172" x2="362" y2="172" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
