"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "ued-audio";
const AUDIO_SRC = "/audio/jinglebell.mp3";
const DEFAULT_VOLUME = 0.3;

function getStoredPreference(): "on" | "off" | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "on" || saved === "off" ? saved : null;
  } catch {
    return null;
  }
}

export function AudioToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const cleanupUnlockRef = useRef<(() => void) | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = DEFAULT_VOLUME;
    audio.loop = true;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    const saved = getStoredPreference();

    const detachUnlock = () => {
      if (cleanupUnlockRef.current) {
        cleanupUnlockRef.current();
        cleanupUnlockRef.current = null;
      }
    };

    let deferTimer: ReturnType<typeof setTimeout> | undefined;

    if (saved !== "off") {
      const startAudio = () => {
        audio.volume = DEFAULT_VOLUME;
        audio.muted = false;
        return audio.play();
      };

      const attachGestureUnlock = () => {
        if (cleanupUnlockRef.current) return;
        const unlockOnGesture = (event: Event) => {
          const target = event.target;
          if (target instanceof Element && target.closest(".site-audio-toggle")) {
            return;
          }
          if (getStoredPreference() === "off") {
            detachUnlock();
            return;
          }
          startAudio()
            .then(() => {
              detachUnlock();
            })
            .catch(() => {
              // Keep listener until an eligible activation gesture occurs
            });
        };

        window.addEventListener("pointerdown", unlockOnGesture, { passive: true });
        window.addEventListener("keydown", unlockOnGesture, { passive: true });
        window.addEventListener("touchstart", unlockOnGesture, { passive: true });

        cleanupUnlockRef.current = () => {
          window.removeEventListener("pointerdown", unlockOnGesture);
          window.removeEventListener("keydown", unlockOnGesture);
          window.removeEventListener("touchstart", unlockOnGesture);
        };
      };

      // Defer MP3 fetch until after critical initial FCP/LCP paint, while unlocking immediately on early tap
      attachGestureUnlock();
      deferTimer = setTimeout(() => {
        if (getStoredPreference() === "off" || !audio.paused) return;
        startAudio()
          .then(() => {
            detachUnlock();
          })
          .catch(() => {
            // Browser autoplay gate remains handled by gesture listener
          });
      }, 450);
    }

    return () => {
      if (deferTimer) clearTimeout(deferTimer);
      detachUnlock();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;

    if (cleanupUnlockRef.current) {
      cleanupUnlockRef.current();
      cleanupUnlockRef.current = null;
    }

    if (!audio.paused) {
      audio.pause();
      try {
        window.localStorage.setItem(STORAGE_KEY, "off");
      } catch {
        // Ignore storage errors in private browsing modes
      }
      return;
    }

    audio.volume = DEFAULT_VOLUME;
    audio.muted = false;
    try {
      window.localStorage.setItem(STORAGE_KEY, "on");
    } catch {
      // Ignore storage errors in private browsing modes
    }
    audio.play().catch(() => {
      setIsPlaying(false);
    });
  }

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="none" aria-hidden="true" />
      <button
        type="button"
        onClick={toggleAudio}
        className={
          isPlaying
            ? "site-audio-toggle is-playing inline-flex items-center justify-center transition-colors duration-200"
            : "site-audio-toggle inline-flex items-center justify-center transition-colors duration-200"
        }
        aria-label={isPlaying ? "Tắt nhạc nền" : "Bật nhạc nền"}
        title={isPlaying ? "Nhạc nền đang phát (30%) · Nhấn để tắt" : "Nhạc nền đang tắt · Nhấn để bật (30%)"}
        aria-pressed={isPlaying}
      >
        {isPlaying ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path className="site-audio-toggle__wave-1" d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path className="site-audio-toggle__wave-2" d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="22" y1="9" x2="16" y2="15" />
            <line x1="16" y1="9" x2="22" y2="15" />
          </svg>
        )}
      </button>
    </>
  );
}
