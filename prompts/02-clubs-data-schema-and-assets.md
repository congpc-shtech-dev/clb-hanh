# 02 — Dữ Liệu 30 CLB UED, Zod Schema, Kiểm Định WCAG & Tối Ưu WebP/OG

```text
Hãy xây dựng tầng dữ liệu, kiểm định chất lượng và tối ưu tài nguyên hình ảnh cho đủ 30 CLB, đội, nhóm sinh viên Trường ĐH Sư phạm – ĐH Đà Nẵng:

1. **Zod Schema & Kiểm tra độ tương phản (`src/lib/club-schema.ts`, `src/lib/contrast.ts`)**:
   - Định nghĩa `categoryEnum` gồm 5 nhóm: `"hoc-thuat"`, `"nghe-thuat"`, `"the-thao"`, `"tinh-nguyen"`, `"ky-nang"`.
   - Định nghĩa `clubSchema` với đầy đủ các trường:
     - Cơ bản: `slug`, `name`, `image` (`/clubs/<slug>.webp`), `banners` (mảng `/banners/<slug>/<nn>.webp`), `tagline` (<= 80 ký tự), `about`, `category`, `tags`, `color` (mã hex kiểm tra WCAG 2.2 AA `>= 4.5:1` với chữ trắng), `beginnerFriendly`, `isNew`, `timeCommitment`.
     - Thông tin chi tiết đồng bộ thực tế: `foundedDate` (Ngày thành lập), `leader` (Trưởng CLB hiện tại), `motto` (Tôn chỉ), `slogan`, `schedule` (Lịch sinh hoạt), `location` (Địa điểm), `fee` (Chi phí), `requirements` (Điều kiện tóm tắt), `joinConditions` (danh sách đầy đủ điều kiện tham gia), `suitableFor`, `toPrepare`, `activities` (2–10 hoạt động `{ title, note }`), `faq`, `register` (`type`, `url`, `ctaLabel`, `note`), `related` (tối đa 3 slug), `sourceNote`, `updatedAt`.

2. **Tầng truy vấn dữ liệu tối ưu (`src/lib/clubs.ts`, `src/lib/site.ts`, `src/lib/text.ts`)**:
   - Tạo `getAllClubs()`, `getClubBySlug(slug)`, `getRelatedClubs(club)`.
   - Tạo 2 hàm projection tinh gọn để giảm payload RSC gửi sang Client Component:
     - `getClubSummaries()` (`ClubSummary`: chỉ 8 trường hiển thị danh sách & tìm kiếm).
     - `getClubQuizItems()` (`ClubQuizItem`: các trường cần cho thuật toán chấm điểm gợi ý và thẻ kết quả Top 3).
   - Viết hàm `fold(text)` trong `src/lib/text.ts` để chuẩn hóa tiếng Việt không dấu (gồm `đ/Đ` -> `d`) phục vụ tìm kiếm không dấu chính xác.

3. **Đồng bộ dữ liệu & Tối ưu hình ảnh Production**:
   - Đọc dữ liệu thực tế từ 30 thư mục CLB (mỗi thư mục có `info/*.json` và `images/*`), tự làm sạch lỗi cú pháp JSON nếu có, cập nhật toàn bộ 30 file trong `src/content/clubs/*.json`.
   - **Logo CLB (30 ảnh)**: Tách nền trắng/màu ngoài viền bằng flood-fill mượt biên, chuẩn hóa khung vuông trong suốt `320×320` (lõi `284×284` căn giữa) sang định dạng `.webp` lưu tại `public/clubs/<slug>.webp` (~15–25 KB/logo, giảm >85% dung lượng so với PNG).
   - **Ảnh OpenGraph cho Facebook/Zalo (`next/og` Satori)**: Vì Satori không giải mã WebP, sinh riêng 30 ảnh nén palette PNG `220×220` trong `src/assets/og-clubs/<slug>.png` để `src/app/clb/[slug]/opengraph-image.tsx` đọc và render ảnh OG ổn định 100% khi `next build` trên Vercel.
   - **Ảnh Banner hoạt động**: Xoay chuẩn EXIF (`.rotate()`), thu gọn tối đa `1280×800` và nén sang WebP (`quality: 80`) tại `public/banners/<slug>/01.webp`, `02.webp`, ... (bỏ qua an toàn các file `.HEIC` lỗi nếu không giải mã được).
   - **Logo UED & Favicon**: Tạo logo UED bo tròn trong suốt `public/logo-ued.webp`, `public/favicon.ico`, `public/icon-64.png`, `public/apple-touch-icon.png` và sprite `public/santa-sleigh.webp`.

4. **Script kiểm định tự động (`scripts/verify-clubs.mjs`)**:
   - Chạy qua `npm run verify:clubs`: kiểm tra toàn bộ 30 file JSON khớp tên slug, không trùng slug, `tagline <= 80`, độ tương phản WCAG AA `>= 4.5:1`, kiểm tra tồn tại thực tế trên ổ đĩa của mọi đường dẫn `image` (`/clubs/*`) và `banners` (`/banners/*`), và xác thực mọi slug trong `related`.
```
