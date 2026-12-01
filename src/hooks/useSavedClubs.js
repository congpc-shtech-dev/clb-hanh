import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "clb-ued-saved";

function readSavedFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Quản lý trạng thái các CLB đã đánh dấu "Quan tâm" và đồng bộ với localStorage.
 */
export function useSavedClubs() {
  const [savedMap, setSavedMap] = useState(readSavedFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedMap));
    } catch {
      // Bỏ qua lỗi quota hoặc chế độ duyệt web ẩn danh chặn storage.
    }
  }, [savedMap]);

  const toggleSaved = useCallback((id) => {
    setSavedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  const savedCount = Object.values(savedMap).filter(Boolean).length;

  return { savedMap, savedCount, toggleSaved };
}
