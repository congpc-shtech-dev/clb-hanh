import type { ComponentType } from "react";
import type { MotionProps } from "./types";
import { MotionAerobic } from "./MotionAerobic";
import { MotionBongChuyen } from "./MotionBongChuyen";
import { MotionBongDa } from "./MotionBongDa";
import { MotionCauLong } from "./MotionCauLong";
import { MotionCoVua } from "./MotionCoVua";
import { MotionDiaLy } from "./MotionDiaLy";
import { MotionDichVuSo } from "./MotionDichVuSo";
import { MotionDiw } from "./MotionDiw";
import { MotionDks } from "./MotionDks";
import { MotionDuLich } from "./MotionDuLich";
import { MotionEnglish } from "./MotionEnglish";
import { MotionEsports } from "./MotionEsports";
import { MotionFsc } from "./MotionFsc";
import { MotionGuitar } from "./MotionGuitar";
import { MotionHandInHand } from "./MotionHandInHand";
import { MotionKarate } from "./MotionKarate";
import { MotionKhoaHoc } from "./MotionKhoaHoc";
import { MotionKhoiNghiep } from "./MotionKhoiNghiep";
import { MotionLichSu } from "./MotionLichSu";
import { MotionPhapLuat } from "./MotionPhapLuat";
import { MotionQuocTe } from "./MotionQuocTe";
import { MotionSach } from "./MotionSach";
import { MotionSinhVien5Tot } from "./MotionSinhVien5Tot";
import { MotionSuPham } from "./MotionSuPham";
import { MotionTinhNguyen } from "./MotionTinhNguyen";
import { MotionTrongTai } from "./MotionTrongTai";
import { MotionTuQuanKtx } from "./MotionTuQuanKtx";
import { MotionVanHoc } from "./MotionVanHoc";
import { MotionVietChuDep } from "./MotionVietChuDep";
import { MotionVoCoTruyen } from "./MotionVoCoTruyen";
import { MotionVovinam } from "./MotionVovinam";

export const motionRegistry: Record<string, ComponentType<MotionProps>> = {
  "clb-dia-ly-moi-truong": MotionDiaLy,
  "clb-du-lich": MotionDuLich,
  "clb-lich-su-van-hoa": MotionLichSu,
  "clb-tieng-anh-ecec": MotionEnglish,
  "clb-van-hoc-ued": MotionVanHoc,
  "clb-sach-va-tuoi-tre-ued": MotionSach,
  "clb-nghiep-vu-su-pham": MotionSuPham,
  "clb-tuyen-truyen-phap-luat-ued": MotionPhapLuat,
  "clb-khoi-nghiep-doi-moi-sang-tao-ued": MotionKhoiNghiep,
  "clb-khoa-hoc-tu-nhien": MotionKhoaHoc,
  "clb-viet-chu-dep": MotionVietChuDep,
  "clb-dks": MotionDks,
  "clb-ky-nang-fsc": MotionFsc,
  "clb-sinh-vien-5-tot": MotionSinhVien5Tot,
  "doi-tu-quan-ky-tuc-xa": MotionTuQuanKtx,
  "doi-cong-tac-xa-hoi": MotionTinhNguyen,
  "nhom-hand-in-hand": MotionHandInHand,
  "doi-sinh-vien-tinh-nguyen-quoc-te-ued": MotionQuocTe,
  "doi-svtn-ho-tro-dich-vu-so": MotionDichVuSo,
  "clb-guitar-su-pham-da-nang": MotionGuitar,
  "clb-diw": MotionDiw,
  "clb-vovinam-ued": MotionVovinam,
  "clb-vo-thuat-co-truyen-ued": MotionVoCoTruyen,
  "clb-bong-da-nu-ued": MotionBongDa,
  "clb-bong-chuyen-ued": MotionBongChuyen,
  "clb-cau-long-ued": MotionCauLong,
  "clb-co-vua-ued": MotionCoVua,
  "clb-aerobic-shine-your-life": MotionAerobic,
  "clb-the-thao-dien-tu-ued": MotionEsports,
  "clb-trong-tai-ued": MotionTrongTai,
  "clb-karate-do": MotionKarate,
};

export function renderClubMotion(slug: string, props: MotionProps) {
  const Component = motionRegistry[slug] ?? MotionEnglish;
  return <Component {...props} />;
}
