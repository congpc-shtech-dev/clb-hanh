"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MOBILE_TABS = [
  {
    href: "/",
    label: "Trang chủ",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
  },
  {
    href: "/clb",
    label: "CLB",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="13" width="7" height="7" rx="1.5" />
        <rect x="14" y="13" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    href: "/goi-y",
    label: "Gợi ý",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
      </svg>
    ),
  },
  {
    href: "/cach-dang-ky",
    label: "Đăng ký",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
] as const;

export function MobileTabBar() {
  const pathname = usePathname();
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    function handleScroll() {
      const currentY = window.scrollY;
      if (currentY > lastY + 6 && currentY > 96) {
        setMinimized(true);
      } else if (currentY < lastY - 6 || currentY <= 40) {
        setMinimized(false);
      }
      lastY = currentY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="glass glass--pill mobile-tabbar"
      data-min={minimized ? "true" : undefined}
      aria-label="Điều hướng nhanh trên điện thoại"
    >
      {MOBILE_TABS.map((tab) => {
        const isCurrent =
          tab.href === "/"
            ? pathname === "/"
            : pathname === tab.href ||
              (tab.href === "/clb" && pathname.startsWith("/clb/"));
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="mobile-tabbar__link"
            aria-current={isCurrent ? "page" : undefined}
            aria-label={tab.label}
          >
            {tab.icon}
            <span className="mobile-tabbar__label">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
