import Link from "next/link";
import { SITE, buildReportMailto } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__meta">
            <strong style={{ color: "var(--ink)" }}>{SITE.fullName}</strong>
            <p>
              Thông tin CLB được tổng hợp từ trang{" "}
              <a
                href="https://ued.udn.vn/nguoi-hoc-new/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Trang Người học ĐH Sư phạm Đà Nẵng (mở trong tab mới)"
              >
                Người học UED →
              </a>{" "}
              và cổng{" "}
              <a
                href="https://tuoitredhsp.ued.udn.vn/category/doan-thanh-nien/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website Tuổi trẻ UED (mở trong tab mới)"
              >
                Tuổi trẻ UED →
              </a>{" "}
              (đối chiếu gần nhất {SITE.lastSyncedLabel}).
            </p>
          </div>

          <div className="site-footer__links">
            <strong style={{ color: "var(--ink)" }}>Liên kết nhanh</strong>
            <Link href="/clb">Tất cả CLB & đội nhóm</Link>
            <Link href="/goi-y">Làm bài gợi ý 1 phút</Link>
            <Link href="/cach-dang-ky">Cách đăng ký & liên hệ Đoàn – Hội</Link>
            <a href={buildReportMailto()}>Báo thông tin chưa đúng</a>
          </div>
        </div>

        <div className="site-footer__location">
          <div className="site-footer__address">
            <strong style={{ color: "var(--ink)" }}>Địa chỉ Văn phòng Đoàn – Hội UED</strong>
            <p>
              Tầng 1, Tòa nhà Đoàn Kết, 459 Tôn Đức Thắng, Hòa Khánh Nam, Liên Chiểu, Đà Nẵng
            </p>
            <p className="site-footer__contact-line">
              Điện thoại: <a href="tel:02363841323">0236 3841323</a> · Email:{" "}
              <a href="mailto:vpdtndhsp@gmail.com">vpdtndhsp@gmail.com</a>
            </p>
          </div>

          <div className="site-footer__map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.067478813453!2d108.15658822482536!3d16.061987784616413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31421924682e8689%3A0x48eb0bdbeec05215!2zVHLGsOG7nW5nIMSQ4bqhaSBI4buNYyBTxrAgUGjhuqFtIC0gxJDhuqFpIGjhu41jIMSQw6AgTuG6tW5n!5e0!3m2!1svi!2s!4v1796144311911!5m2!1svi!2s"
              title="Bản đồ Trường Đại học Sư phạm – Đại học Đà Nẵng, 459 Tôn Đức Thắng, Hòa Khánh Nam, Liên Chiểu, Đà Nẵng"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__bottom-info">
            <span>{SITE.school}</span>
            <span>Văn phòng Đoàn – Hội: Tầng 1, Tòa nhà Đoàn Kết · 0236 3841323</span>
          </div>

          <a
            href={SITE.feedbackFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--feedback"
            aria-label="Góp ý về trang web qua Google Form (mở trong tab mới)"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
            <span>Góp ý về trang web</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
