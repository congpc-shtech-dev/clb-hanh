# 04 — Trang Chủ, Tiêu Đề Gõ Chữ, Ô Search Băng Giá + Ông Già Noel Mario & Thẻ CLB

```text
Hãy xây dựng trải nghiệm Trang chủ (`/`) và trang Danh mục CLB (`/clb`) với tiêu đề in hoa đồng bộ, thanh tìm kiếm hiệu ứng băng giá + ông già Noel nhảy Mario, bộ lọc thông minh cho PC/Mobile và danh sách CLB thẻ kính phân trang:

1. **Tiêu Đề In Hoa Đồng Bộ 4 Trang & Hiệu Ứng Đánh Chữ (`src/components/HeroTypedTitle.tsx`, `src/app/page.tsx`)**:
   - Trang chủ dùng tiêu đề in hoa không dấu chấm: `"TÌM CÂU\u00A0LẠC\u00A0BỘ, ĐỘI\u00A0NHÓM\nPHÙ HỢP VỚI BẠN"` (chạy hiệu ứng đánh chữ từng ký tự kèm con trỏ đứng màu `--brand` và tự ẩn khi gõ xong; dùng lớp `.hero-typed__ghost` ẩn để giữ nguyên chiều cao ngay từ đầu, đảm bảo **0px giật bố cục CLS**).
   - Đồng bộ chung 1 cỡ chữ tiêu đề in hoa không dấu chấm cho cả 4 trang chính:
     - `/`: `TÌM CÂU LẠC BỘ, ĐỘI NHÓM` / `PHÙ HỢP VỚI BẠN`
     - `/clb`: `TẤT CẢ CÂU LẠC BỘ & ĐỘI NHÓM` (dùng `.hero-phrase` `white-space: nowrap` để không bao giờ rách chữ `CÂU LẠC` / `BỘ`)
     - `/goi-y`: `GỢI Ý CLB` / `TRONG 1 PHÚT`
     - `/cach-dang-ky`: `CÁCH ĐĂNG KÝ` / `THAM GIA CLB`
   - Laptop/Desktop dùng `clamp(1.75rem, 1.38rem + 2.2vw, 3.15rem)`, Mobile `<= 640px` dùng `clamp(1.65rem, 4.8vw + 0.65rem, 2.25rem)` to rõ; dòng mô tả `.hero__lead` dùng `clamp(0.875rem, 0.78rem + 0.45vw, 1.15rem)` để luôn nhỏ hơn tiêu đề rõ rệt trên mọi màn hình.

2. **Ô Tìm Kiếm Mở Rộng 2 Bên + Đánh Chữ Placeholder + Dấu Chấm Nháy (`src/components/SearchFilter.tsx`)**:
   - Căn giữa trang trên máy tính (`max-width: 780px; margin-inline: auto`), bỏ nút xóa mặc định WebKit để chỉ hiện 1 nút `✕` duy nhất khi có từ khóa.
   - **Chuỗi hiệu ứng mở màn trên cả PC & Mobile**:
     1. Khởi đầu là viên tròn kính mờ `52×52px` có icon kính lúp nằm chính giữa và phát viền sáng nhẹ (`.is-collapsed`).
     2. Sau `320ms`, mở rộng đối xứng mượt ra cả 2 phía (`width: 52px -> 100%`, `760ms cubic-bezier(0.22, 1, 0.36, 1)`).
     3. Sau khi bung hết, chạy hiệu ứng đánh chữ placeholder `"Tìm kiếm câu lạc bộ bạn muốn"`, gõ xong tiếp tục chạy nhịp dấu chấm nhấp nháy ở cuối (`""` -> `"."` -> `".."` -> `"..."` mỗi `520ms`).
     - Nếu người dùng bấm/gõ sớm hoặc URL đã có `?q=...`, mở bung tức thì không cản trở thao tác.

3. **Hiệu Ứng Băng Giá & Ông Già Noel Cầm Túi Quà Nhảy Kiểu Mario (`src/components/SearchSanta.tsx`)**:
   - Phủ viền băng xanh lam, lớp sương sáng, dãy nhũ băng SVG (`.search-frost__icicles`) và 2 tia sáng băng lấp lánh dọc mép trên ô input (`pointer-events: none`).
   - Ngay khi ô input mở rộng hoàn toàn, hiển thị **Ông già Noel chibi SVG 60fps vác túi quà căng phồng** (có hộp quà xanh/vàng nhô ra, chân tay vung đảo pha, túi quà nhún, quả bông mũ rung) chạy tuần tra qua lại trên mép trên ô tìm kiếm và tự quay đầu ở 2 đầu mút.
   - **Tương tác click nhảy Mario**: Khi người dùng bấm vào ông già Noel, nhân vật lập tức bật cao `-50px` theo quỹ đạo parabol có độ nhún tiếp đất, giơ nắm đấm lên trời & co chân kiểu Super Mario, bắn ngôi sao vàng `★` bay lên từ đầu kèm âm thanh nhảy chiptune nhẹ bằng Web Audio API (tôn trọng trạng thái tắt tiếng).

4. **Bộ Lọc Thể Loại Có Icon (PC) & Combobox Kính Mờ (Mobile)**:
   - Bỏ checkbox `"Mới bắt đầu cũng được"`.
   - **Trên PC & iPad (`> 720px`)**: Hàng 6 nút lọc căn giữa cân xứng dưới ô tìm kiếm (`Tất cả`, `Học thuật`, `Nghệ thuật`, `Thể thao`, `Tình nguyện`, `Kỹ năng`), mỗi nút có biểu tượng SVG tượng trưng phối màu riêng cho Dark/Light Mode.
   - **Trên Mobile (`<= 720px`)**: Gom thành **1 nút Combobox kính mờ** (`Thể loại: Tất cả`), bấm vào xổ ra menu kính mờ **dạng lưới 2 cột** (`z-index: 60` nổi hẳn trên thanh Dock dưới) hiển thị đủ 6 thể loại kèm icon và số lượng CLB từng nhóm.

5. **Danh Sách Thẻ Kính CLB & Phân Trang 10 CLB (`src/components/ClubRow.tsx`)**:
   - Phân trang cố định `pageSize={10}` trên cả `/` và `/clb`, đồng bộ tham số `?q=`, `?loai=`, `?trang=` lên URL mà không cuộn giật trang.
   - Từng hàng CLB (`.club-row`) là thẻ kính mờ Liquid Glass tách khối rõ ràng trên nền vở ô ly, logo `.webp` nền trong suốt chạy vòng LED theo màu CLB ở Dark Mode, rê chuột nhấc nhẹ và sáng viền màu CLB. 4 CLB đầu tiên dùng `loading="eager"` + `fetchPriority="high"`.
```
