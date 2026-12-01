import type { MotionProps } from "./types";

export function MotionDiw({ className = "motion", decorative }: MotionProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Các thanh sóng âm và nhịp nhảy lên xuống đều đặn"}
    >
      <line x1="112" y1="264" x2="368" y2="264" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <rect className="m-bar-1" x="132" y="152" width="28" height="112" rx="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect className="m-bar-2" x="178" y="114" width="28" height="150" rx="14" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <rect className="m-bar-3" x="224" y="88" width="28" height="176" rx="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect className="m-bar-4" x="270" y="122" width="28" height="142" rx="14" fill="var(--club)" stroke="var(--ink)" strokeWidth="2" />
      <rect className="m-bar-5" x="316" y="158" width="28" height="106" rx="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
