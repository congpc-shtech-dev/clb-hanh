import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";
import { getClubQuizItems } from "@/lib/clubs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gợi ý CLB trong 1 phút",
  description:
    "Trả lời 6 câu hỏi ngắn để xem nhóm lĩnh vực phù hợp và top 3 CLB tại ĐH Sư phạm Đà Nẵng gần với sở thích, kỹ năng và thời gian của bạn nhất.",
  alternates: {
    canonical: "/goi-y",
  },
  openGraph: {
    title: "Làm bài gợi ý CLB 1 phút | UED",
    description:
      "6 câu hỏi nhanh giúp tân sinh viên UED chọn ra nhóm lĩnh vực và top 3 CLB phù hợp nhất.",
    url: `${SITE.baseUrl}/goi-y`,
  },
};

export default function QuizPage() {
  const clubs = getClubQuizItems();

  return (
    <main id="main-content">
      <section className="hero hero--compact">
        <div className="container">
          <div className="page-split page-split--quiz">
            <div className="page-split__intro">
              <h1 className="hero__title hero__title--upper">
                <span className="hero-phrase">GỢI Ý CLB</span>{" "}
                <span className="hero-phrase">TRONG 1 PHÚT</span>
              </h1>
              <p className="hero__lead">
                Trả lời 6 câu hỏi nhanh về lĩnh vực, kỹ năng và lịch học để xem nhóm lĩnh vực phù
                hợp cùng top 3 CLB dành cho bạn.
              </p>

              <dl className="aside-facts glass-card glass-card--compact" aria-label="Tóm tắt bài gợi ý">
                <div className="aside-facts__row">
                  <dt>Phạm vi đối chiếu</dt>
                  <dd>{clubs.length} CLB, đội, nhóm UED</dd>
                </div>
                <div className="aside-facts__row">
                  <dt>Thời lượng</dt>
                  <dd>6 câu hỏi ngắn (~1 phút)</dd>
                </div>
              </dl>
            </div>

            <div className="page-split__main">
              <Quiz clubs={clubs} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
