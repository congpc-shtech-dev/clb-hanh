import type { MotionProps } from "./types";

export function MotionEsports({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Tay cầm chơi game cùng các nút tín hiệu nhịp nhàng"}
    >
      <g className="m-float">
        <path
          d="M148 128H332C358 128 378 152 374 184L364 242C360 262 338 272 322 258L292 232H188L158 258C142 272 120 262 116 242L106 184C102 152 122 128 148 128Z"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="176" y1="160" x2="176" y2="204" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        <line x1="154" y1="182" x2="198" y2="182" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        <circle className="m-dot-1" cx="304" cy="166" r="9" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
        <circle className="m-dot-2" cx="326" cy="188" r="9" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
        <circle className="m-dot-3" cx="282" cy="188" r="9" fill="var(--surface)" stroke="var(--club)" strokeWidth="2" />
      </g>
    </svg>
  );
}
