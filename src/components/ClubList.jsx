import { ClubRow } from "./ClubRow";

export function ClubList({ clubs, savedMap, onToggleSaved, activeCategory, hasQuery }) {
  if (clubs.length === 0) {
    const emptyMessage =
      activeCategory === "saved" && !hasQuery
        ? "Bạn chưa đánh dấu CLB nào. Bấm “Quan tâm” ở bất kỳ CLB nào để lưu lại đây."
        : "Không có CLB nào khớp. Thử bỏ bớt từ khóa hoặc chọn “Tất cả”.";

    return (
      <ul className="list">
        <li className="empty">{emptyMessage}</li>
      </ul>
    );
  }

  return (
    <ul className="list">
      {clubs.map((club) => (
        <ClubRow
          key={club.id}
          club={club}
          isSaved={Boolean(savedMap[club.id])}
          onToggleSaved={onToggleSaved}
        />
      ))}
    </ul>
  );
}
