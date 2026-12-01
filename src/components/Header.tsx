"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

const NAV_ITEMS = [
  { href: "/clb", label: "CLB" },
  { href: "/goi-y", label: "Gợi ý" },
  { href: "/cach-dang-ky", label: "Cách đăng ký" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-ued.png"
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
      </div>
    </header>
  );
}
