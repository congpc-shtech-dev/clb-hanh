import type { MotionProps } from "./types";

export function MotionSach({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Cuốn sách mở với trang giấy nổi nhẹ"}
    >
      <path
        d="M96 124C144 106 196 112 240 138C284 112 336 106 384 124V262C336 244 284 250 240 274C196 250 144 244 96 262Z"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="240" y1="138" x2="240" y2="274" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-float">
        <path
          d="M240 138C276 104 322 94 360 108V232C322 218 276 226 240 256Z"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="268" y1="156" x2="332" y2="146" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
        <line x1="268" y1="184" x2="324" y2="176" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <line x1="126" y1="162" x2="206" y2="172" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <line x1="126" y1="190" x2="196" y2="198" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <line x1="126" y1="218" x2="184" y2="224" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
