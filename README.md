# CLB & đội nhóm ĐH Sư phạm – ĐH Đà Nẵng (Next.js)

Website giới thiệu **30 câu lạc bộ, đội, nhóm sinh viên** tại Trường Đại học Sư phạm – Đại học Đà Nẵng (UED), xây dựng bằng **Next.js (App Router, TypeScript)** và CSS thuần dùng CSS variables theo đặc tả trong `DESC_SPEC.md`.

## Điểm nổi bật

- **Trang riêng & URL riêng cho từng CLB:** `/clb/<slug>` kèm đường dẫn rút gọn `/c/<slug>` (redirect 301).
- **30 logo tách nền PNG trong suốt + hiệu ứng 3D nổi tương tác:** ảnh tĩnh trong `public/clubs/<slug>.png` được tách nền, chuẩn hóa đồng nhất `384×384` (lõi `340×340` căn giữa) tải trực tiếp từ CDN; hỗ trợ nghiêng 3D theo con trỏ chuột và tự tắt chuyển động khi bật `prefers-reduced-motion: reduce`.
- **Không thu thập dữ liệu cá nhân:** không đăng nhập, không cookie theo dõi, không form thu thập họ tên/MSSV. Nút đăng ký mở thẳng kênh chính thức của từng CLB.
- **Tìm kiếm không dấu & lọc chia sẻ được:** đồng bộ bộ lọc lên URL (`?q=...&loai=...&moi=1`), kèm bài gợi ý 1 phút (`/goi-y`) chạy hoàn toàn trên trình duyệt.
- **Mã QR & ảnh OpenGraph 1200×630 sinh tự động lúc build:** hỗ trợ đầy đủ dấu tiếng Việt với font **Be Vietnam Pro** self-host.
- **Kiểm tra độ tương phản WCAG 2.2 AA lúc build:** màu riêng của mỗi CLB bắt buộc đạt tỉ lệ tương phản `>= 4.5:1` với chữ trắng.

## Cấu trúc thư mục

```text
├── next.config.ts                  # Redirect /c/:slug -> /clb/:slug & security headers
├── vercel.json                     # Cấu hình deploy Next.js lên Vercel
├── scripts/
│   └── verify-clubs.mjs            # Kiểm tra schema, độ tương phản WCAG AA & registry
├── public/
│   ├── clubs/<slug>.jpg            # Ảnh đại diện tĩnh tối ưu của các CLB
│   ├── favicon.ico
│   ├── icon-64.png
│   ├── apple-touch-icon.png
│   └── logo-ued.png
└── src/
    ├── assets/fonts/               # BeVietnamPro-*.ttf dùng cho sinh ảnh OG (Satori)
    ├── content/clubs/<slug>.json   # 30 file dữ liệu CLB chuẩn Zod
    ├── lib/
    │   ├── club-schema.ts          # Zod schema + kiểm tra WCAG AA >= 4.5:1
    │   ├── clubs.ts                # Đọc & kiểm tra toàn bộ CLB lúc build
    │   ├── contrast.ts             # Tính độ tương phản màu
    │   ├── og-fonts.ts             # Nạp font tiếng Việt cho ImageResponse
    │   ├── qr.ts                   # Sinh mã QR SVG inline
    │   ├── site.ts                 # Thông tin site, Đoàn – Hội & CTSV UED
    │   └── text.ts                 # Hàm fold() bỏ dấu tiếng Việt
    ├── styles/
    │   ├── tokens.css              # Design tokens
    │   ├── base.css                # Reset, typography, skip link, focus ring
    │   ├── components.css          # Layout, ClubRow, ClubFacts, Quiz, FAQ
    │   └── motion.css              # Keyframes 4–8s & prefers-reduced-motion
    ├── components/
    │   ├── motion/                 # 30 component SVG riêng + MotionStage + index.tsx
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── SearchFilter.tsx
    │   ├── ClubRow.tsx
    │   ├── ClubFacts.tsx
    │   ├── RegisterSteps.tsx
    │   ├── ShareBar.tsx
    │   └── Quiz.tsx
    └── app/
        ├── layout.tsx              # Font Be Vietnam Pro (next/font) & khung chung
        ├── page.tsx                # /
        ├── opengraph-image.tsx     # Ảnh OG mặc định 1200×630
        ├── clb/page.tsx            # /clb
        ├── clb/[slug]/page.tsx     # /clb/<slug> (SSG generateStaticParams)
        ├── clb/[slug]/opengraph-image.tsx
        ├── cach-dang-ky/page.tsx   # /cach-dang-ky
        ├── goi-y/page.tsx          # /goi-y
        ├── not-found.tsx
        ├── robots.ts
        └── sitemap.ts
```

## Chạy ở máy cá nhân

```bash
npm install
npm run dev
```

Kiểm tra dữ liệu CLB, TypeScript và build production:

```bash
npm run verify:clubs
npm run typecheck
npm run build
npm run start
```

## Cách thêm một CLB mới

1. Tạo file `src/content/clubs/<slug>.json` theo đúng cấu trúc trong `src/lib/club-schema.ts` (lưu ý `color` phải đạt độ tương phản `>= 4.5:1` với chữ trắng, `tagline` tối đa 80 ký tự).
2. Tạo một component SVG animation mới `src/components/motion/Motion<TenClb>.tsx` (`viewBox="0 0 480 360"`, dùng `var(--club)`, `var(--club-soft)`, `var(--ink)`, `strokeWidth="2"`).
3. Đăng ký `<slug>` vào `motionRegistry` trong `src/components/motion/index.tsx`.
4. Chạy `npm run verify:clubs` và `npm run build` để kiểm tra.

## Đổi tên miền & cập nhật dữ liệu

- **Tên miền production:** đặt biến môi trường `NEXT_PUBLIC_SITE_URL=https://ten-mien-cua-ban.vn` trên Vercel (hoặc sửa giá trị mặc định trong `src/lib/site.ts`).
- **Cập nhật ngày rà soát:** sửa trường `updatedAt` (`YYYY-MM-DD`) trong từng file `src/content/clubs/<slug>.json`.
- **Lưu ý dữ liệu:** Danh sách 30 CLB và đường dẫn Fanpage/Quyết định thành lập lấy từ nguồn công khai của ĐH Sư phạm Đà Nẵng; lịch sinh hoạt cụ thể, địa điểm phòng và lệ phí (nếu có) được ghi rõ để sinh viên xác nhận trực tiếp với từng CLB.
