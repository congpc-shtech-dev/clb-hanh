import type { MotionProps } from "./types";

export function MotionTinhNguyen({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Hai bàn tay nâng trái tim nhịp thở và vòng tròn lan tỏa"}
    >
      <circle className="m-ripple" cx="240" cy="154" r="68" stroke="var(--club)" strokeWidth="2" />
      <circle className="m-ripple-2" cx="240" cy="154" r="96" stroke="var(--club)" strokeWidth="2" />
      <g className="m-pulse">
        <path
          d="M240 198C240 198 188 166 188 134C188 116 202 104 218 104C228 104 236 110 240 118C244 110 252 104 262 104C278 104 292 116 292 134C292 166 240 198 240 198Z"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M112 224C144 212 174 222 204 242H276C306 222 336 212 368 224L352 260C324 254 296 270 264 270H216C184 270 156 254 128 260Z"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
