import type { Metadata } from "next";
import Link from "next/link";
import { RegisterSteps } from "@/components/RegisterSteps";
import { OFFICIAL_CONTACTS, SITE, buildReportMailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cách đăng ký tham gia CLB",
  description:
    "Quy trình 3 bước đăng ký tham gia CLB tại ĐH Sư phạm Đà Nẵng, các kênh liên hệ chính thức và lưu ý an toàn cho tân sinh viên.",
  alternates: {
    canonical: "/cach-dang-ky",
  },
  openGraph: {
    title: "Cách đăng ký tham gia CLB | UED",
    description:
      "Hướng dẫn 3 bước đăng ký CLB qua kênh chính thức và liên hệ Đoàn – Hội UED.",
    url: `${SITE.baseUrl}/cach-dang-ky`,
  },
};

export default function HowToRegisterPage() {
  return (
    <main id="main-content">
      <section className="hero hero--compact">
        <div className="container">
          <h1 className="hero__title">Cách đăng ký tham gia CLB.</h1>
          <p className="hero__lead">
            Mỗi câu lạc bộ tự tổ chức đợt tuyển thành viên và quản lý kênh đăng ký riêng.
            Trang này chỉ giúp bạn tìm đúng địa chỉ chính thức nhanh nhất.
          </p>

          <div className="notice">
            <p>
              <strong>Trang này không thu thập thông tin cá nhân của bạn.</strong> Bạn không
              cần tạo tài khoản, không cần điền họ tên hay mã số sinh viên tại đây. Mọi biểu
              mẫu đăng ký nằm trực tiếp trên kênh chính thức của từng CLB.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <h2 id="steps-title" className="section__title">
            Quy trình chung 3 bước
          </h2>
          <RegisterSteps />
        </div>
      </section>

      <section className="section" aria-labelledby="channels-title">
        <div className="container detail-section">
          <h2 id="channels-title">Các loại kênh đăng ký chính thức</h2>
          <ul className="plain-list">
            <li>
              <strong>Fanpage Facebook của CLB:</strong> Kênh phổ biến nhất. Hãy đọc bài ghim
              ở đầu trang để xem lịch tuyển thành viên, đường dẫn Google Form hoặc nhắn tin hỏi
              trực tiếp.
            </li>
            <li>
              <strong>Website Tuổi trẻ UED (tuoitredhsp.ued.udn.vn):</strong> Nơi đăng quyết
              định thành lập và thông báo chính thức đối với các CLB, đội mới thuộc Đoàn Thanh
              niên – Hội Sinh viên Trường.
            </li>
            <li>
              <strong>Văn phòng Đoàn Thanh niên – Hội Sinh viên:</strong> Nếu một CLB chưa
              công bố Fanpage hoặc nhắn tin vài ngày chưa thấy phản hồi, bạn có thể hỏi trực
              tiếp tại văn phòng để được kết nối đúng ban chủ nhiệm.
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="safety-title">
        <div className="container detail-section">
          <h2 id="safety-title">Lưu ý an toàn cho sinh viên mới</h2>
          <ul className="plain-list">
            <li>
              Kiểm tra đúng đường dẫn Fanpage từ danh sách CLB trên trang này hoặc từ cổng
              thông tin chính thức của trường trước khi điền biểu mẫu.
            </li>
            <li>
              Không chuyển khoản tiền quỹ, tiền áo hay phí tham gia cho tài khoản cá nhân lạ
              khi chưa xác nhận trực tiếp trong buổi gặp mặt hoặc qua thông báo chính thức của
              CLB và Đoàn – Hội.
            </li>
            <li>
              Bạn hoàn toàn có quyền hỏi trước về lịch sinh hoạt, mức đóng góp (nếu có) và thời
              gian cam kết trước khi quyết định tham gia.
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="contacts-title">
        <div className="container">
          <h2 id="contacts-title" className="section__title">
            Cần hỗ trợ thêm? Liên hệ Đoàn – Hội & Nhà trường
          </h2>
          <div className="contact-grid">
            {OFFICIAL_CONTACTS.map((contact) => (
              <div key={contact.title} className="contact-block">
                <h3>{contact.title}</h3>
                <dl className="contact-dl">
                  {contact.details.map((detail) => (
                    <div key={detail.label} className="contact-dl__row">
                      <dt>{detail.label}</dt>
                      <dd>
                        {"href" in detail && detail.href ? (
                          <a href={detail.href}>{detail.value}</a>
                        ) : (
                          detail.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="contact-links">
                  {contact.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} (mở trong tab mới)`}
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="hero__actions" style={{ marginTop: "var(--s-8)" }}>
            <Link href="/clb" className="btn btn--primary">
              Xem tất cả CLB
            </Link>
            <Link href="/goi-y" className="btn btn--secondary">
              Làm bài gợi ý 1 phút
            </Link>
            <a href={buildReportMailto()} className="btn btn--secondary">
              Báo thông tin chưa đúng
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
