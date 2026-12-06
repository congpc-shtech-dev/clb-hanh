export const SITE = {
  name: "CLB & đội nhóm UED",
  fullName: "CLB & đội nhóm ĐH Sư phạm Đà Nẵng",
  school: "Trường Đại học Sư phạm – Đại học Đà Nẵng",
  description:
    "Cổng thông tin tổng hợp các câu lạc bộ, đội, nhóm sinh viên ĐH Sư phạm – ĐH Đà Nẵng. Tìm CLB hợp sở thích, xem điều kiện và mở đúng kênh đăng ký chính thức.",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://clb-ued.vercel.app",
  reportEmail: "vpdtndhsp@gmail.com",
  feedbackFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScdoG5OgZvQonMN1RQtc1wJDi3a6MrR0190oPpuToyqzUdWNQ/viewform",
  lastSyncedLabel: "18/03/2026",
} as const;

export type CategorySlug =
  | "hoc-thuat"
  | "nghe-thuat"
  | "the-thao"
  | "tinh-nguyen"
  | "ky-nang";

export const CATEGORY_LIST: ReadonlyArray<{ slug: CategorySlug; label: string }> = [
  { slug: "hoc-thuat", label: "Học thuật" },
  { slug: "nghe-thuat", label: "Nghệ thuật" },
  { slug: "the-thao", label: "Thể thao" },
  { slug: "tinh-nguyen", label: "Tình nguyện" },
  { slug: "ky-nang", label: "Kỹ năng" },
];

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  "hoc-thuat": "Học thuật",
  "nghe-thuat": "Nghệ thuật",
  "the-thao": "Thể thao",
  "tinh-nguyen": "Tình nguyện",
  "ky-nang": "Kỹ năng",
};

export const TIME_COMMITMENT_LABELS = {
  it: "Ít (1–2 giờ/tuần)",
  vua: "Vừa (2–4 giờ/tuần)",
  nhieu: "Nhiều (từ 4 giờ/tuần)",
} as const;

export const REGISTER_CTA_LABELS = {
  fanpage: "Đăng ký qua Fanpage",
  zalo: "Đăng ký qua Zalo",
  form: "Đăng ký qua Google Form",
  email: "Liên hệ qua Email",
  portal: "Xem thông tin trên Tuổi trẻ UED",
} as const;

export const OFFICIAL_CONTACTS = [
  {
    title: "Đoàn Thanh niên – Hội Sinh viên UED",
    details: [
      {
        label: "Địa chỉ",
        value:
          "Tầng 1, Tòa nhà Đoàn Kết, 459 Tôn Đức Thắng, Hòa Khánh Nam, Liên Chiểu, Đà Nẵng",
      },
      { label: "Email", value: "vpdtndhsp@gmail.com", href: "mailto:vpdtndhsp@gmail.com" },
      { label: "Điện thoại", value: "0236 3841323", href: "tel:02363841323" },
    ],
    links: [
      { label: "Cổng thông tin Tuổi trẻ UED", href: "https://tuoitredhsp.ued.udn.vn" },
      { label: "Fanpage Tuổi trẻ UED", href: "https://www.facebook.com/doandhspdn" },
    ],
  },
  {
    title: "Phòng Công tác sinh viên",
    details: [
      { label: "Địa chỉ", value: "Phòng 102, Tòa nhà Khai Trí" },
      {
        label: "Email",
        value: "phongqlnh-tv@ued.udn.vn",
        href: "mailto:phongqlnh-tv@ued.udn.vn",
      },
      { label: "Điện thoại", value: "0236 3841323 (line 116)", href: "tel:02363841323" },
    ],
    links: [
      { label: "Trang Người học UED", href: "https://ued.udn.vn/nguoi-hoc-new/" },
    ],
  },
] as const;

export function buildReportMailto(clubName?: string, clubPath?: string): string {
  const subject = clubName
    ? `[Báo thông tin chưa đúng] ${clubName}`
    : "[Báo thông tin chưa đúng] Website CLB & đội nhóm UED";
  const bodyLines = [
    "Xin chào ban quản trị trang CLB & đội nhóm UED,",
    "",
    clubName ? `CLB cần điều chỉnh: ${clubName}` : "Trang cần điều chỉnh:",
    clubPath ? `Đường dẫn: ${SITE.baseUrl}${clubPath}` : "",
    "Nội dung cần cập nhật:",
    "",
  ].filter(Boolean);
  return `mailto:${SITE.reportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}
