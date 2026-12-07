import { z } from "zod";
import { contrastRatio, meetsWhiteTextAA } from "./contrast";

export const categoryEnum = z.enum([
  "hoc-thuat",
  "nghe-thuat",
  "the-thao",
  "tinh-nguyen",
  "ky-nang",
]);

export const registerTypeEnum = z.enum([
  "fanpage",
  "zalo",
  "form",
  "email",
  "portal",
]);

export const clubSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug phải là chữ thường không dấu, nối bằng dấu gạch ngang"),
  name: z.string().min(2),
  image: z
    .string()
    .regex(/^\/clubs\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/, "Đường dẫn ảnh phải nằm trong /clubs/")
    .optional(),
  banners: z
    .array(
      z
        .string()
        .regex(/^\/banners\/[a-z0-9-]+\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/, "Đường dẫn banner phải nằm trong /banners/<slug>/")
    )
    .optional(),
  foundedDate: z.string().min(2).optional(),
  leader: z.string().min(2).optional(),
  motto: z.string().min(2).optional(),
  slogan: z.string().min(2).optional(),
  joinConditions: z.array(z.string().min(3)).optional(),
  tagline: z.string().min(6).max(80),
  about: z.string().min(20),
  category: z.array(categoryEnum).min(1),
  tags: z.array(z.string().min(1)).min(2),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Màu phải là mã hex 6 ký tự (#RRGGBB)")
    .refine(
      (hex) => meetsWhiteTextAA(hex),
      (hex) => ({
        message: `Màu ${hex} có độ tương phản ${contrastRatio(hex, "#FFFFFF").toFixed(2)}:1 với chữ trắng (cần >= 4.5:1 theo WCAG 2.2 AA).`,
      })
    ),
  beginnerFriendly: z.boolean(),
  isNew: z.boolean().optional(),
  timeCommitment: z.enum(["it", "vua", "nhieu"]),
  schedule: z.string().min(2),
  location: z.string().min(2),
  fee: z.string().min(2),
  requirements: z.string().min(2),
  suitableFor: z.array(z.string().min(4)).min(2),
  toPrepare: z.array(z.string().min(4)).min(2),
  activities: z
    .array(
      z.object({
        title: z.string().min(3),
        note: z.string().optional(),
      })
    )
    .min(2)
    .max(10),
  faq: z
    .array(
      z.object({
        q: z.string().min(5),
        a: z.string().min(5),
      })
    )
    .min(2),
  register: z.object({
    type: registerTypeEnum,
    url: z.string().url().or(z.string().startsWith("mailto:")),
    ctaLabel: z.string().optional(),
    note: z.string().optional(),
  }),
  related: z.array(z.string()).max(3),
  sourceNote: z.string().optional(),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export type Club = z.infer<typeof clubSchema>;
