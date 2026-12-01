"use client";

import { useEffect, useRef, useState } from "react";
import { renderClubMotion } from "./index";

interface MotionStageProps {
  slug: string;
  clubName: string;
}

export function MotionStage({ slug, clubName }: MotionStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsPlaying(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsPlaying(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="motion-stage"
      aria-label={`Hình minh họa chuyển động của ${clubName}`}
      role="img"
    >
      {renderClubMotion(slug, {
        className: isPlaying ? "motion is-playing" : "motion",
        decorative: true,
      })}
    </div>
  );
}
