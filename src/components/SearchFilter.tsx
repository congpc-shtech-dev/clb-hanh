"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ClubSummary } from "@/lib/clubs";
import { CATEGORY_LABELS, CATEGORY_LIST, type CategorySlug } from "@/lib/site";
import { fold } from "@/lib/text";
import { ClubRow } from "./ClubRow";
import { SearchSanta } from "./SearchSanta";

interface SearchFilterProps {
  clubs: ClubSummary[];
  pageSize?: number;
}

const VALID_CATEGORIES = new Set<string>(CATEGORY_LIST.map((item) => item.slug));
const PLACEHOLDER_TARGET = "Tìm kiếm câu lạc bộ bạn muốn";

type SearchIntroStage = "collapsed" | "expanding" | "typing" | "done";
type FilterIconKind = "all" | CategorySlug;

function FilterChipIcon({ kind }: { kind: FilterIconKind }) {
  const commonProps = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: `chip__icon chip__icon--${kind}`,
  };

  switch (kind) {
    case "all":
      return (
        <svg {...commonProps}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
        </svg>
      );
    case "hoc-thuat":
      return (
        <svg {...commonProps}>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5" />
          <path d="M22 10v6" />
        </svg>
      );
    case "nghe-thuat":
      return (
        <svg {...commonProps}>
          <path d="M9 18V6l11-2v12" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="17.5" cy="16" r="2.5" />
        </svg>
      );
    case "the-thao":
      return (
        <svg {...commonProps}>
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.7V18c0 .5-.4 1-.9 1.2L7 20" />
          <path d="M14 14.7V18c0 .5.4 1 .9 1.2L17 20" />
          <path d="M18 4H6v6a6 6 0 0 0 12 0V4Z" />
        </svg>
      );
    case "tinh-nguyen":
      return (
        <svg {...commonProps}>
          <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7 7-7Z" />
        </svg>
      );
    case "ky-nang":
      return (
        <svg {...commonProps}>
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6" />
          <path d="M10 22h4" />
        </svg>
      );
  }
}

function parseCategories(raw: string | null): CategorySlug[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter((item): item is CategorySlug => VALID_CATEGORIES.has(item));
}

function parsePage(raw: string | null): number {
  const num = Number(raw);
  return Number.isInteger(num) && num >= 1 ? num : 1;
}

export function SearchFilter({ clubs, pageSize }: SearchFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const listAnchorRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const comboboxRef = useRef<HTMLDivElement>(null);
  const introSkippedRef = useRef(false);

  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>(() =>
    parseCategories(searchParams.get("loai"))
  );
  const [page, setPage] = useState(() => parsePage(searchParams.get("trang")));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [introStage, setIntroStage] = useState<SearchIntroStage>(() =>
    searchParams.get("q") ? "done" : "collapsed"
  );
  const [typedCount, setTypedCount] = useState(() =>
    searchParams.get("q") ? PLACEHOLDER_TARGET.length : 0
  );
  const [dotCount, setDotCount] = useState(0);

  // Intro animation: magnifying orb -> symmetric two-sided expand -> typewriter placeholder
  useEffect(() => {
    if (introSkippedRef.current || query.length > 0) {
      setIntroStage("done");
      setTypedCount(PLACEHOLDER_TARGET.length);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setIntroStage("done");
      setTypedCount(PLACEHOLDER_TARGET.length);
      return;
    }

    let cancelled = false;
    let typeInterval: ReturnType<typeof setInterval> | undefined;

    const expandTimer = setTimeout(() => {
      if (cancelled || introSkippedRef.current) return;
      setIntroStage("expanding");
    }, 320);

    const typeStartTimer = setTimeout(() => {
      if (cancelled || introSkippedRef.current) return;
      setIntroStage("typing");
      let index = 0;
      typeInterval = setInterval(() => {
        if (cancelled || introSkippedRef.current) {
          if (typeInterval) clearInterval(typeInterval);
          return;
        }
        index += 1;
        setTypedCount(index);
        if (index >= PLACEHOLDER_TARGET.length) {
          if (typeInterval) clearInterval(typeInterval);
          setIntroStage("done");
        }
      }, 42);
    }, 1020);

    return () => {
      cancelled = true;
      clearTimeout(expandTimer);
      clearTimeout(typeStartTimer);
      if (typeInterval) clearInterval(typeInterval);
    };
  }, []);

  function skipIntro() {
    introSkippedRef.current = true;
    setIntroStage("done");
    setTypedCount(PLACEHOLDER_TARGET.length);
  }

  // Subtle blinking ellipsis dots at the end of the placeholder after typing finishes
  useEffect(() => {
    if (introStage !== "done" || query.length > 0) {
      setDotCount(0);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDotCount(3);
      return;
    }

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setDotCount((prev) => (prev + 1) % 4);
    }, 520);

    return () => window.clearInterval(timer);
  }, [introStage, query]);

  const indexedClubs = useMemo(
    () =>
      clubs.map((club) => ({
        club,
        searchBlob: fold(`${club.name} ${club.tagline} ${club.tags.join(" ")}`),
      })),
    [clubs]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<CategorySlug, number> = {
      "hoc-thuat": 0,
      "nghe-thuat": 0,
      "the-thao": 0,
      "tinh-nguyen": 0,
      "ky-nang": 0,
    };
    for (const club of clubs) {
      for (const cat of club.category) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, [clubs]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (comboboxRef.current && !comboboxRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const filteredClubs = useMemo(() => {
    const foldedQuery = fold(query);
    return indexedClubs
      .filter(({ club, searchBlob }) => {
        if (foldedQuery && !searchBlob.includes(foldedQuery)) {
          return false;
        }
        if (
          selectedCategories.length > 0 &&
          !club.category.some((cat) => selectedCategories.includes(cat))
        ) {
          return false;
        }
        return true;
      })
      .map((item) => item.club);
  }, [indexedClubs, query, selectedCategories]);

  const totalPages = pageSize ? Math.max(1, Math.ceil(filteredClubs.length / pageSize)) : 1;
  const safePage = Math.min(page, totalPages);

  const visibleClubs = useMemo(() => {
    if (!pageSize) return filteredClubs;
    const start = (safePage - 1) * pageSize;
    return filteredClubs.slice(start, start + pageSize);
  }, [filteredClubs, pageSize, safePage]);

  // Sync URL query string without scrolling
  useEffect(() => {
    const params = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    if (selectedCategories.length > 0) params.set("loai", selectedCategories.join(","));
    if (pageSize && safePage > 1) params.set("trang", String(safePage));

    const nextQs = params.toString();
    const currentQs = searchParams.toString();
    if (nextQs !== currentQs) {
      const target = nextQs ? `${pathname}?${nextQs}` : pathname;
      router.replace(target, { scroll: false });
    }
  }, [query, selectedCategories, pageSize, safePage, pathname, router, searchParams]);

  const hasActiveFilter = query.trim().length > 0 || selectedCategories.length > 0;

  function handleQueryChange(nextValue: string) {
    setQuery(nextValue);
    setPage(1);
  }

  function toggleCategory(slug: CategorySlug) {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
    setPage(1);
  }

  function selectAllCategories() {
    setSelectedCategories([]);
    setPage(1);
    setMobileMenuOpen(false);
  }

  function selectMobileCategory(slug: "all" | CategorySlug) {
    if (slug === "all") {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([slug]);
    }
    setPage(1);
    setMobileMenuOpen(false);
  }

  function clearFilters() {
    setQuery("");
    setSelectedCategories([]);
    setPage(1);
    setMobileMenuOpen(false);
  }

  function goToPage(nextPage: number) {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === safePage) return;
    setPage(clamped);
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    listAnchorRef.current?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }

  const rangeStart = filteredClubs.length === 0 ? 0 : (safePage - 1) * (pageSize ?? filteredClubs.length) + 1;
  const rangeEnd = Math.min(filteredClubs.length, safePage * (pageSize ?? filteredClubs.length));
  const isSearchExpanded = introStage !== "collapsed";
  const showRunningSanta = introStage === "typing" || introStage === "done";
  const animatedPlaceholder =
    introStage === "done"
      ? `${PLACEHOLDER_TARGET}${".".repeat(dotCount)}`
      : introStage === "typing"
        ? `${PLACEHOLDER_TARGET.slice(0, typedCount)}|`
        : "";

  function handleSearchBoxClick() {
    if (!isSearchExpanded) {
      skipIntro();
      inputRef.current?.focus();
    }
  }

  return (
    <div>
      <div className="search-stage">
        <div
          className={
            isSearchExpanded
              ? "search-box search-box--frost is-expanded"
              : "search-box search-box--frost is-collapsed"
          }
          onClick={handleSearchBoxClick}
        >
          {/* Running Santa with gift bag appears once search bar finishes expanding */}
          {showRunningSanta ? <SearchSanta /> : null}

          {/* Winter frosted ice rim & icicles overlay on the search bar */}
          <div className="search-frost" aria-hidden="true">
            <svg
              className="search-frost__icicles"
              viewBox="0 0 780 14"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 0H780V3.5C754 4 742 10 728 4.2C706 3 688 9.5 670 4C644 3.5 624 12 608 4.5C582 3 560 9.5 542 4C516 3.5 496 11.5 480 4.5C454 3 432 9 412 4C386 3.5 364 12.5 348 4.5C320 3 298 10 280 4C254 3.5 234 11 218 4.5C192 3 170 9.5 152 4C126 3.5 104 12 88 4.5C64 3 42 9.5 26 4C12 3.5 6 7 0 4V0Z"
                fill="currentColor"
              />
            </svg>
            <span className="search-frost__glint search-frost__glint--left" />
            <span className="search-frost__glint search-frost__glint--right" />
          </div>
          <span className="search-box__icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
          </span>
          <label htmlFor="club-search" className="sr-only">
            {PLACEHOLDER_TARGET}
          </label>
          <input
            ref={inputRef}
            id="club-search"
            type="search"
            className="search-box__input"
            placeholder={animatedPlaceholder}
            value={query}
            onFocus={skipIntro}
            onChange={(event) => {
              skipIntro();
              handleQueryChange(event.target.value);
            }}
            autoComplete="off"
          />
          {query && isSearchExpanded ? (
            <button
              type="button"
              className="search-box__clear"
              onClick={() => handleQueryChange("")}
              aria-label="Xóa từ khóa tìm kiếm"
            >
              ✕
            </button>
          ) : null}
        </div>
      </div>

      <div ref={listAnchorRef} className="filter-panel" aria-label="Bộ lọc câu lạc bộ">
        {/* Desktop symmetrical icon chips */}
        <div className="filter-panel__row" role="group" aria-label="Lọc theo lĩnh vực">
          <span className="sr-only">Lọc theo lĩnh vực:</span>
          <button
            type="button"
            className="chip"
            aria-pressed={selectedCategories.length === 0}
            onClick={selectAllCategories}
          >
            <FilterChipIcon kind="all" />
            <span>Tất cả</span>
            {selectedCategories.length === 0 ? (
              <span className="chip__check" aria-hidden="true">
                ✓
              </span>
            ) : null}
          </button>

          {CATEGORY_LIST.map((category) => {
            const active = selectedCategories.includes(category.slug);
            return (
              <button
                key={category.slug}
                type="button"
                className="chip"
                aria-pressed={active}
                onClick={() => toggleCategory(category.slug)}
              >
                <FilterChipIcon kind={category.slug} />
                <span>{category.label}</span>
                {active ? (
                  <span className="chip__check" aria-hidden="true">
                    ✓
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Mobile quick-select Liquid Glass combobox */}
        <div
          ref={comboboxRef}
          className={mobileMenuOpen ? "filter-combobox is-open" : "filter-combobox"}
        >
          <button
            type="button"
            role="combobox"
            aria-expanded={mobileMenuOpen}
            aria-haspopup="listbox"
            aria-controls="mobile-category-listbox"
            className="filter-combobox__trigger"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="filter-combobox__value">
              <FilterChipIcon
                kind={selectedCategories.length === 1 ? selectedCategories[0] : "all"}
              />
              <span className="filter-combobox__prefix">Thể loại:</span>
              <span className="filter-combobox__selected">
                {selectedCategories.length === 0
                  ? "Tất cả"
                  : selectedCategories.length === 1
                    ? CATEGORY_LABELS[selectedCategories[0]]
                    : `${selectedCategories.length} thể loại`}
              </span>
            </span>
            <svg
              className="filter-combobox__chevron"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {mobileMenuOpen ? (
            <ul
              id="mobile-category-listbox"
              role="listbox"
              aria-label="Chọn thể loại câu lạc bộ"
              className="filter-combobox__menu"
            >
              <li role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selectedCategories.length === 0}
                  className={
                    selectedCategories.length === 0
                      ? "filter-combobox__option is-active"
                      : "filter-combobox__option"
                  }
                  onClick={() => selectMobileCategory("all")}
                >
                  <span className="filter-combobox__opt-left">
                    <FilterChipIcon kind="all" />
                    <span>Tất cả</span>
                  </span>
                  <span className="filter-combobox__opt-right">
                    <span className="filter-combobox__count">{clubs.length}</span>
                    {selectedCategories.length === 0 ? (
                      <span className="filter-combobox__check" aria-hidden="true">
                        ✓
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>

              {CATEGORY_LIST.map((category) => {
                const active = selectedCategories.includes(category.slug);
                return (
                  <li key={category.slug} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={
                        active
                          ? "filter-combobox__option is-active"
                          : "filter-combobox__option"
                      }
                      onClick={() => selectMobileCategory(category.slug)}
                    >
                      <span className="filter-combobox__opt-left">
                        <FilterChipIcon kind={category.slug} />
                        <span>{category.label}</span>
                      </span>
                      <span className="filter-combobox__opt-right">
                        <span className="filter-combobox__count">
                          {categoryCounts[category.slug]}
                        </span>
                        {active ? (
                          <span className="filter-combobox__check" aria-hidden="true">
                            ✓
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="results-meta">
        <p className="results-meta__count" role="status" aria-live="polite">
          {filteredClubs.length === 0
            ? "Không có câu lạc bộ nào khớp với bộ lọc hiện tại"
            : pageSize && totalPages > 1
              ? `Hiển thị ${rangeStart}–${rangeEnd} trong ${filteredClubs.length} câu lạc bộ (trang ${safePage}/${totalPages})`
              : `Có ${filteredClubs.length} câu lạc bộ phù hợp`}
        </p>
        {hasActiveFilter && filteredClubs.length > 0 ? (
          <button type="button" className="btn btn--ghost" onClick={clearFilters}>
            Xoá bộ lọc
          </button>
        ) : null}
      </div>

      {visibleClubs.length > 0 ? (
        <>
          <ul className="club-list">
            {visibleClubs.map((club, index) => (
              <ClubRow key={club.slug} club={club} priority={index < 4} />
            ))}
          </ul>

          {pageSize && totalPages > 1 ? (
            <nav className="pagination" aria-label="Phân trang danh sách câu lạc bộ">
              <button
                type="button"
                className="btn btn--secondary pagination__btn"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage <= 1}
                aria-label="Trang trước"
              >
                ← Trước
              </button>

              <div className="pagination__pages" role="group" aria-label="Chọn số trang">
                {Array.from({ length: totalPages }, (_, index) => {
                  const pageNum = index + 1;
                  const isCurrent = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      className={
                        isCurrent
                          ? "btn btn--secondary pagination__num is-current"
                          : "btn btn--secondary pagination__num"
                      }
                      aria-current={isCurrent ? "page" : undefined}
                      aria-label={`Trang ${pageNum}`}
                      onClick={() => goToPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn btn--secondary pagination__btn"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage >= totalPages}
                aria-label="Trang sau"
              >
                Sau →
              </button>
            </nav>
          ) : null}
        </>
      ) : (
        <div className="empty-state">
          <p>Chưa có CLB khớp. Thử bỏ bớt bộ lọc hoặc làm bài gợi ý.</p>
          <div className="hero__actions" style={{ marginTop: 0 }}>
            <button type="button" className="btn btn--primary" onClick={clearFilters}>
              Xoá bộ lọc
            </button>
            <Link href="/goi-y" className="btn btn--secondary">
              Làm bài gợi ý 1 phút
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
