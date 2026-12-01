import type { MotionProps } from "./types";

export function MotionDks({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Loa hoạt náo phát sóng vòng tròn lan tỏa"}
    >
      <g className="m-sway">
        <path
          d="M132 162H186L286 112V248L186 198H132C122 198 114 190 114 180C114 170 122 162 132 162Z"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M186 162V198L286 248V112L186 162Z" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M150 198L164 248H188L174 198" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <g className="m-ripple">
        <path d="M314 148C332 164 332 196 314 212" stroke="var(--club)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="m-ripple-2">
        <path d="M338 126C368 154 368 206 338 234" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
