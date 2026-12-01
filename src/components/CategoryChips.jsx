import { FILTER_OPTIONS } from "../data/categories";

export function CategoryChips({ activeCategory, onSelectCategory, counts }) {
  return (
    <div className="chips" role="group" aria-label="Lọc theo lĩnh vực">
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeCategory === option.key;
        const count = counts[option.key] ?? 0;

        return (
          <button
            key={option.key}
            type="button"
            className="chip"
            aria-pressed={isActive}
            onClick={() => onSelectCategory(option.key)}
          >
            <span>{option.label}</span>
            <span className="n">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
