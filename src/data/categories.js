export const CATEGORIES = {
  hoc: { label: "Học thuật và nghề nghiệp", dot: "var(--c-hoc)" },
  ky: { label: "Kỹ năng và rèn luyện", dot: "var(--c-ky)" },
  tn: { label: "Tình nguyện", dot: "var(--c-tn)" },
  nt: { label: "Nghệ thuật", dot: "var(--c-nt)" },
  tt: { label: "Thể thao", dot: "var(--c-tt)" },
};

export const FILTER_OPTIONS = [
  { key: "all", label: "Tất cả" },
  ...Object.entries(CATEGORIES).map(([key, meta]) => ({
    key,
    label: meta.label,
  })),
  { key: "saved", label: "Đã quan tâm" },
];
