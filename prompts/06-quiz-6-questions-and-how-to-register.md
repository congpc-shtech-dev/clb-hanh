# 06 — Trang Gợi Ý CLB 6 Câu Hỏi & Trang Cách Đăng Ký

```text
Hãy xây dựng hoàn chỉnh trang Gợi ý CLB trong 1 phút (`/goi-y`) theo đúng bộ 6 câu hỏi chuyên sâu và trang Hướng dẫn đăng ký (`/cach-dang-ky`) với toàn bộ nội dung bọc khung kính mờ:

1. **Trang Gợi Ý CLB 6 Câu Hỏi (`src/app/goi-y/page.tsx`, `src/components/Quiz.tsx`)**:
   - Bố cục 2 cột cân đối trên PC (`.page-split--quiz`):
     - Cột trái (sticky): Tiêu đề in hoa `GỢI Ý CLB` / `TRONG 1 PHÚT`, mô tả ngắn gọn và hộp tóm tắt `.aside-facts.glass-card` gồm 2 dòng (`Phạm vi đối chiếu: 30 CLB, đội, nhóm UED` & `Thời lượng: 6 câu hỏi ngắn (~1 phút)`). **Tuyệt đối không hiển thị các câu chú thích kỹ thuật** như *"chạy trên trình duyệt / không lưu lại đáp án / quyền riêng tư"*.
     - Cột phải: Thẻ kính `.quiz-box.glass-card` chứa thanh tiến trình (`Câu X / 6`, phần trăm `XX%`), tiêu đề câu hỏi, quy tắc chọn đáp án và lưới lựa chọn (2 cột gọn trên Desktop/iPad khi câu có `>= 6` đáp án, 1 cột trên Mobile). Tắt nested `backdrop-filter` cho `.quiz-option` bên trong `.quiz-box.glass-card` để tránh nháy GPU.
   - **Nội dung chính xác 6 câu hỏi & quy tắc chọn**:
     1. *1. Bạn quan tâm nhất đến lĩnh vực nào?* — Chọn nhiều đáp án (9 lựa chọn: Tình nguyện – Thiện nguyện – Cộng đồng; Thể thao – Rèn luyện thể chất; Âm nhạc – Nghệ thuật – Biểu diễn; Truyền thông – Nhiếp ảnh – Thiết kế; Ngoại ngữ – Giao lưu văn hóa; Học thuật – Nghiên cứu khoa học; Kỹ năng – Tổ chức sự kiện – Điều hành; Công nghệ – Sáng tạo – Khởi nghiệp; Sở thích khác).
     2. *2. Bạn muốn phát triển kỹ năng nào?* — Chọn tối đa 2 đáp án (8 lựa chọn, tự hiện `(Đã chọn X/2)` và khóa mờ ô chưa chọn khi đủ 2).
     3. *3. Bạn thích hình thức hoạt động nào?* — Chọn tối đa 2 đáp án (7 lựa chọn).
     4. *4. Bạn muốn đảm nhận vai trò nào?* — Chọn tối đa 2 đáp án (7 lựa chọn).
     5. *5. Điều gì khiến bạn muốn tham gia CLB?* — Chọn một đáp án quan trọng nhất (6 lựa chọn, icon radio tròn).
     6. *6. Bạn có thể dành thời gian cho CLB như thế nào?* — Chọn một đáp án (4 lựa chọn, icon radio tròn).
   - **Màn hình kết quả 5 phần bọc khung kính (Output trả về)**:
     1. **Nhóm lĩnh vực phù hợp** (`.quiz-result-hero.glass-card`): Tên nhóm lĩnh vực + badge phân loại tương ứng.
     2. **Top 3 CLB đề xuất** (3 thẻ `.quiz-rec-card.glass-card` đánh số `Đề xuất #1`–`#3`), lấy trực tiếp từ 30 CLB thật của trường.
     3. **Lý do phù hợp** (`.quiz-rec-card__reason`): Giải thích cụ thể bám theo đúng các đáp án người dùng đã chọn.
     4. **Thông tin CLB ngay trên thẻ**: Logo `.webp` kèm vòng LED, Giới thiệu (`about`), Hoạt động tiêu biểu (`activities`), Lịch sinh hoạt (`schedule`), Cách đăng ký + nút mở thẳng Fanpage và nút `Xem chi tiết CLB`.
     5. **Khám phá thêm**: Danh sách thêm các CLB thuộc nhóm lĩnh vực gần nhất hiển thị bằng thẻ kính `.club-row`, kèm nút `← Sửa câu cuối`, `Làm lại bài gợi ý`, `Xem tất cả CLB`.

2. **Trang Cách Đăng Ký (`src/app/cach-dang-ky/page.tsx`, `src/components/RegisterSteps.tsx`)**:
   - Hero 2 cột cân đối (`.page-split--hero`): Tiêu đề in hoa `CÁCH ĐĂNG KÝ` / `THAM GIA CLB` + đoạn dẫn ngắn.
   - Bọc khung kính mờ đồng bộ cho toàn bộ 7 khối nội dung để chữ nổi bật rõ ràng trên nền vở ô ly:
     - **3 ô Quy trình chung 3 bước (`.step-item`)**: Lưới 3 cột trên Desktop, 2 + 1 trên iPad dọc, 1 cột trên Mobile.
     - **2 ô thông tin 2 cột (`.glass-card`)**: *Các loại kênh đăng ký chính thức* & *Lưu ý an toàn cho sinh viên mới*.
     - **2 ô liên hệ chính thức (`.contact-block`)**: *Đoàn Thanh niên – Hội Sinh viên UED* & *Phòng Công tác sinh viên*.
   - Không hiển thị các khung cảnh báo quyền riêng tư dài dòng hay 3 nút điều hướng thừa ở đáy trang.
```
