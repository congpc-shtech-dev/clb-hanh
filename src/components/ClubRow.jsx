import { CATEGORIES } from "../data/categories";

export function ClubRow({ club, isSaved, onToggleSaved }) {
  const category = CATEGORIES[club.category];

  return (
    <li className="row">
      <div className="name">
        <h3>{club.name}</h3>
        <span className="tag" style={{ "--dot": category.dot }}>
          <i aria-hidden="true" />
          {category.label}
        </span>
        {club.isNew && <span className="new">Mới thành lập</span>}
      </div>

      {club.note && <p className="note">{club.note}</p>}

      <div className="acts">
        {club.link ? (
          <a
            className="btn"
            href={club.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {(club.linkText || "Mở fanpage") + " ↗"}
          </a>
        ) : (
          <span className="nolink">
            Chưa có đường dẫn trong danh sách của trường. Hỏi Đoàn – Hội.
          </span>
        )}

        <button
          type="button"
          className="btn save"
          aria-pressed={isSaved}
          onClick={() => onToggleSaved(club.id)}
        >
          {isSaved ? "Đã quan tâm" : "Quan tâm"}
        </button>
      </div>
    </li>
  );
}
