# 05 — Trang Chi Tiết CLB, Banner Quảng Cáo Lăng Kính + Xem Ảnh Full & Logo 3D

```text
Hãy xây dựng trang chi tiết từng câu lạc bộ (`/clb/[slug]`) với logo 3D tương tác, nút đăng ký Click-Click thông minh theo thiết bị, banner quảng cáo hiệu ứng lăng kính kèm xem toàn màn hình và toàn bộ khối nội dung đóng khung kính mờ:

1. **Logo 3D Tương Tác & Vòng LED Chạy (`src/components/ClubLogo3D.tsx`)**:
   - Hiển thị logo `.webp` nền trong suốt của CLB trên sân khấu 3D (`perspective`), tự nghiêng 3D mượt theo vị trí trỏ chuột (`--rx`, `--ry`, `--tx`), có lớp chiều sâu bóng mờ phía sau theo đúng viền alpha của logo và bóng đổ sàn.
   - Ở chế độ Dark Mode, kích hoạt vòng LED quang phổ xoay liên tục (`conic-gradient` với `@property --led-angle`) theo màu nhận diện của CLB.

2. **Nút Đăng Ký Click-Click Có Icon Chuột (PC) & Bàn Tay (Mobile) (`src/app/clb/[slug]/page.tsx`)**:
   - Bỏ nút chia sẻ link và mã QR khỏi trang chi tiết CLB; giữ lại 1 nút CTA chính dẫn thẳng sang kênh đăng ký chính thức (`club.register.url`).
   - Tạo hiệu ứng mời bấm **"Click-Click"** theo chu kỳ (2 nhịp nhấn co giãn nhẹ + sóng vòng lan tỏa + tia sáng quét qua bề mặt nút).
   - Gắn biểu tượng con trỏ tương tác đồng bộ nhịp nhấn ở góc nút:
     - **Chế độ máy tính (PC)**: Hiện **icon con trỏ chuột (Mouse Pointer SVG)** đang nhấn đúp vào nút kèm chấm sóng click.
     - **Chế độ di động / cảm ứng (`<= 720px` hoặc `hover: none` & `pointer: coarse`)**: Tự động đổi sang **icon bàn tay đang chỉ nhấn vào nút (Pointing Hand SVG)**.

3. **Banner Quảng Cáo Hiệu Ứng Lăng Kính + Tự Chạy Lặp + Xem Ảnh Full (`src/components/ClubBannerSlider.tsx`)**:
   - Đặt ngay dưới phần Hero của trang chi tiết CLB, lấy mảng `club.banners` (`/banners/<slug>/*.webp`).
   - **Hiệu ứng lăng kính quang phổ (Chromatic Prism Glass)**:
     - Viền khung kính đa sắc xoay mượt (`@property --prism-angle`) pha trộn màu đại diện CLB cùng cyan, violet, hồng và vàng.
     - Lớp mặt cắt khúc xạ ánh sáng cố định (`.prism-banner__facets`), ánh loé phản chiếu theo trỏ chuột (`.prism-banner__glare`) và dải cầu vồng quang phổ quét chéo mỗi khi chuyển ảnh (`.prism-banner__sweep`).
   - **Hiển thị trọn vẹn ảnh không cắt mép (Zero-Crop)**:
     - Toàn bộ ảnh dùng `object-fit: contain` đặt sắc nét phía trên lớp ảnh nền mờ đồng màu tỏa sáng (`.prism-banner__backdrop` với `blur(26px) saturate(1.4)`), đảm bảo cả ảnh poster, ảnh vuông, ảnh đứng hay ảnh ngang đều không bao giờ bị cắt mất chữ hay đầu người.
   - **Tự động chạy lặp liên tục (không dùng nút Play/Pause)**:
     - Tự trượt lặp mỗi `4.2s` với chuyển cảnh mượt, thanh tiến trình chạy động trong chấm tròn dưới đáy, hỗ trợ nút mũi tên kính trái/phải, phím mũi tên và vuốt cảm ứng.
   - **Xem ảnh toàn màn hình (Fullscreen Liquid Glass Lightbox)**:
     - Bấm trực tiếp vào ảnh banner (hoặc nút `"Xem full"` góc trên-phải) mở hộp thoại Lightbox toàn màn hình sắc nét (`role="dialog"`), tạm dừng auto-slide khi đang xem, cho phép chuyển ảnh trước/sau, nhấn `Esc` hoặc bấm nền ngoài / nút `✕` để đóng.

4. **Toàn Bộ Khối Nội Dung Đóng Khung Kính Mờ (`src/components/ClubFacts.tsx`, `src/app/clb/[slug]/page.tsx`)**:
   - Bảng thông tin nhanh 6 ô (`.facts-bar--rich.glass-card`): `Ngày thành lập`, `Trưởng CLB hiện tại`, `Lịch sinh hoạt`, `Địa điểm`, `Chi phí`, `Điều kiện` (lưới 3×2 trên Desktop, 2×3 trên iPad, 1 cột trên Mobile).
   - Bọc `.glass-card` cho từng khối: **Về CLB** (kèm hộp trích dẫn `Tôn chỉ` & `Slogan` nếu có), **Điều kiện tham gia** (nếu có danh sách chi tiết), **Hoạt động tiêu biểu**, 2 cột **Phù hợp với ai** & **Cần chuẩn bị gì**, **Cách đăng ký** (3 thẻ kính `.step-item`), **Câu hỏi thường gặp** (`<details>`), **CLB gần giống thế này** (`.club-row`), và thanh cập nhật cuối trang (`.meta-footer.glass-card`).
```
