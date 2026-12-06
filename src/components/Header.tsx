"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { AudioToggle } from "./AudioToggle";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/clb", label: "CLB" },
  { href: "/goi-y", label: "Gợi ý" },
  { href: "/cach-dang-ky", label: "Cách đăng ký" },
] as const;

const SNOWFLAKES = [
  { left: "6%", size: 5, delay: "0s", dur: "7.5s" },
  { left: "16%", size: 4, delay: "-2.1s", dur: "9.2s" },
  { left: "27%", size: 6, delay: "-4.4s", dur: "8.4s" },
  { left: "39%", size: 4, delay: "-1.3s", dur: "10.1s" },
  { left: "51%", size: 5, delay: "-5.7s", dur: "8.0s" },
  { left: "63%", size: 4, delay: "-3.0s", dur: "9.6s" },
  { left: "74%", size: 6, delay: "-6.2s", dur: "7.8s" },
  { left: "85%", size: 4, delay: "-0.8s", dur: "10.4s" },
  { left: "93%", size: 5, delay: "-3.9s", dur: "8.7s" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <div className="glass glass-refract site-header__bar site-header__bar--frost">
          {/* Christmas frosted ice rim & gentle drifting snowfall inside header glass */}
          <div className="header-frost" aria-hidden="true">
            <svg
              className="header-frost__icicles"
              viewBox="0 0 1120 20"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 0H1120V4.5C1082 5 1068 12 1052 5.5C1028 4 1004 11 986 5C954 4.5 928 15 914 5.5C882 4 854 11 836 5C804 4.5 782 14 766 5.5C734 4 708 10 688 5C656 4.5 630 16 614 5.5C580 4 552 12 534 5C502 4.5 478 14 462 5.5C428 4 400 11 382 5C348 4.5 322 15 306 5.5C272 4 244 12 224 5C192 4.5 166 14 150 5.5C118 4 92 11 72 5C44 4.5 22 12 0 5.5V0Z"
                fill="currentColor"
              />
            </svg>

            <svg
              className="header-frost__crystal header-frost__crystal--left"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
              <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
            </svg>

            <svg
              className="header-frost__crystal header-frost__crystal--right"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>

            {SNOWFLAKES.map((flake, idx) => (
              <span
                key={idx}
                className="header-frost__flake"
                style={{
                  left: flake.left,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  animationDelay: flake.delay,
                  animationDuration: flake.dur,
                }}
              />
            ))}

            {/* Playful Santa & Rudolph sleigh galloping back and forth */}
            <div className="header-frost__santa-track">
              <div className="header-frost__santa-hop">
                <span className="header-frost__spark header-frost__spark--1" />
                <span className="header-frost__spark header-frost__spark--2" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/santa-sleigh.webp"
                  alt=""
                  width={259}
                  height={128}
                  className="header-frost__santa-img"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <Link href="/" className="site-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-ued.webp"
              alt="Logo Trường Đại học Sư phạm – Đại học Đà Nẵng"
              width={36}
              height={36}
              className="site-brand__mark"
              decoding="async"
              fetchPriority="high"
            />
            <span>{SITE.name}</span>
          </Link>

          <nav className="site-nav" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                pathname === item.href ||
                (item.href === "/clb" && pathname.startsWith("/clb/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="site-nav__link"
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <AudioToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
