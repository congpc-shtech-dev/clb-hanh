# Bộ Prompt Tái Tạo Website CLB & Đội Nhóm UED

Thư mục này tập hợp **toàn bộ hệ thống prompt theo đúng thứ tự triển khai** để xây dựng hoàn chỉnh website **CLB & Đội nhóm Trường Đại học Sư phạm – Đại học Đà Nẵng (UED)** từ con số 0 đến bản triển khai Production trên Vercel.

## Danh sách Prompt theo lộ trình

1. **[00-master-prompt.md](./00-master-prompt.md)** — *Prompt tổng thể (Master Prompt)*: Định nghĩa toàn bộ mục tiêu sản phẩm, công nghệ, cấu trúc thư mục và tiêu chuẩn chất lượng.
2. **[01-architecture-and-design-system.md](./01-architecture-and-design-system.md)** — *Kiến trúc Next.js 15, Design Tokens, Nền vở ô ly & Apple Liquid Glass*: Cấu hình dự án, Dark Mode mặc định, nền lưới vở ô ly 2 tầng và hệ khung kính mờ.
3. **[02-clubs-data-schema-and-assets.md](./02-clubs-data-schema-and-assets.md)** — *Dữ liệu 30 CLB UED, Zod Schema & Tối ưu WebP/OG*: Định dạng JSON 30 CLB, đồng bộ dữ liệu từ Google Drive, tách nền logo sang WebP, tạo ảnh OG PNG và script kiểm định tự động.
4. **[03-header-navigation-audio-and-footer.md](./03-header-navigation-audio-and-footer.md)** — *Header Giáng sinh, Nhạc nền 30%, Dock Mobile/iPad & Footer*: Header kính mờ có nhũ băng + tuyết + ông già Noel tuần lộc, trình phát nhạc `jinglebell.mp3`, thanh Dock dưới cho Mobile/iPad và Footer kèm bản đồ + nút góp ý.
5. **[04-homepage-search-filters-and-club-cards.md](./04-homepage-search-filters-and-club-cards.md)** — *Trang chủ, Tiêu đề đánh chữ, Ô Search băng giá + Ông già Noel Mario & Danh sách CLB*: Hiệu ứng mở rộng ô tìm kiếm từ kính lúp, placeholder đánh chữ + dấu chấm nháy, ông già Noel vác túi quà nhảy Mario, 6 nút lọc icon / Combobox mobile, phân trang 10 CLB và thẻ CLB khung kính.
6. **[05-club-detail-prism-banner-and-cta.md](./05-club-detail-prism-banner-and-cta.md)** — *Trang chi tiết CLB, Banner lăng kính + Lightbox & Logo 3D*: Logo 3D xoay theo chuột kèm vòng LED Dark Mode, nút đăng ký Click-Click (chuột PC / bàn tay Mobile), banner quảng cáo lăng kính không cắt ảnh + xem full màn hình và toàn bộ khối thông tin đóng khung kính.
7. **[06-quiz-6-questions-and-how-to-register.md](./06-quiz-6-questions-and-how-to-register.md)** — *Trang Gợi ý CLB 6 câu hỏi & Trang Cách đăng ký*: Bộ 6 câu hỏi trắc nghiệm đa/đơn lựa chọn trả về kết quả 5 phần bọc khung kính và trang hướng dẫn 3 bước đăng ký + thông tin Đoàn – Hội.
8. **[07-responsive-performance-and-deploy.md](./07-responsive-performance-and-deploy.md)** — *Responsive PC/iPad/Mobile, Tối ưu tốc độ tải & Deploy Vercel*: Chuẩn hóa hiển thị mọi thiết bị, tối ưu Core Web Vitals (RSC projection, WebP, CDN Cache-Control, `rAF`, `content-visibility`) và kiểm định trước khi triển khai.

## Cách sử dụng
- **Chạy từng bước (khuyên dùng)**: Gửi lần lượt từ `01` đến `07` cho AI Agent để đảm bảo từng phần được xây dựng kỹ và kiểm tra trực quan sạch sẽ.
- **Chạy nhanh tổng quan**: Bắt đầu bằng `00-master-prompt.md` rồi bổ sung các file chi tiết tương ứng với tính năng bạn muốn tùy biến.
