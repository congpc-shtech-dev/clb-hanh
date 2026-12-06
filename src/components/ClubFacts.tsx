import type { Club } from "@/lib/club-schema";

interface ClubFactsProps {
  club: Club;
}

export function ClubFacts({ club }: ClubFactsProps) {
  const items = [
    { label: "Lịch sinh hoạt", value: club.schedule },
    { label: "Chi phí", value: club.fee },
    { label: "Điều kiện", value: club.requirements },
    { label: "Địa điểm", value: club.location },
  ];

  return (
    <section aria-label="Thông tin nhanh của CLB" className="facts-bar glass-card glass-card--facts">
      {items.map((item) => (
        <div key={item.label} className="facts-bar__cell">
          <span className="facts-bar__label">{item.label}</span>
          <span className="facts-bar__value">{item.value}</span>
        </div>
      ))}
    </section>
  );
}
