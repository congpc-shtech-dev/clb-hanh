import type { MotionProps } from "./types";

export function MotionTrongTai({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Chiếc còi trọng tài phát tín hiệu vòng sóng"}
    >
      <g className="m-sway">
        <path
          d="M128 164H256C296 164 328 194 328 232C328 270 296 296 256 296C216 296 188 268 188 232C188 220 190 210 196 200H128V164Z"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="256" cy="232" r="24" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <g className="m-ripple">
        <path d="M188 124C212 104 248 104 272 124" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="m-ripple-2">
        <path d="M164 98C204 68 256 68 296 98" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
