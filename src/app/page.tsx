import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HeroTypedTitle } from "@/components/HeroTypedTitle";
import { RegisterSteps } from "@/components/RegisterSteps";
import { SearchFilter } from "@/components/SearchFilter";
import { getClubSummaries } from "@/lib/clubs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: `${SITE.baseUrl}/`,
  },
};

export default function HomePage() {
  const clubs = getClubSummaries();

  return (
    <main id="main-content">
      <section className="hero">
        <div className="container">
          <HeroTypedTitle text={"TÌM CÂU\u00A0LẠC\u00A0BỘ, ĐỘI\u00A0NHÓM\nPHÙ HỢP VỚI BẠN"} />
          <p className="hero__lead">
            Xem thông tin, điều kiện và kênh đăng ký chính thức của {clubs.length} CLB, đội,
            nhóm tại Trường Đại học Sư phạm – Đại học Đà Nẵng ở một nơi.
          </p>

          <Suspense fallback={<p>Đang tải danh sách câu lạc bộ...</p>}>
            <SearchFilter clubs={clubs} pageSize={10} />
          </Suspense>
        </div>
      </section>

      <section className="section" aria-labelledby="register-heading">
        <div className="container">
          <div className="section__header">
            <h2 id="register-heading">Đăng ký tham gia</h2>
            <Link href="/cach-dang-ky">Xem hướng dẫn chi tiết và lưu ý an toàn</Link>
          </div>
          <RegisterSteps />
        </div>
      </section>
    </main>
  );
}
