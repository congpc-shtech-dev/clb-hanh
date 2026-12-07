# 00 — Master Prompt: Website CLB & Đội Nhóm ĐH Sư Phạm Đà Nẵng (UED)

```text
Hãy thiết kế và xây dựng hoàn chỉnh website giới thiệu các Câu lạc bộ, Đội, Nhóm sinh viên Trường Đại học Sư phạm – Đại học Đà Nẵng (UED) theo tiêu chuẩn Production trên Vercel.

## 1. Mục tiêu sản phẩm
- Giúp tân sinh viên và sinh viên UED tra cứu tập trung 30 CLB, đội, nhóm chính thức của trường mà không cần đăng nhập hay thu thập dữ liệu cá nhân.
- Hỗ trợ tìm kiếm không dấu, lọc theo lĩnh vực, làm bài trắc nghiệm gợi ý 6 câu hỏi (~1 phút), xem chi tiết CLB kèm ảnh hoạt động thực tế và mở thẳng tới kênh đăng ký chính thức (Fanpage / Zalo / Google Form / Tuổi trẻ UED).

## 2. Công nghệ bắt buộc
- Framework: Next.js 15 (App Router) + React 19 + TypeScript strict.
- Styling: Tailwind CSS v4 (chỉ import `tailwindcss/theme.css` và `tailwindcss/utilities.css` để không làm vỡ hệ spacing tùy biến) kết hợp hệ Design Tokens CSS thuần + Liquid Glass CSS (`src/styles/tokens.css`, `base.css`, `components.css`, `motion.css`, `liquid-glass.css`).
- Validation: Zod kiểm tra toàn bộ dữ liệu JSON của 30 CLB kèm kiểm định độ tương phản WCAG 2.2 AA (>= 4.5:1 cho màu đại diện từng CLB với chữ trắng).
- Font: `Be Vietnam Pro` qua `next/font/google` (subsets: `vietnamese`, `latin`; weights: `400`, `500`, `600`, `700`; `display: swap`), và nhúng sẵn file `.ttf` trong `src/assets/fonts/` để sinh ảnh chia sẻ OpenGraph qua `next/og`.

## 3. Phong cách thiết kế & Trải nghiệm
- Mặc định bật **Dark Mode** ngay khi người dùng truy cập (có script khởi tạo inline zero-FOUC trong `<head>`), hỗ trợ chuyển đổi mượt sang **Light Mode** (tông xanh băng mùa đông) và lưu lựa chọn vào `localStorage`.
- **Nền toàn trang kiểu Vở Ô Ly (Notebook Grid)**: Lưới ô ly 2 tầng (`24px` nét mảnh + `96px` nét đậm) kèm ánh sáng tỏa nhẹ phía trên (radial top glow) đồng bộ cho cả 2 chế độ Sáng/Tối.
- **Hệ Apple Liquid Glass**: Thanh Header viên thuốc nổi, thanh Dock dưới cho Mobile & iPad (`<= 1024px`), các thẻ CLB, thẻ nội dung trang chi tiết, trang gợi ý và trang cách đăng ký đều bọc khung kính mờ (`backdrop-filter: blur(...) saturate(...)`, viền sáng trên-trái, viền tối dưới-phải, đổ bóng chiều sâu) để tách khối rõ ràng khỏi nền vở ô ly.
- **Không khí Giáng sinh & Micro-interactions tinh tế**:
  - Header phủ nhũ băng, tuyết rơi nhẹ và xe trượt tuyết ông già Noel + tuần lộc chạy qua lại.
  - Nhạc nền `jinglebell.mp3` mặc định âm lượng 30% kèm nút bật/tắt âm thanh bên trái nút Dark/Light Mode.
  - Thanh tìm kiếm mở rộng đối xứng từ nút kính lúp tròn ra 2 bên, đánh chữ placeholder có dấu chấm nháy, phủ băng giá và có ông già Noel vác túi quà chạy qua lại phía trên (bấm vào nhảy kiểu game Mario + bật sao vàng + âm thanh nhảy chiptune).
  - Banner quảng cáo ở trang chi tiết CLB có hiệu ứng lăng kính đa sắc, tự động chạy lặp mượt, không cắt ảnh và bấm vào xem toàn màn hình (Lightbox).

## 4. Cấu trúc các trang (Routes)
- `/` — Trang chủ: Tiêu đề in hoa gõ chữ, ô tìm kiếm băng giá + ông già Noel, bộ lọc 6 lĩnh vực, danh sách CLB phân trang 10 CLB/trang, 3 bước đăng ký.
- `/clb` — Danh mục đầy đủ 30 CLB với tìm kiếm, lọc và phân trang 10 CLB/trang.
- `/clb/[slug]` — Trang chi tiết tĩnh (SSG `generateStaticParams`): Logo 3D tương tác + vòng LED chạy ở Dark Mode, nút đăng ký Click-Click (icon chuột trên PC / bàn tay chỉ trên Mobile), Banner quảng cáo lăng kính + Lightbox, bảng 6 thông tin nhanh, giới thiệu + tôn chỉ/slogan, điều kiện tham gia, hoạt động tiêu biểu, phù hợp với ai / cần chuẩn bị gì, quy trình 3 bước, FAQ dạng `<details>`, CLB liên quan.
- `/goi-y` — Bài gợi ý CLB 6 câu hỏi (đa lựa chọn / tối đa 2 / đơn lựa chọn) trả về kết quả 5 phần bọc khung kính.
- `/cach-dang-ky` — Hướng dẫn 3 bước đăng ký, kênh chính thức, lưu ý an toàn và thông tin liên hệ Đoàn – Hội & Phòng CTSV bọc khung kính.

## 5. Tiêu chuẩn kỹ thuật & Kiểm chứng
- Đáp ứng trọn vẹn Responsive trên PC (`1280px+`), iPad dọc/ngang (`744px–1024px`) và Mobile (`360px+`), tuyệt đối 0px tràn ngang.
- Tối ưu tốc độ tải tối đa: toàn bộ ảnh logo và banner dùng định dạng `.webp`, tách projection dữ liệu gọn cho Client Component, `preload="none"` cho nhạc nền, `rAF` throttle cho hiệu ứng ánh sáng chuột, `content-visibility: auto`, và CDN `Cache-Control`.
- Pass 100% `npm run typecheck`, `npm run verify:clubs`, và `npm run build` (static SSG 70/70 trang).
```
