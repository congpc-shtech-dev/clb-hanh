import type { Club } from "@/lib/club-schema";
import { REGISTER_CTA_LABELS } from "@/lib/site";

interface RegisterStepsProps {
  club?: Club;
}

export function RegisterSteps({ club }: RegisterStepsProps) {
  const channelLabel = club
    ? club.register.ctaLabel || REGISTER_CTA_LABELS[club.register.type]
    : "Kênh chính thức của CLB";

  const steps = club
    ? [
        {
          title: "Đọc kỹ điều kiện và chuẩn bị",
          description:
            "Xem phần “Phù hợp với ai”, “Cần chuẩn bị gì” và lịch sinh hoạt ở trên để chắc chắn hợp với lịch học của bạn.",
        },
        {
          title: `Mở kênh chính thức (${channelLabel})`,
          description:
            club.register.note ||
            "Mở trực tiếp đường dẫn chính thức của CLB để đọc bài ghim tuyển thành viên gần nhất.",
        },
        {
          title: "Xác nhận trực tiếp với CLB",
          description:
            "Nhắn tin hỏi lịch sinh hoạt học kỳ hiện tại, địa điểm và các khoản đóng góp (nếu có) trước khi đăng ký.",
        },
      ]
    : [
        {
          title: "Chọn CLB hợp sở thích",
          description:
            "Tìm theo tên, lọc theo lĩnh vực hoặc làm bài gợi ý 1 phút để chọn ra 1–3 CLB bạn muốn thử.",
        },
        {
          title: "Đọc kỹ điều kiện",
          description:
            "Mở trang riêng của từng CLB để xem mô tả, người phù hợp, đồ cần chuẩn bị và câu hỏi thường gặp.",
        },
        {
          title: "Liên hệ kênh chính thức",
          description:
            "Nhấn nút đăng ký để chuyển thẳng sang Fanpage, website Tuổi trẻ UED hoặc liên hệ Đoàn – Hội. Trang này không thu thập thông tin của bạn.",
        },
      ];

  return (
    <ol className="steps-grid">
      {steps.map((step, index) => (
        <li key={step.title} className="step-item">
          <span className="step-item__num" aria-hidden="true">
            {index + 1}
          </span>
          <h3 className="step-item__title">{step.title}</h3>
          <p className="step-item__desc">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
