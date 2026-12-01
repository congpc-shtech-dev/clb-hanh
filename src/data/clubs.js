import { CATEGORIES } from "./categories";
import { normalizeText } from "../utils/normalizeText";

const FB = "https://www.facebook.com/";
const TT = "https://tuoitredhsp.ued.udn.vn/";

const RAW_CLUBS = [
  { name: "CLB Địa lý – Môi trường", category: "hoc", link: `${FB}clbdialy.moitruong.danang` },
  { name: "CLB Du lịch", category: "hoc", link: `${FB}CLBTCUED` },
  { name: "CLB Lịch sử – Văn hóa", category: "hoc", link: `${FB}CLBLichsuvanhoa2018` },
  { name: "CLB Tiếng Anh ECEC", category: "hoc", link: `${FB}ecec.ued` },
  { name: "CLB Văn học UED", category: "hoc", link: `${FB}clbvanhocdhspdn` },
  { name: "CLB Sách và Tuổi trẻ UED", category: "hoc", link: `${FB}clbsachvatuoitreued/` },
  { name: "CLB Nghiệp vụ sư phạm", category: "hoc", link: `${FB}profile.php?id=100067034421597` },
  { name: "CLB Tuyên truyền pháp luật UED", category: "hoc", link: `${FB}profile.php?id=61571619064294` },
  { name: "CLB Khởi nghiệp, Đổi mới sáng tạo UED", category: "hoc" },
  {
    name: "CLB Khoa học Tự nhiên",
    category: "hoc",
    isNew: true,
    note: "Thuộc Hội Sinh viên Trường.",
    link: `${TT}quyet-dinh-thanh-lap-cau-lac-bo-khoa-hoc-tu-nhien-thuoc-hoi-sinh-vien-truong-dai-hoc-su-pham-dai-hoc-da-nang/`,
    linkText: "Xem quyết định",
  },

  { name: "CLB Viết chữ đẹp", category: "ky", link: `${FB}CLBVietchudep` },
  { name: "CLB DKS", category: "ky", link: `${FB}clbdks` },
  { name: "CLB Kỹ năng Những người bạn của thành công", category: "ky", link: `${FB}CLBFSC` },
  { name: "CLB Sinh viên 5 Tốt", category: "ky", link: `${FB}profile.php?id=100063713072226` },
  { name: "Đội Tự quản Ký túc xá", category: "ky", link: `${FB}profile.php?id=100087727762375` },

  { name: "Đội Công tác xã hội", category: "tn", link: `${FB}ctxhsuphamdanang` },
  {
    name: "Nhóm Hand In Hand",
    category: "tn",
    note: "Trực thuộc Hội Sinh viên Trường.",
    link: `${FB}NhomHandInHand3T`,
  },
  { name: "Đội Sinh viên Tình nguyện Quốc tế UED", category: "tn", link: `${FB}profile.php?id=61569758108416` },
  {
    name: "Đội sinh viên tình nguyện hỗ trợ người dân tiếp cận dịch vụ số",
    category: "tn",
    isNew: true,
    note: "Thành lập theo quyết định của Đoàn Trường, tháng 9/2026.",
    link: `${TT}quyet-dinh-v-v-thanh-lap-doi-sinh-vien-tinh-nguyen-ho-tro-nguoi-dan-tiep-can-su-dung-hieu-qua-cac-nen-tang-dich-vu-so/`,
    linkText: "Xem quyết định",
  },

  { name: "CLB Guitar Sư phạm Đà Nẵng", category: "nt", link: `${FB}clbguitarued` },
  {
    name: "CLB DIW",
    category: "nt",
    note: "Xếp vào nghệ thuật theo tên fanpage (Dance club).",
    link: `${FB}Danceclubdhspdn.203`,
  },

  { name: "CLB Vovinam UED", category: "tt", link: `${FB}profile.php?id=100090238250506` },
  { name: "CLB Võ thuật cổ truyền UED", category: "tt", link: `${FB}VOTHUATDAIHOCSUPHAMDAIHOCDANANG` },
  { name: "CLB Bóng đá Nữ UED", category: "tt", link: `${FB}profile.php?id=100088509788763` },
  { name: "CLB Bóng chuyền UED", category: "tt", link: `${FB}UEDVolleyball` },
  { name: "CLB Cầu lông UED", category: "tt", link: `${FB}profile.php?id=100083356621809` },
  { name: "CLB Cờ vua – UED Chess Club", category: "tt", link: `${FB}covuadhspdn` },
  { name: "CLB Aerobic Shine Your Life", category: "tt", link: `${FB}clbaerobicsylspdn` },
  { name: "CLB Thể thao điện tử UED", category: "tt", link: `${FB}uedesports` },
  { name: "CLB Trọng tài UED", category: "tt" },
  {
    name: "CLB Karate-Do",
    category: "tt",
    isNew: true,
    note: "Thuộc Hội Sinh viên Trường.",
    link: `${TT}quyet-dinh-thanh-lap-cau-lac-bo-karate-do-thuoc-hoi-sinh-vien-truong-dai-hoc-su-pham-dai-hoc-da-nang/`,
    linkText: "Xem quyết định",
  },
];

export const CLUBS = RAW_CLUBS.map((club, index) => ({
  ...club,
  id: String(index),
  searchKey: normalizeText(`${club.name} ${CATEGORIES[club.category].label}`),
}));
