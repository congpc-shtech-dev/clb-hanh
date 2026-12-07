import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SearchFilter } from "@/components/SearchFilter";
import { getClubSummaries } from "@/lib/clubs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tất cả CLB & đội nhóm",
  description:
    "Danh sách đầy đủ các câu lạc bộ, đội, nhóm sinh viên ĐH Sư phạm Đà Nẵng. Lọc theo lĩnh vực, tìm không dấu và mở đúng kênh chính thức.",
  alternates: {
    canonical: "/clb",
  },
  openGraph: {
    title: "Tất cả CLB & đội nhóm UED",
    description:
      "Danh sách đầy đủ các câu lạc bộ, đội, nhóm sinh viên Trường ĐH Sư phạm – ĐH Đà Nẵng.",
    url: `${SITE.baseUrl}/clb`,
  },
};

export default function ClubsDirectoryPage() {
  const clubs = getClubSummaries();

  return (
    <main id="main-content">
      <section className="hero hero--compact">
        <div className="container">
          <h1 className="hero__title hero__title--upper">
            <span className="hero-phrase">TẤT CẢ CÂU LẠC BỘ</span>{" "}
            <span className="hero-phrase">&amp; ĐỘI NHÓM</span>
          </h1>
          <p className="hero__lead">
            Hiện có {clubs.length} CLB, đội, nhóm đang được tổng hợp từ nguồn chính thức của
            trường. Chưa biết bắt đầu từ đâu?{" "}
            <Link href="/goi-y">Làm bài gợi ý 1 phút</Link>.
          </p>

          <Suspense fallback={<p>Đang tải danh sách câu lạc bộ...</p>}>
            <SearchFilter clubs={clubs} pageSize={10} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
