# 07 — Responsive Đa Thiết Bị (PC/iPad/Mobile), Tối Ưu Hiệu Năng & Deploy Vercel

```text
Hãy tinh chỉnh toàn diện Responsive cho PC, iPad và Mobile, tối ưu hiệu năng tải trang tối đa (Core Web Vitals) và kiểm định trước khi triển khai lên Vercel Production:

1. **Responsive chuẩn 3 nhóm thiết bị (0px tràn ngang trên mọi trang)**:
   - **Desktop / Laptop (`>= 1025px`)**:
     - Thanh Header hiển thị 3 link điều hướng ngang (`CLB`, `Gợi ý`, `Cách đăng ký`), ẩn hoàn toàn thanh Dock dưới.
     - Thanh tìm kiếm căn giữa rộng `780px`, 6 nút lọc icon căn giữa gọn 1 hàng bên dưới.
     - Tiêu đề in hoa 4 trang đồng bộ kích thước `3.15rem` (`50.4px`), không dấu chấm, không rách chữ.
   - **iPad dọc & ngang (`641px–1024px`: iPad Mini `744px`, iPad Air `820px`, iPad Pro `834px`, iPad ngang `1024px`)**:
     - Ẩn 3 link điều hướng khỏi Header trên; chuyển toàn bộ điều hướng (`Trang chủ`, `CLB`, `Gợi ý`, `Đăng ký`) xuống **thanh Dock kính mờ nổi dưới đáy màn hình** rộng `440px` giống trải nghiệm Mobile, chừa khoảng trống đáy Footer `+120px`.
     - 6 nút lọc vừa khít 1 hàng cân đối trên cả iPad Mini `744px`; luôn hiện `"Xem chi tiết"` trên thẻ CLB (`opacity: 1` cho màn hình cảm ứng).
     - Lưới 3 bước đăng ký chuyển sang bố cục **2 + 1** cân đối; bảng thông tin nhanh CLB chuyển sang lưới **2×3** thoáng mắt; phần tóm tắt `.aside-facts` trên `/goi-y` chuyển thành thanh ngang 2 cột khi ở iPad dọc, và tỷ lệ cột `0.82fr / 1.18fr` ở iPad ngang `1024px`.
   - **Mobile (`<= 640px`, kiểm thử mốc nhỏ nhất `360×780`)**:
     - Header gọn đúng **1 hàng duy nhất** (Logo + tên + nút Loa `40×40` + nút Sáng/Tối `40×40`).
     - Tiêu đề in hoa cỡ to rõ (`clamp(1.65rem, 4.8vw + 0.65rem, 2.25rem)`) luôn lớn hơn rõ rệt so với dòng mô tả `.hero__lead`.
     - Ô search co khoảng đệm phải khi chưa nhập chữ (`:placeholder-shown`) để hiện đủ dòng placeholder `"Tìm kiếm câu lạc bộ bạn muốn..."` không mất chữ; bộ lọc gọn thành 1 nút Combobox kính mờ xổ lưới 2 cột nổi trên thanh Dock.

2. **Tối ưu tốc độ tải & hiệu năng Production (Core Web Vitals)**:
   - **Nén 100% ảnh hiển thị sang `.webp`**: 30 logo CLB (~20 KB/ảnh), logo UED (~4 KB), Santa sleigh (~10 KB) và toàn bộ banner hoạt động (~100 KB/ảnh). Tách ảnh PNG siêu nén riêng vào `src/assets/og-clubs/` chỉ dùng cho Satori OG build-time.
   - **Thu nhỏ JS Bundle & RSC Payload**:
     - Bỏ import tĩnh 30 component SVG Motion dự phòng khỏi `ClubRow.tsx` để không kéo vào client bundle của `/`, `/clb`, `/goi-y`.
     - Dùng `getClubSummaries()` và `getClubQuizItems()` cắt bỏ các trường không cần thiết khỏi RSC payload.
     - Rút Google Font `Be Vietnam Pro` xuống 4 weight (`400–700`), preload `/logo-ued.webp`.
   - **Ưu tiên đường tải quan trọng (Critical Path)**:
     - Đặt `preload="none"` cho `/audio/jinglebell.mp3` để không tranh băng thông 2.75 MB lúc mở trang.
     - Đặt `loading="eager"` + `fetchPriority="high"` cho 4 thẻ CLB đầu tiên và ảnh banner slide đầu tiên; còn lại `loading="lazy"` + `decoding="async"`.
   - **Tối ưu dựng hình & CDN Caching**:
     - Dùng `requestAnimationFrame` throttle cho `pointermove` trong `LiquidGlassRuntime.tsx`.
     - Bật `content-visibility: auto` trên `.club-list__item` và `.site-footer`.
     - Cấu hình `Cache-Control: public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800` trong `next.config.ts` cho `/clubs/*`, `/banners/*`, `/audio/*` và favicons.

3. **Quy trình kiểm định trước khi Push lên Production**:
   - Chạy `npm run typecheck` (`0` lỗi).
   - Chạy `npm run verify:clubs` (xác nhận đủ `30/30` CLB, logo và banner khớp hoa-thường chuẩn Linux).
   - Xóa `.next` cũ và chạy `npm run build` xác nhận toàn bộ `70/70` trang tĩnh biên dịch thành công (First Load JS ~`103–115 kB`).
   - Đảm bảo `.gitignore` lọc sạch mọi file thừa cục bộ trước khi `git commit` và `git push origin main` để Vercel tự động deploy.
```
