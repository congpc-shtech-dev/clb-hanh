import type { MotionProps } from "./types";

export function MotionCoVua({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Bàn cờ vua với quân mã di chuyển hình chữ L"}
    >
      <rect x="136" y="88" width="208" height="208" rx="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="136" y="88" width="52" height="52" fill="var(--club-soft)" />
      <rect x="240" y="88" width="52" height="52" fill="var(--club-soft)" />
      <rect x="188" y="140" width="52" height="52" fill="var(--club-soft)" />
      <rect x="292" y="140" width="52" height="52" fill="var(--club-soft)" />
      <rect x="136" y="192" width="52" height="52" fill="var(--club-soft)" />
      <rect x="240" y="192" width="52" height="52" fill="var(--club-soft)" />
      <rect x="188" y="244" width="52" height="52" fill="var(--club-soft)" />
      <rect x="292" y="244" width="52" height="52" fill="var(--club-soft)" />
      <rect x="136" y="88" width="208" height="208" rx="12" stroke="var(--ink)" strokeWidth="2" />
      <g className="m-knight">
        <path
          d="M196 274H232V260L224 252C228 242 228 228 218 220L222 210L208 216C198 220 194 232 204 236L212 238L196 260Z"
          fill="var(--club)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
