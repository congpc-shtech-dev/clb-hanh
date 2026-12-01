export function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <input
        id="q"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Tìm theo tên, ví dụ: guitar, tình nguyện, bóng"
        aria-label="Tìm CLB"
        autoComplete="off"
      />
    </div>
  );
}
