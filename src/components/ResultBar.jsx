export function ResultBar({ visibleCount, totalCount }) {
  return (
    <div className="bar">
      <p aria-live="polite">
        Hiển thị <strong>{visibleCount}</strong> trên {totalCount} CLB, đội, nhóm
      </p>
      <p>Mỗi CLB tự đăng thông tin tuyển thành viên trên fanpage của mình.</p>
    </div>
  );
}
