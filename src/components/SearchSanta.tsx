"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

function playMarioJumpChime() {
  try {
    if (window.localStorage.getItem("ued-audio") === "off") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);

    osc.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // Ignore audio context errors when autoplay/audio hardware is unavailable
  }
}

export function SearchSanta() {
  const [jumping, setJumping] = useState(false);
  const [jumpSeq, setJumpSeq] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleJump(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Restart jump animation cleanly even on rapid consecutive clicks
    setJumping(false);
    setJumpSeq((prev) => prev + 1);
    playMarioJumpChime();

    requestAnimationFrame(() => {
      setJumping(true);
      timerRef.current = setTimeout(() => {
        setJumping(false);
      }, 620);
    });
  }

  return (
    <div className="search-santa-track" aria-hidden="false">
      <div className="search-santa-mover">
        <button
          type="button"
          className={jumping ? "search-santa-btn is-jumping" : "search-santa-btn"}
          onClick={handleJump}
          aria-label="Ông già Noel cầm túi quà đang chạy — bấm để nhảy như Mario"
          title="Bấm vào ông già Noel để nhảy!"
        >
          {jumpSeq > 0 ? (
            <span key={jumpSeq} className="search-santa__coin" aria-hidden="true">
              ★
            </span>
          ) : null}

          <span className="search-santa__gait" aria-hidden="true">
            <svg
              className="search-santa__svg"
              width="48"
              height="48"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Bulging festive gift sack slung over Santa's shoulder */}
              <g className="search-santa__sack">
                {/* Peeking wrapped presents */}
                <rect
                  x="13"
                  y="14"
                  width="9"
                  height="9"
                  rx="1.5"
                  transform="rotate(-14 13 14)"
                  fill="#10B981"
                  stroke="#065F46"
                  strokeWidth="1.4"
                />
                <path d="M16.5 13.5 18.5 22" stroke="#FEF08A" strokeWidth="1.8" />
                <rect
                  x="20"
                  y="12"
                  width="8"
                  height="8"
                  rx="1.5"
                  transform="rotate(10 20 12)"
                  fill="#FBBF24"
                  stroke="#92400E"
                  strokeWidth="1.4"
                />
                <path d="M24 12.2 22.8 19.6" stroke="#EF4444" strokeWidth="1.8" />
                {/* Sack body */}
                <path
                  d="M23 23C14 21 7 28 8 36C9 42 15 46 23 44C28 43 31 38 29 31C28 27 26 24 23 23Z"
                  fill="#C2410C"
                  stroke="#7C2D12"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 31C11 35 13 39 17 40"
                  stroke="#FDBA74"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Tied gold sack ribbon */}
                <path
                  d="M22 22.5 27.5 26"
                  stroke="#FACC15"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>

              {/* Back running leg */}
              <g className="search-santa__leg-back">
                <path
                  d="M32 45 26 54"
                  stroke="#B91C1C"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M24 54.5h8.5a2 2 0 0 1 2 2v1.2a1.8 1.8 0 0 1-1.8 1.8h-9.2a2 2 0 0 1-2-2v-1a2 2 0 0 1 2.5-2Z"
                  fill="#1E293B"
                />
              </g>

              {/* Front running leg */}
              <g className="search-santa__leg-front">
                <path
                  d="M37 45 43 54"
                  stroke="#DC2626"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M40.5 54.5h9a2 2 0 0 1 2 2v1.2a1.8 1.8 0 0 1-1.8 1.8h-9.2a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z"
                  fill="#0F172A"
                />
              </g>

              {/* Back arm gripping the gift sack */}
              <path
                d="M31 32 25 26"
                stroke="#B91C1C"
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <circle cx="24.5" cy="25.5" r="2.6" fill="#0F172A" />

              {/* Santa torso & red coat */}
              <path
                d="M28 29C27 36 27 44 29 47H43C45 43 45 35 42 29Z"
                fill="#DC2626"
                stroke="#991B1B"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Fluffy white coat bottom trim */}
              <rect x="27.2" y="44" width="17.6" height="4.4" rx="2.2" fill="#FFFFFF" />
              {/* Black belt & golden buckle */}
              <rect x="27.5" y="38.2" width="16.8" height="3.8" rx="1.2" fill="#1E293B" />
              <rect
                x="37.2"
                y="37.7"
                width="4.8"
                height="4.8"
                rx="1"
                fill="#FACC15"
                stroke="#92400E"
                strokeWidth="1"
              />

              {/* Santa head */}
              <g className="search-santa__head">
                {/* Face */}
                <circle cx="37.5" cy="21.5" r="7.2" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.2" />
                {/* Cheerful eye + sparkle */}
                <circle cx="40.6" cy="20.2" r="1.45" fill="#0F172A" />
                <circle cx="41.1" cy="19.7" r="0.45" fill="#FFFFFF" />
                {/* Rosy cheek & cute nose */}
                <circle cx="38.2" cy="22.8" r="1.5" fill="#FB7185" opacity="0.65" />
                <circle cx="44.2" cy="21.8" r="1.6" fill="#F87171" />
                {/* Fluffy white beard */}
                <path
                  d="M32 23.5C32 28.5 35.5 31.8 40 31.4C43.2 31.1 45.2 28.5 45.3 25.2C43.4 25.6 41.2 25.2 39.2 24.3C36.6 25.2 34.2 24.8 32 23.5Z"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />
                {/* Mustache */}
                <path
                  d="M37.5 24.2C39.6 23 42.6 23.3 44.8 24.7"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Red Santa hat curving back */}
                <path
                  d="M30.2 17.5C31.5 11.2 38 9.2 43.4 13.5C41.2 10.6 34.5 9.6 27.6 12.2C25 13.2 23.4 15.2 23.2 17.4L30.2 17.5Z"
                  fill="#DC2626"
                  stroke="#991B1B"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M29.8 17.6C31.5 12 39.8 11.2 44.2 16.8L29.8 17.6Z"
                  fill="#EF4444"
                />
                {/* White hat fur brim */}
                <rect x="29.4" y="15.2" width="15.6" height="3.8" rx="1.9" fill="#FFFFFF" />
                {/* Bouncing pom-pom */}
                <circle className="search-santa__pom" cx="23.2" cy="17.2" r="2.9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.9" />
              </g>

              {/* Front arm (swings while running, punches skyward on Mario jump!) */}
              <g className="search-santa__arm-front">
                <path
                  d="M38 32 45 36.5"
                  stroke="#EF4444"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <circle cx="44" cy="35.8" r="2.2" fill="#FFFFFF" />
                <circle cx="46.2" cy="37.2" r="2.5" fill="#0F172A" />
              </g>
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
