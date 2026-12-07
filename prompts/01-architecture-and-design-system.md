# 01 — Kiến Trúc Next.js 15, Design Tokens, Nền Vở Ô Ly & Apple Liquid Glass

```text
Hãy khởi tạo nền tảng Next.js 15 App Router + TypeScript + Tailwind CSS v4 và xây dựng hệ thống giao diện Design Tokens, nền vở ô ly và vật liệu Apple Liquid Glass cho website CLB & Đội nhóm UED:

1. **Cấu hình dự án**:
   - Thiết lập `package.json`, `tsconfig.json` (strict, alias `@/* -> ./src/*`), `postcss.config.mjs` (`@tailwindcss/postcss`), `next.config.ts` (`poweredByHeader: false`, `compress: true`, redirect 301 `/c/:slug` -> `/clb/:slug`, security headers `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) và `vercel.json` (`framework: "nextjs"`, `outputDirectory: ".next"`).
   - Tạo `.gitignore` bỏ qua `.next/`, `node_modules/`, `*.tsbuildinfo`, các file tài liệu nháp và thư mục ảnh/nhạc thô cục bộ.

2. **Hệ Design Tokens (`src/styles/tokens.css`)**:
   - Chỉ import `@import "tailwindcss/theme.css" layer(theme);` và `@import "tailwindcss/utilities.css" layer(utilities);` (không dùng Preflight để bảo toàn hệ typography/spacing tùy biến).
   - Khai báo `@property --led-angle` và `@property --prism-angle` (`syntax: "<angle>"`) cho hiệu ứng vòng LED và viền lăng kính xoay mượt.
   - Thiết lập đầy đủ biến màu cho **Light Mode (xanh băng mùa đông)**: `--paper: #EBF3FD`, `--surface: #F7FAFF`, `--ink: #111827`, `--ink-soft: #435066`, `--line: #CADBF0`, `--wash: #DAE8FA`, `--brand: #2540D9`, `--grid-minor`, `--grid-major`, `--grid-glow`.
   - Thiết lập biến màu cho **Dark Mode (`html[data-theme="dark"]`)**: `--paper: #0B101B`, `--surface: #121A2A`, `--ink: #F1F5F9`, `--ink-soft: #9BA8BC`, `--line: #233047`, `--wash: #172136`, `--brand: #6B8EFF`.
   - Xử lý kế thừa màu riêng từng CLB (`[style*="--club"]` và `html[data-theme="dark"] [style*="--club"]`) để `--club-ink`, `--club-soft`, `--club-led` tự động tính lại theo màu từng CLB thay vì dính màu gốc ở `:root`.

3. **Nền Vở Ô Ly 2 Tầng (`src/styles/base.css`)**:
   - Áp dụng trên `body` nền lưới ô ly giống vở học sinh gồm 5 lớp `background-image`:
     - 1 lớp `radial-gradient` tỏa sáng mềm từ đỉnh trang (`--grid-glow`).
     - 2 lớp kẻ ô lớn `96px × 96px` (`--grid-major`) và 2 lớp kẻ ô nhỏ `24px × 24px` (`--grid-minor`).
   - Đảm bảo `min-height: 100dvh`, `display: flex; flex-direction: column`, `.container` tối đa `1120px` căn giữa.

4. **Root Layout & Zero-FOUC Dark Mode (`src/app/layout.tsx`)**:
   - Đặt mặc định `<html lang="vi" data-theme="dark" suppressHydrationWarning>`.
   - Chèn inline `<script>` ngay trong `<head>` để đọc `localStorage.getItem("ued-theme")` trước khi trình duyệt vẽ pixel đầu tiên (nếu chưa lưu thì mặc định `"dark"`), tránh nháy sáng trắng khi mở web.
   - Nạp font `Be Vietnam Pro` (`400`, `500`, `600`, `700`, `subsets: ["vietnamese", "latin"]`, `display: "swap"`), preload `/logo-ued.webp`, gắn favicon (`/favicon.ico`, `/icon-64.png`, `/apple-touch-icon.png`).

5. **Hệ Vật Liệu Apple Liquid Glass (`src/styles/liquid-glass.css` & `src/components/LiquidGlassRuntime.tsx`)**:
   - Xây dựng class `.glass`, `.glass-card`, `.glass-card--compact`, `.glass-card--facts` với nền bán trong suốt (`color-mix` từ `--surface`), `backdrop-filter: blur(12px) saturate(165%)`, viền sáng góc trên-trái (`--lg-edge-light`), viền tối góc dưới-phải (`--lg-edge-dark`) và đổ bóng có chiều sâu cho cả Sáng/Tối.
   - Tạo `LiquidGlassRuntime.tsx`: tự hạ cấp nhẹ trên thiết bị cấu hình thấp, bật phản chiếu ánh sáng theo trỏ chuột (`--mx`, `--my`) được điều tiết bằng `requestAnimationFrame` để tránh giật khung hình.
   - Bổ sung đầy đủ nhánh hỗ trợ truy cập: `@media (prefers-reduced-transparency: reduce)`, `@media (prefers-contrast: more)`, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`, và `@supports not (backdrop-filter: blur(1px))`.
```
