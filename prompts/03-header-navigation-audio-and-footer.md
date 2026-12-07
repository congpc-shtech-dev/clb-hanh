# 03 — Header Kính Mờ Giáng Sinh, Nhạc Nền 30%, Dock Mobile/iPad & Footer

```text
Hãy xây dựng thanh điều hướng, hiệu ứng Giáng sinh trên Header, hệ thống nhạc nền 30%, thanh Dock cho Mobile/iPad, nút cuộn lên đầu trang và Footer hoàn chỉnh:

1. **Header Liquid Glass Giáng Sinh (`src/components/Header.tsx`)**:
   - Bố cục thanh viên thuốc nổi `.site-header__bar` (sticky top, hiệu ứng `.glass.glass-refract`):
     - Bên trái: Logo tròn `/logo-ued.webp` (`36×36`, `fetchPriority="high"`) + tên thương hiệu `CLB & đội nhóm UED`.
     - Ở giữa/phải (chỉ hiện trên máy tính `>= 1025px`): 3 mục điều hướng `CLB` (`/clb`), `Gợi ý` (`/goi-y`), `Cách đăng ký` (`/cach-dang-ky`) đánh dấu trạng thái hiện tại bằng `aria-current="page"`.
     - Góc phải `.site-header__actions`: Nút **Bật/Tắt nhạc nền (`<AudioToggle />`)** nằm ngay bên trái nút **Đổi Dark/Light Mode (`<ThemeToggle />`)**.
   - **Lớp trang trí Giáng sinh (`pointer-events: none`)**:
     - Dải nhũ băng SVG rủ nhẹ dọc mép trên, 2 bông tuyết lấp lánh, 9 hạt tuyết rơi chéo nhẹ và xe trượt tuyết ông già Noel + tuần lộc (`/santa-sleigh.webp`) chạy qua lại vui mắt kèm tia lấp lánh đuôi xe.

2. **Trình phát nhạc nền mặc định 30% (`src/components/AudioToggle.tsx`)**:
   - Sử dụng file tĩnh `public/audio/jinglebell.mp3` (đặt trong `<Header />` thuộc Root Layout để chuyển trang nhạc vẫn phát liền mạch không bị ngắt).
   - Thiết lập âm lượng mặc định `0.3` (`30%`), phát lặp `loop`, dùng `preload="none"` và hoãn gọi `audio.play()` khoảng `450ms` sau khi mount để không tranh băng thông với ảnh và CSS khởi đầu.
   - Xử lý chuẩn chính sách Autoplay của trình duyệt: nếu trình duyệt chặn phát tự động lần đầu, tự đăng ký listener một lần (`pointerdown`, `keydown`, `touchstart`) để ngay thao tác chạm/nhấp đầu tiên của người dùng sẽ kích hoạt nhạc ở mức 30%.
   - Lưu trạng thái bật/tắt vào `localStorage` (`ued-audio`). Nút loa hiển thị icon loa có sóng âm nhịp nhẹ khi đang phát và loa gạch chéo `X` khi tắt.

3. **Nút Chuyển Dark/Light Mode (`src/components/ThemeToggle.tsx`)**:
   - Mặc định `"dark"`, lưu lựa chọn thủ công vào `localStorage` (`ued-theme`), vẫn lắng nghe `prefers-color-scheme` khi người dùng chưa đặt tùy chọn riêng.

4. **Thanh Dock Kính Mờ Dưới Đáy Cho Mobile & iPad (`src/components/MobileTabBar.tsx`)**:
   - Ẩn hoàn toàn trên Desktop (`>= 1025px`).
   - Hiển thị cố định căn giữa dưới đáy màn hình cho toàn bộ **Mobile & iPad (`<= 1024px`)** (rộng `min(440px, 100vw - 32px)` trên iPad và `min(360px, 100vw - 24px)` trên Mobile) gồm 4 tab có icon SVG: `Trang chủ`, `CLB`, `Gợi ý`, `Đăng ký`.
   - Tự thu gọn thanh mảnh khi người dùng cuộn trang xuống sâu (`data-min="true"`) và bung đầy đủ khi cuộn ngược lên.
   - Tăng khoảng đệm đáy cho `.site-footer` và nâng nút `.scroll-top.glass` lên trên thanh Dock để không bao giờ bị che khuất.

5. **Nút Cuộn Lên Đầu Trang (`src/components/ScrollToTop.tsx`) & Footer (`src/components/Footer.tsx`)**:
   - `ScrollToTop`: Nút tròn kính mờ (`position: fixed`), chỉ hiện khi cuộn quá `320px`.
   - `Footer`:
     - Phần trên: Nguồn thông tin chính thức (`Người học UED`, `Tuổi trẻ UED`) và cột **Liên kết nhanh** gồm đúng 3 liên kết (`Tất cả CLB & đội nhóm`, `Làm bài gợi ý 1 phút`, `Cách đăng ký & liên hệ Đoàn – Hội`, không để mục báo lỗi email thừa).
     - Phần giữa: Địa chỉ Văn phòng Đoàn – Hội UED (`Tầng 1, Tòa nhà Đoàn Kết, 459 Tôn Đức Thắng...`) kèm bản đồ Google Maps `<iframe>` (`loading="lazy"`).
     - Phần cuối cùng của trang (`.site-footer__bottom`): Nút **Góp ý về trang web** có biểu tượng lá cờ report SVG, phối màu hổ phách tương phản nổi bật trên cả chế độ Tối & Sáng, bấm vào mở sang Google Form góp ý ở tab mới.
```
