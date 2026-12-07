import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClubBannerSlider } from "@/components/ClubBannerSlider";
import { ClubFacts } from "@/components/ClubFacts";
import { ClubLogo3D } from "@/components/ClubLogo3D";
import { ClubRow } from "@/components/ClubRow";
import { MotionStage } from "@/components/motion/MotionStage";
import { RegisterSteps } from "@/components/RegisterSteps";
import { getAllClubs, getClubBySlug, getRelatedClubs } from "@/lib/clubs";
import {
  CATEGORY_LABELS,
  REGISTER_CTA_LABELS,
  SITE,
  TIME_COMMITMENT_LABELS,
  buildReportMailto,
} from "@/lib/site";
import { formatDateVi } from "@/lib/text";

interface ClubPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllClubs().map((club) => ({ slug: club.slug }));
}

export async function generateMetadata({ params }: ClubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const club = getClubBySlug(slug);
  if (!club) {
    return { title: "Không tìm thấy CLB" };
  }

  const description = `${club.tagline} Lịch sinh hoạt: ${club.schedule}.`;
  const canonicalUrl = `${SITE.baseUrl}/clb/${club.slug}`;

  return {
    title: club.name,
    description,
    alternates: {
      canonical: `/clb/${club.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      title: club.name,
      description: club.tagline,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: club.name,
      description: club.tagline,
    },
  };
}

export default async function ClubDetailPage({ params }: ClubPageProps) {
  const { slug } = await params;
  const club = getClubBySlug(slug);
  if (!club) {
    notFound();
  }

  const relatedClubs = getRelatedClubs(club);
  const ctaLabel = club.register.ctaLabel || REGISTER_CTA_LABELS[club.register.type];
  const isMailto = club.register.url.startsWith("mailto:");
  const mainStyle = { "--club": club.color } as CSSProperties;

  return (
    <main id="main-content" style={mainStyle}>
      <div className="container">
        <div className="breadcrumb">
          <Link href="/clb" className="breadcrumb__link">
            <span aria-hidden="true">←</span>
            <span>Tất cả CLB</span>
          </Link>
        </div>

        <section className="club-hero" aria-labelledby="club-title">
          {club.image ? (
            <ClubLogo3D src={club.image} clubName={club.name} />
          ) : (
            <MotionStage slug={club.slug} clubName={club.name} />
          )}

          <div className="club-hero__info">
            <div className="club-hero__badges">
              {club.category.map((cat) => (
                <span key={cat} className="badge badge--club">
                  {CATEGORY_LABELS[cat]}
                </span>
              ))}
              {club.isNew ? <span className="badge badge--club">Mới thành lập</span> : null}
            </div>

            <h1 id="club-title" className="club-hero__title">
              {club.name}
            </h1>
            <p className="club-hero__tagline">{club.tagline}</p>

            <div className="club-hero__actions">
              <a
                href={club.register.url}
                className="btn btn--primary btn--register-cta"
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                aria-label={
                  isMailto
                    ? `${ctaLabel} cho ${club.name}`
                    : `${ctaLabel} cho ${club.name} (mở trong tab mới)`
                }
              >
                <span className="btn--register-cta__sheen" aria-hidden="true" />
                <span>{ctaLabel}</span>
                {isMailto ? null : (
                  <span className="btn--register-cta__arrow" aria-hidden="true">
                    →
                  </span>
                )}
                <span className="btn--register-cta__pointer" aria-hidden="true">
                  <span className="btn--register-cta__tap-dot" />
                  {/* Desktop: Mouse cursor clicking */}
                  <svg
                    className="btn--register-cta__icon btn--register-cta__icon--mouse"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5.5 3.5L18.5 11.2L12.6 12.8L15.4 18.8L12.8 20L10 14L6.2 17.6L5.5 3.5Z"
                      fill="#FFFFFF"
                      stroke="#14181F"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {/* Mobile: Pointing hand tapping */}
                  <svg
                    className="btn--register-cta__icon btn--register-cta__icon--hand"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M10.2 11.5V4.8C10.2 3.8 11 3 12 3C13 3 13.8 3.8 13.8 4.8V10.4M13.8 9.2C13.8 8.3 14.5 7.6 15.4 7.6C16.3 7.6 17 8.3 17 9.2V10.8M17 10.2C17 9.3 17.7 8.6 18.6 8.6C19.5 8.6 20.2 9.3 20.2 10.2V14.5C20.2 18.2 17.3 21 13.6 21H12.2C9.7 21 7.6 19.6 6.4 17.4L4.6 14C4.1 13.1 4.4 12 5.3 11.5C6.1 11 7.2 11.3 7.7 12.1L9.2 14.4V11.5"
                      fill="#FFFFFF"
                      stroke="#14181F"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>

              {club.register.note ? (
                <p className="club-hero__note">{club.register.note}</p>
              ) : null}
            </div>
          </div>
        </section>

        {club.banners && club.banners.length > 0 ? (
          <ClubBannerSlider banners={club.banners} clubName={club.name} />
        ) : null}

        <ClubFacts club={club} />

        <div className="detail-stack">
          <section className="detail-section glass-card" aria-labelledby="about-heading">
            <h2 id="about-heading">Về CLB</h2>
            <p>{club.about}</p>
            {club.motto || club.slogan ? (
              <div className="club-motto-box">
                {club.motto ? (
                  <p>
                    <strong>Tôn chỉ:</strong> “{club.motto}”
                  </p>
                ) : null}
                {club.slogan ? (
                  <p>
                    <strong>Slogan:</strong> “{club.slogan}”
                  </p>
                ) : null}
              </div>
            ) : null}
            <p style={{ color: "var(--ink-soft)" }}>
              Mức thời gian dự kiến: {TIME_COMMITMENT_LABELS[club.timeCommitment]}.
            </p>
          </section>

          {club.joinConditions && club.joinConditions.length > 0 ? (
            <section className="detail-section glass-card" aria-labelledby="conditions-heading">
              <h2 id="conditions-heading">Điều kiện tham gia</h2>
              <ul className="plain-list">
                {club.joinConditions.map((cond) => (
                  <li key={cond}>{cond}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="detail-section glass-card" aria-labelledby="activities-heading">
            <h2 id="activities-heading">Hoạt động tiêu biểu</h2>
            <ul className="activity-list">
              {club.activities.map((activity) => (
                <li key={activity.title} className="activity-list__item">
                  <span className="activity-list__title">{activity.title}</span>
                  {activity.note ? (
                    <span className="activity-list__note">{activity.note}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          <section className="two-col" aria-label="Điều kiện phù hợp và chuẩn bị">
            <div className="detail-section glass-card">
              <h2>Phù hợp với ai</h2>
              <ul className="plain-list">
                {club.suitableFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-section glass-card">
              <h2>Cần chuẩn bị gì</h2>
              <ul className="plain-list">
                {club.toPrepare.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="detail-section" aria-labelledby="steps-heading">
            <h2 id="steps-heading">Cách đăng ký</h2>
            <RegisterSteps club={club} />
          </section>

          <section className="detail-section glass-card" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Câu hỏi thường gặp</h2>
            <div className="faq-list">
              {club.faq.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <p className="faq-item__answer">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          {relatedClubs.length > 0 ? (
            <section className="detail-section" aria-labelledby="related-heading">
              <h2 id="related-heading">CLB gần giống thế này</h2>
              <ul className="club-list">
                {relatedClubs.map((related) => (
                  <ClubRow key={related.slug} club={related} />
                ))}
              </ul>
            </section>
          ) : null}

          <div className="meta-footer glass-card glass-card--compact">
            <div className="meta-footer__source">
              <div>Cập nhật lần cuối: {formatDateVi(club.updatedAt)}</div>
              {club.sourceNote ? <div>{club.sourceNote}</div> : null}
            </div>
            <a href={buildReportMailto(club.name, `/clb/${club.slug}`)}>
              Báo thông tin chưa đúng
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
