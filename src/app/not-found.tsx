import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main id="main-content">
      <section className="hero">
        <div className="container">
          <h1 className="hero__title">Không tìm thấy trang này.</h1>
          <p className="hero__lead">
            Đường dẫn có thể đã đổi hoặc tên câu lạc bộ chưa đúng. Bạn có thể quay về danh sách
            CLB để tìm lại.
          </p>
          <div className="hero__actions">
            <Link href="/clb" className="btn btn--primary">
              Xem tất cả CLB
            </Link>
            <Link href="/" className="btn btn--secondary">
              Về trang chủ
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
