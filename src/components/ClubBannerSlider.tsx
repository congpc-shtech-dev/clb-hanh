"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type TouchEvent,
} from "react";

interface ClubBannerSliderProps {
  banners: string[];
  clubName: string;
}

const AUTO_INTERVAL_MS = 4200;

export function ClubBannerSlider({ banners, clubName }: ClubBannerSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [transitionSeq, setTransitionSeq] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [pointerPos, setPointerPos] = useState({ x: 50, y: 50 });

  const touchStartXRef = useRef<number | null>(null);
  const total = banners.length;

  const goTo = useCallback(
    (nextIndex: number, dir: "next" | "prev") => {
      if (total <= 1) return;
      const normalized = ((nextIndex % total) + total) % total;
      setDirection(dir);
      setActiveIndex(normalized);
      setTransitionSeq((seq) => seq + 1);
    },
    [total]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, "next");
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, "prev");
  }, [activeIndex, goTo]);

  // Continuous automatic looping (only pauses while fullscreen lightbox is open)
  useEffect(() => {
    if (total <= 1 || lightboxOpen) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setDirection("next");
      setActiveIndex((prev) => (prev + 1) % total);
      setTransitionSeq((seq) => seq + 1);
    }, AUTO_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [total, lightboxOpen]);

  // Fullscreen Lightbox keyboard controls + scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowRight") {
        handleNext();
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, handleNext, handlePrev]);

  if (total === 0) return null;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    setPointerPos({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStartXRef.current === null || total <= 1) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  }

  const stageStyle = {
    "--bx": `${pointerPos.x}%`,
    "--by": `${pointerPos.y}%`,
  } as CSSProperties;

  const isRunning = total > 1 && !lightboxOpen;
  const currentSrc = banners[activeIndex] ?? banners[0];

  return (
    <>
      <section
        className="prism-banner"
        aria-roledescription="carousel"
        aria-label={`Banner hoạt động ${clubName}`}
        onPointerMove={handlePointerMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={stageStyle}
      >
        <div className="prism-banner__frame">
          <div
            className={`prism-banner__viewport prism-banner__viewport--${direction}`}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") handleNext();
              if (event.key === "ArrowLeft") handlePrev();
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setLightboxOpen(true);
              }
            }}
          >
            {banners.map((src, index) => {
              const isActive = index === activeIndex;
              const shouldLoad =
                index === 0 ||
                isActive ||
                index === (activeIndex + 1) % total ||
                index === (activeIndex - 1 + total) % total;

              return (
                <div
                  key={src}
                  className={isActive ? "prism-banner__slide is-active" : "prism-banner__slide"}
                  aria-hidden={!isActive}
                >
                  {shouldLoad ? (
                    <>
                      {/* Ambient color-matched blurred backdrop fills frame without cropping main photo */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt=""
                        aria-hidden="true"
                        className="prism-banner__backdrop"
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                      {/* Full uncropped photo — click to view fullscreen */}
                      <button
                        type="button"
                        className="prism-banner__zoom-trigger"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Xem toàn màn hình ảnh ${index + 1}/${total} của ${clubName}`}
                        tabIndex={isActive ? 0 : -1}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`Hoạt động ${clubName} — ảnh ${index + 1}/${total}`}
                          className="prism-banner__img"
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : undefined}
                          decoding="async"
                        />
                      </button>
                    </>
                  ) : null}
                </div>
              );
            })}

            {/* Chromatic Prism Glass Facets & Pointer-Reactive Refraction Sheen */}
            <div className="prism-banner__facets" aria-hidden="true" />
            <div className="prism-banner__glare" aria-hidden="true" />
            <div key={transitionSeq} className="prism-banner__sweep" aria-hidden="true" />

            {/* Top Floating Glass HUD */}
            <div className="prism-banner__top-hud">
              <span className="prism-banner__badge">
                <span className="prism-banner__dot-live" aria-hidden="true" />
                <span>Khoảnh khắc hoạt động</span>
                <span className="prism-banner__counter">
                  {String(activeIndex + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
                </span>
              </span>

              <button
                type="button"
                className="prism-banner__expand"
                onClick={() => setLightboxOpen(true)}
                aria-label="Xem ảnh toàn màn hình"
                title="Xem ảnh toàn màn hình"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
                <span className="prism-banner__expand-text">Xem full</span>
              </button>
            </div>

            {/* Left / Right Floating Glass Arrows */}
            {total > 1 ? (
              <>
                <button
                  type="button"
                  className="prism-banner__nav prism-banner__nav--prev"
                  onClick={handlePrev}
                  aria-label="Ảnh trước"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="prism-banner__nav prism-banner__nav--next"
                  onClick={handleNext}
                  aria-label="Ảnh tiếp theo"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </>
            ) : null}

            {/* Bottom Progress Dots */}
            {total > 1 ? (
              <div className="prism-banner__dots" role="tablist" aria-label="Chọn ảnh banner">
                {banners.map((_, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Xem ảnh ${index + 1} / ${total}`}
                      className={
                        isActive ? "prism-banner__dot is-active" : "prism-banner__dot"
                      }
                      onClick={() => goTo(index, index > activeIndex ? "next" : "prev")}
                    >
                      {isActive ? (
                        <span
                          key={`${activeIndex}-${transitionSeq}`}
                          className={
                            isRunning
                              ? "prism-banner__dot-fill is-running"
                              : "prism-banner__dot-fill"
                          }
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Fullscreen Liquid Glass Lightbox Viewer */}
      {lightboxOpen ? (
        <div
          className="prism-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh đầy đủ ${clubName} (${activeIndex + 1}/${total})`}
          onClick={() => setLightboxOpen(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="prism-lightbox__top" onClick={(e) => e.stopPropagation()}>
            <span className="prism-lightbox__caption">
              {clubName} · Ảnh {String(activeIndex + 1).padStart(2, "0")}/
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="prism-lightbox__close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Đóng xem ảnh toàn màn hình"
            >
              ✕
            </button>
          </div>

          <div className="prism-lightbox__stage" onClick={(e) => e.stopPropagation()}>
            {total > 1 ? (
              <button
                type="button"
                className="prism-banner__nav prism-lightbox__nav prism-lightbox__nav--prev"
                onClick={handlePrev}
                aria-label="Ảnh trước"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            ) : null}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentSrc}
              alt={`Hoạt động ${clubName} — ảnh đầy đủ ${activeIndex + 1}/${total}`}
              className="prism-lightbox__img"
            />

            {total > 1 ? (
              <button
                type="button"
                className="prism-banner__nav prism-lightbox__nav prism-lightbox__nav--next"
                onClick={handleNext}
                aria-label="Ảnh tiếp theo"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
