"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Club } from "@/lib/club-schema";
import { CATEGORY_LIST, type CategorySlug } from "@/lib/site";
import { fold } from "@/lib/text";
import { ClubRow } from "./ClubRow";

interface SearchFilterProps {
  clubs: Club[];
  showHeroActions?: boolean;
}

const VALID_CATEGORIES = new Set<string>(CATEGORY_LIST.map((item) => item.slug));

function parseCategories(raw: string | null): CategorySlug[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter((item): item is CategorySlug => VALID_CATEGORIES.has(item));
}

export function SearchFilter({ clubs, showHeroActions = false }: SearchFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>(() =>
    parseCategories(searchParams.get("loai"))
  );
  const [beginnerOnly, setBeginnerOnly] = useState(
    () => searchParams.get("moi") === "1"
  );

  // Sync URL query string without scrolling
  useEffect(() => {
    const params = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    if (selectedCategories.length > 0) params.set("loai", selectedCategories.join(","));
    if (beginnerOnly) params.set("moi", "1");

    const nextQs = params.toString();
    const currentQs = searchParams.toString();
    if (nextQs !== currentQs) {
      const target = nextQs ? `${pathname}?${nextQs}` : pathname;
      router.replace(target, { scroll: false });
    }
  }, [query, selectedCategories, beginnerOnly, pathname, router, searchParams]);

  const indexedClubs = useMemo(
    () =>
      clubs.map((club) => ({
        club,
        searchBlob: fold(`${club.name} ${club.tagline} ${club.tags.join(" ")}`),
      })),
    [clubs]
  );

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
        if (beginnerOnly && !club.beginnerFriendly) {
          return false;
        }
        return true;
      })
      .map((item) => item.club);
  }, [indexedClubs, query, selectedCategories, beginnerOnly]);

  const hasActiveFilter =
    query.trim().length > 0 || selectedCategories.length > 0 || beginnerOnly;

  function toggleCategory(slug: CategorySlug) {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }

  function clearFilters() {
    setQuery("");
    setSelectedCategories([]);
    setBeginnerOnly(false);
  }

  return (
    <div>
      <div className="search-box">
        <label htmlFor="club-search" className="sr-only">
          Tìm CLB theo tên hoặc sở thích
        </label>
        <input
          id="club-search"
          type="search"
          className="search-box__input"
          placeholder="Tìm theo tên hoặc sở thích (vd: tieng anh, guitar, bong chuyen)..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
        {query ? (
          <button
            type="button"
            className="search-box__clear"
            onClick={() => setQuery("")}
            aria-label="Xóa từ khóa tìm kiếm"
          >
            ✕
          </button>
        ) : null}
      </div>

      {showHeroActions ? (
        <div className="hero__actions">
          <Link href="/goi-y" className="btn btn--primary">
            Làm bài gợi ý 1 phút
          </Link>
          <Link href="/clb" className="btn btn--secondary">
            Xem tất cả CLB ({clubs.length})
          </Link>
        </div>
      ) : null}

      <div className="filter-panel" aria-label="Bộ lọc câu lạc bộ">
        <div className="filter-panel__row" role="group" aria-label="Lọc theo lĩnh vực">
          <span className="filter-panel__label">Lọc:</span>
          <button
            type="button"
            className="chip"
            aria-pressed={selectedCategories.length === 0}
            onClick={() => setSelectedCategories([])}
          >
            {selectedCategories.length === 0 ? (
              <span className="chip__check" aria-hidden="true">
                ✓
              </span>
            ) : null}
            <span>Tất cả</span>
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
                {active ? (
                  <span className="chip__check" aria-hidden="true">
                    ✓
                  </span>
                ) : null}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <label className="filter-toggle">
          <input
            type="checkbox"
            checked={beginnerOnly}
            onChange={(event) => setBeginnerOnly(event.target.checked)}
          />
          <span>Mới bắt đầu cũng được</span>
        </label>
      </div>

      <div className="results-meta">
        <p className="results-meta__count" role="status" aria-live="polite">
          {filteredClubs.length > 0
            ? `Có ${filteredClubs.length} câu lạc bộ phù hợp`
            : "Không có câu lạc bộ nào khớp với bộ lọc hiện tại"}
        </p>
        {hasActiveFilter ? (
          <button type="button" className="btn btn--ghost" onClick={clearFilters}>
            Xoá bộ lọc
          </button>
        ) : null}
      </div>

      {filteredClubs.length > 0 ? (
        <ul className="club-list">
          {filteredClubs.map((club) => (
            <ClubRow key={club.slug} club={club} />
          ))}
        </ul>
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
