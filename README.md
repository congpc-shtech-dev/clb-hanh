# CLB và Đội nhóm UED

Ứng dụng ReactJS (Vite) hiển thị danh sách các câu lạc bộ, đội, nhóm sinh viên tại Trường Đại học Sư phạm – Đại học Đà Nẵng (UED), hỗ trợ tìm kiếm không dấu, lọc theo lĩnh vực và lưu CLB quan tâm vào `localStorage`.

## Cấu trúc thư mục

```text
├── index.html                  # HTML entry cho Vite
├── package.json                # Dependencies & scripts (dev, build, preview)
├── vite.config.js              # Cấu hình Vite + React plugin
├── vercel.json                 # Cấu hình deploy lên Vercel
├── CLB-va-doi-nhom-UED.html    # File HTML gốc ban đầu
└── src/
    ├── main.jsx                # Điểm khởi chạy React
    ├── App.jsx                 # Component gốc & logic lọc/tìm kiếm
    ├── styles/
    │   ├── tokens.css          # CSS variables (Light/Dark theme, font)
    │   └── global.css          # Toàn bộ style giao diện & responsive
    ├── data/
    │   ├── categories.js       # Danh mục lĩnh vực & chip lọc
    │   ├── clubs.js            # Dữ liệu 31 CLB, đội, nhóm UED
    │   └── siteContent.js      # Nội dung hướng dẫn tham gia & liên hệ
    ├── hooks/
    │   └── useSavedClubs.js    # Custom hook lưu trạng thái "Quan tâm"
    ├── utils/
    │   └── normalizeText.js    # Chuẩn hóa tiếng Việt không dấu
    └── components/
        ├── Header.jsx          # Tiêu đề, mô tả & thanh công cụ lọc
        ├── SearchBar.jsx       # Ô tìm kiếm theo tên
        ├── CategoryChips.jsx   # Bộ lọc theo lĩnh vực & số lượng
        ├── ResultBar.jsx       # Thanh đếm kết quả hiển thị
        ├── ClubList.jsx        # Danh sách CLB & trạng thái rỗng
        ├── ClubRow.jsx         # Thẻ thông tin từng CLB
        ├── HowToJoinSection.jsx# Mục "Cách tham gia"
        ├── ContactSection.jsx  # Mục "Liên hệ"
        └── SourceSection.jsx   # Mục "Nguồn và lưu ý"
```

## Chạy ở máy cá nhân (Local)

```bash
npm install
npm run dev
```

Build bản production:

```bash
npm run build
npm run preview
```

## Deploy lên Vercel

Dự án đã có sẵn file `vercel.json` cấu hình chuẩn cho Vite + ReactJS (`buildCommand: "npm run build"`, `outputDirectory: "dist"`, SPA rewrite & cache headers).

- **Cách 1 (GitHub -> Vercel Dashboard):** Push code lên GitHub, vào [vercel.com](https://vercel.com) -> **Add New Project** -> Import repo -> bấm **Deploy** (Vercel tự nhận `vercel.json`).
- **Cách 2 (Vercel CLI):**
  ```bash
  npm i -g vercel
  vercel --prod
  ```
