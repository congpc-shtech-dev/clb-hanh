import type { Club } from "@/lib/club-schema";

interface ClubFactsProps {
  club: Club;
}

export function ClubFacts({ club }: ClubFactsProps) {
  const items = [
    ...(club.foundedDate ? [{ label: "Ngày thành lập", value: club.foundedDate }] : []),
    ...(club.leader ? [{ label: "Trưởng CLB hiện tại", value: club.leader }] : []),
    { label: "Lịch sinh hoạt", value: club.schedule },
    { label: "Địa điểm", value: club.location },
    { label: "Chi phí", value: club.fee },
    { label: "Điều kiện", value: club.requirements },
  ];

  return (
    <section
      aria-label="Thông tin nhanh của CLB"
      className={
        items.length > 4
          ? "facts-bar facts-bar--rich glass-card glass-card--facts"
          : "facts-bar glass-card glass-card--facts"
      }
    >
      {items.map((item) => (
        <div key={item.label} className="facts-bar__cell">
          <span className="facts-bar__label">{item.label}</span>
          <span className="facts-bar__value">{item.value}</span>
        </div>
      ))}
    </section>
  );
}
