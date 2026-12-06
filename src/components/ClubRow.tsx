import type { CSSProperties } from "react";
import Link from "next/link";
import type { Club } from "@/lib/club-schema";
import { CATEGORY_LABELS } from "@/lib/site";
import { renderClubMotion } from "./motion";

interface ClubRowProps {
  club: Club;
  matchReason?: string;
  priority?: boolean;
}

export function ClubRow({ club, matchReason, priority = false }: ClubRowProps) {
  const rowStyle = { "--club": club.color } as CSSProperties;
  const primaryCategories = club.category.map((cat) => CATEGORY_LABELS[cat]).join(" · ");

  return (
    <li className="club-list__item" style={rowStyle}>
      <Link href={`/clb/${club.slug}`} className="club-row">
        <div
          className={club.image ? "motion-thumb motion-thumb--photo" : "motion-thumb"}
          aria-hidden="true"
        >
          {club.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={club.image}
              alt=""
              width={72}
              height={72}
              className="club-thumb-img"
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              decoding="async"
            />
          ) : (
            renderClubMotion(club.slug, {
              className: "motion is-static",
              decorative: true,
            })
          )}
        </div>

        <div className="club-row__body">
          <div className="club-row__heading">
            <span className="club-row__name">{club.name}</span>
            {club.isNew ? <span className="badge badge--club">Mới thành lập</span> : null}
          </div>
          <p className="club-row__tagline">{club.tagline}</p>
          {matchReason ? <p className="quiz-result-reason">{matchReason}</p> : null}
        </div>

        <div className="club-row__meta">
          <span>{primaryCategories}</span>
          <span className="club-row__cta">Xem chi tiết</span>
        </div>
      </Link>
    </li>
  );
}
