import { SearchBar } from "./SearchBar";
import { CategoryChips } from "./CategoryChips";

export function Header({ query, onQueryChange, activeCategory, onSelectCategory, counts }) {
  return (
    <header className="top">
      <p className="eyebrow">Trường Đại học Sư phạm – Đại học Đà Nẵng</p>
      <h1>CLB và đội nhóm sinh viên</h1>
      <p className="lead">
        Danh sách câu lạc bộ, đội, nhóm đang có tại trường, kèm đường dẫn đến fanpage để bạn nhắn hỏi lịch
        sinh hoạt, điều kiện và cách đăng ký. Chọn lĩnh vực, đánh dấu những nơi bạn quan tâm rồi liên hệ từng nơi.
      </p>
      <div className="tools">
        <SearchBar value={query} onChange={onQueryChange} />
        <CategoryChips
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
          counts={counts}
        />
      </div>
    </header>
  );
}
