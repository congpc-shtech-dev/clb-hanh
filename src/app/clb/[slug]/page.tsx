import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClubFacts } from "@/components/ClubFacts";
import { ClubRow } from "@/components/ClubRow";
import { MotionStage } from "@/components/motion/MotionStage";
import { RegisterSteps } from "@/components/RegisterSteps";
import { ShareBar } from "@/components/ShareBar";
import { getAllClubs, getClubBySlug, getRelatedClubs } from "@/lib/clubs";
import { generateQrSvg } from "@/lib/qr";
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
  const clubUrl = `${SITE.baseUrl}/clb/${club.slug}`;
  const qrSvg = await generateQrSvg(clubUrl, club.color);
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
          <MotionStage slug={club.slug} clubName={club.name} />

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
                className="btn btn--primary"
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                aria-label={
                  isMailto
                    ? `${ctaLabel} cho ${club.name}`
                    : `${ctaLabel} cho ${club.name} (mở trong tab mới)`
                }
              >
                <span>{ctaLabel}</span>
                {isMailto ? null : <span aria-hidden="true">→</span>}
              </a>

              {club.register.note ? (
                <p className="club-hero__note">{club.register.note}</p>
              ) : null}

              <ShareBar
                title={club.name}
                tagline={club.tagline}
                url={clubUrl}
                qrSvg={qrSvg}
              />
            </div>
          </div>
        </section>

        <ClubFacts club={club} />

        <div className="detail-stack">
          <section className="detail-section" aria-labelledby="about-heading">
            <h2 id="about-heading">Về CLB</h2>
            <p>{club.about}</p>
            <p style={{ color: "var(--ink-soft)" }}>
              Mức thời gian dự kiến: {TIME_COMMITMENT_LABELS[club.timeCommitment]}.
            </p>
          </section>

          <section className="detail-section" aria-labelledby="activities-heading">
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
            <div className="detail-section">
              <h2>Phù hợp với ai</h2>
              <ul className="plain-list">
                {club.suitableFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-section">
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

          <section className="detail-section" aria-labelledby="faq-heading">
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

          <div className="meta-footer">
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
