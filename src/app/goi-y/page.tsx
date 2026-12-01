import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";
import { getAllClubs } from "@/lib/clubs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gợi ý CLB trong 1 phút",
  description:
    "Trả lời 4 câu hỏi ngắn để xem tối đa 3 CLB tại ĐH Sư phạm Đà Nẵng gần với sở thích và thời gian của bạn nhất. Không lưu dữ liệu cá nhân.",
  alternates: {
    canonical: "/goi-y",
  },
  openGraph: {
    title: "Làm bài gợi ý CLB 1 phút | UED",
    description:
      "4 câu hỏi nhanh giúp tân sinh viên UED chọn ra 3 CLB phù hợp để tìm hiểu trước.",
    url: `${SITE.baseUrl}/goi-y`,
  },
};

export default function QuizPage() {
  const clubs = getAllClubs();

  return (
    <main id="main-content">
      <section className="hero hero--compact">
        <div className="container">
          <h1 className="hero__title">Gợi ý CLB trong 1 phút.</h1>
          <p className="hero__lead">
            Trả lời 4 câu hỏi nhanh để lọc ra tối đa 3 CLB gần với gu của bạn. Mọi tính toán
            chạy ngay trên trình duyệt, không lưu lại đáp án.
          </p>
          <Quiz clubs={clubs} />
        </div>
      </section>
    </main>
  );
}
