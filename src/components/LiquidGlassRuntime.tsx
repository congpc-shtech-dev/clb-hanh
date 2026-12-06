"use client";

import { useEffect } from "react";

interface NavigatorExtended extends Navigator {
  userAgentData?: {
    brands?: Array<{ brand: string; version: string }>;
    mobile?: boolean;
  };
  deviceMemory?: number;
}

export function LiquidGlassRuntime() {
  useEffect(() => {
    const nav = navigator as NavigatorExtended;
    const html = document.documentElement;

    // 1. Progressive hardware downgrade on low-power devices (spec §11)
    try {
      const savedMode = window.localStorage.getItem("ued-glass-mode");
      const savedLevel = window.localStorage.getItem("ued-glass-level");
      const weakDevice =
        (nav.hardwareConcurrency ?? 8) <= 4 ||
        (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4);

      if (!savedMode && !savedLevel && weakDevice) {
        html.dataset.glass = "tinted";
      }

      // 2. Progressive Chromium desktop SVG refraction enhancement (spec §7)
      const isChromium = Boolean(
        nav.userAgentData?.brands?.some((b) => /Chromium|Google Chrome|Microsoft Edge/i.test(b.brand))
      );
      const isDesktop = !nav.userAgentData?.mobile && window.innerWidth >= 900;
      if (isChromium && isDesktop && !weakDevice) {
        html.classList.add("lg-chromium");
      }
    } catch {
      // Ignore environment inspection errors
    }

    // 3. rAF-throttled pointer-reactive specular highlight across .glass controls (zero layout thrash)
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let pendingTarget: HTMLElement | null = null;
    let pendingX = 0;
    let pendingY = 0;

    function flushPointer() {
      rafId = 0;
      const target = pendingTarget;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const mx = (((pendingX - rect.left) / rect.width) * 100).toFixed(1);
      const my = (((pendingY - rect.top) / rect.height) * 100).toFixed(1);
      target.style.setProperty("--mx", `${mx}%`);
      target.style.setProperty("--my", `${my}%`);
    }

    function handlePointerMove(event: PointerEvent) {
      if (prefersReduced.matches) return;
      const target = (event.target as HTMLElement | null)?.closest?.(".glass") as HTMLElement | null;
      if (!target) return;
      pendingTarget = target;
      pendingX = event.clientX;
      pendingY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flushPointer);
      }
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none" }}
      aria-hidden="true"
    >
      <defs>
        <filter
          id="lg-refract"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.012"
            numOctaves={2}
            seed={3}
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation={2} result="map" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale={18}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
