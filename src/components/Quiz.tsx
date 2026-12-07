"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { ClubQuizItem } from "@/lib/clubs";
import { CATEGORY_LABELS, REGISTER_CTA_LABELS, type CategorySlug } from "@/lib/site";
import { ClubRow } from "./ClubRow";

interface QuizProps {
  clubs: ClubQuizItem[];
}

interface QuizOption {
  id: string;
  label: string;
  categories?: CategorySlug[];
  tags?: string[];
  slugs?: string[];
  times?: Array<"it" | "vua" | "nhieu">;
  beginnerBoost?: boolean;
  reason: string;
  fieldLabel?: string;
}

interface QuizQuestion {
  id: string;
  prompt: string;
  ruleLabel: string;
  maxSelect: number; // Infinity for multi-select unlimited
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: "field",
    prompt: "1. Bạn quan tâm nhất đến lĩnh vực nào?",
    ruleLabel: "Có thể chọn nhiều đáp án.",
    maxSelect: Number.POSITIVE_INFINITY,
    options: [
      {
        id: "f-volunteer",
        label: "Tình nguyện – Thiện nguyện – Cộng đồng",
        fieldLabel: "Tình nguyện – Cộng đồng",
        categories: ["tinh-nguyen"],
        tags: ["cong-dong", "cong-hien"],
        slugs: [
          "nhom-hand-in-hand",
          "doi-cong-tac-xa-hoi",
          "doi-sinh-vien-tinh-nguyen-quoc-te-ued",
          "doi-tu-quan-ky-tuc-xa",
          "clb-dia-ly-moi-truong",
        ],
        reason: "đúng nhóm lĩnh vực Tình nguyện – Cộng đồng bạn quan tâm",
      },
      {
        id: "f-sport",
        label: "Thể thao – Rèn luyện thể chất",
        fieldLabel: "Thể thao – Rèn luyện thể chất",
        categories: ["the-thao"],
        tags: ["van-dong", "ren-the-luc"],
        reason: "đúng nhóm Thể thao – Rèn luyện thể chất bạn chọn",
      },
      {
        id: "f-art",
        label: "Âm nhạc – Nghệ thuật – Biểu diễn",
        fieldLabel: "Âm nhạc – Nghệ thuật – Biểu diễn",
        categories: ["nghe-thuat"],
        tags: ["nghe-thuat", "sang-tao"],
        slugs: ["clb-guitar-su-pham-da-nang", "clb-diw", "clb-aerobic-shine-your-life", "clb-van-hoc-ued"],
        reason: "phù hợp với đam mê Âm nhạc – Nghệ thuật – Biểu diễn",
      },
      {
        id: "f-media",
        label: "Truyền thông – Nhiếp ảnh – Thiết kế",
        fieldLabel: "Truyền thông – Sáng tạo nội dung",
        categories: ["ky-nang", "nghe-thuat"],
        tags: ["sang-tao", "giao-tiep"],
        slugs: [
          "clb-van-hoc-ued",
          "clb-khoi-nghiep-doi-moi-sang-tao-ued",
          "clb-tuyen-truyen-phap-luat-ued",
          "clb-dks",
          "clb-diw",
        ],
        reason: "có đất cho mảng truyền thông, nội dung và sáng tạo hình ảnh",
      },
      {
        id: "f-language",
        label: "Ngoại ngữ – Giao lưu văn hóa",
        fieldLabel: "Ngoại ngữ – Giao lưu văn hóa",
        categories: ["hoc-thuat", "tinh-nguyen"],
        tags: ["giao-tiep", "hoc-hoi", "mo-rong-quan-he"],
        slugs: [
          "clb-tieng-anh-ecec",
          "doi-sinh-vien-tinh-nguyen-quoc-te-ued",
          "clb-du-lich",
          "clb-lich-su-van-hoa",
        ],
        reason: "gắn trực tiếp với Ngoại ngữ và giao lưu văn hóa",
      },
      {
        id: "f-academic",
        label: "Học thuật – Nghiên cứu khoa học",
        fieldLabel: "Học thuật – Nghiên cứu khoa học",
        categories: ["hoc-thuat"],
        tags: ["hoc-hoi", "phat-trien-chuyen-mon"],
        slugs: [
          "clb-khoa-hoc-tu-nhien",
          "clb-nghiep-vu-su-pham",
          "clb-lich-su-van-hoa",
          "clb-dia-ly-moi-truong",
          "clb-van-hoc-ued",
          "clb-sach-va-tuoi-tre-ued",
          "clb-tuyen-truyen-phap-luat-ued",
        ],
        reason: "thuộc nhóm Học thuật – Nghiên cứu chuyên môn bạn chọn",
      },
      {
        id: "f-skill",
        label: "Kỹ năng – Tổ chức sự kiện – Điều hành",
        fieldLabel: "Kỹ năng – Tổ chức sự kiện",
        categories: ["ky-nang"],
        tags: ["luyen-ky-nang", "giao-tiep"],
        slugs: [
          "clb-dks",
          "clb-ky-nang-fsc",
          "clb-sinh-vien-5-tot",
          "doi-tu-quan-ky-tuc-xa",
          "clb-trong-tai-ued",
          "clb-du-lich",
        ],
        reason: "mạnh về rèn kỹ năng mềm, tổ chức sự kiện và điều hành",
      },
      {
        id: "f-tech",
        label: "Công nghệ – Sáng tạo – Khởi nghiệp",
        fieldLabel: "Công nghệ – Sáng tạo – Khởi nghiệp",
        categories: ["hoc-thuat", "ky-nang"],
        tags: ["cong-nghe", "sang-tao"],
        slugs: [
          "clb-khoi-nghiep-doi-moi-sang-tao-ued",
          "clb-the-thao-dien-tu-ued",
          "clb-khoa-hoc-tu-nhien",
        ],
        reason: "nổi bật về Công nghệ, tư duy sáng tạo và khởi nghiệp",
      },
      {
        id: "f-other",
        label: "Sở thích khác",
        fieldLabel: "Sở thích & Trải nghiệm đa dạng",
        tags: ["giai-tri", "ca-nhan"],
        slugs: [
          "clb-co-vua-ued",
          "clb-viet-chu-dep",
          "clb-sach-va-tuoi-tre-ued",
          "clb-du-lich",
          "clb-the-thao-dien-tu-ued",
        ],
        reason: "là CLB sở thích đặc thù dễ tham gia và trải nghiệm mới",
      },
    ],
  },
  {
    id: "skill",
    prompt: "2. Bạn muốn phát triển kỹ năng nào?",
    ruleLabel: "Chọn tối đa 2 đáp án.",
    maxSelect: 2,
    options: [
      {
        id: "s-comm",
        label: "Giao tiếp và thuyết trình",
        tags: ["giao-tiep", "luyen-ky-nang"],
        slugs: ["clb-tieng-anh-ecec", "clb-nghiep-vu-su-pham", "clb-dks", "clb-ky-nang-fsc", "clb-du-lich"],
        reason: "rèn luyện thường xuyên kỹ năng giao tiếp và thuyết trình",
      },
      {
        id: "s-lead",
        label: "Lãnh đạo và quản lý đội nhóm",
        categories: ["ky-nang"],
        tags: ["luyen-ky-nang", "nhom"],
        slugs: ["clb-dks", "clb-ky-nang-fsc", "doi-tu-quan-ky-tuc-xa", "clb-sinh-vien-5-tot"],
        reason: "tạo môi trường rèn khả năng dẫn dắt và quản lý đội nhóm",
      },
      {
        id: "s-event",
        label: "Tổ chức và điều hành hoạt động",
        categories: ["ky-nang", "tinh-nguyen"],
        tags: ["luyen-ky-nang", "nhom"],
        slugs: ["clb-dks", "doi-cong-tac-xa-hoi", "clb-trong-tai-ued", "clb-du-lich", "nhom-hand-in-hand"],
        reason: "thường xuyên đứng ra tổ chức và điều hành hoạt động thực tế",
      },
      {
        id: "s-content",
        label: "Truyền thông và sáng tạo nội dung",
        tags: ["sang-tao", "giao-tiep"],
        slugs: ["clb-van-hoc-ued", "clb-khoi-nghiep-doi-moi-sang-tao-ued", "clb-tuyen-truyen-phap-luat-ued", "clb-diw"],
        reason: "giúp phát triển khả năng sáng tạo nội dung và truyền thông",
      },
      {
        id: "s-talent",
        label: "Năng khiếu và chuyên môn",
        categories: ["nghe-thuat", "the-thao", "hoc-thuat"],
        tags: ["phat-trien-chuyen-mon", "nghe-thuat", "van-dong"],
        reason: "tập trung trau dồi năng khiếu và chuyên môn sâu",
      },
      {
        id: "s-intl",
        label: "Ngoại ngữ và giao tiếp quốc tế",
        tags: ["giao-tiep", "hoc-hoi"],
        slugs: ["clb-tieng-anh-ecec", "doi-sinh-vien-tinh-nguyen-quoc-te-ued", "clb-du-lich"],
        reason: "có môi trường thực hành ngoại ngữ và giao lưu quốc tế",
      },
      {
        id: "s-team",
        label: "Làm việc nhóm và kết nối cộng đồng",
        categories: ["tinh-nguyen"],
        tags: ["cong-dong", "mo-rong-quan-he", "nhom"],
        reason: "đề cao tinh thần làm việc nhóm và gắn kết cộng đồng",
      },
      {
        id: "s-research",
        label: "Nghiên cứu và tư duy sáng tạo",
        categories: ["hoc-thuat"],
        tags: ["hoc-hoi", "sang-tao", "cong-nghe", "phat-trien-chuyen-mon"],
        slugs: ["clb-khoa-hoc-tu-nhien", "clb-khoi-nghiep-doi-moi-sang-tao-ued", "clb-lich-su-van-hoa", "clb-dia-ly-moi-truong"],
        reason: "khuyến khích nghiên cứu học thuật và tư duy sáng tạo",
      },
    ],
  },
  {
    id: "format",
    prompt: "3. Bạn thích hình thức hoạt động nào?",
    ruleLabel: "Chọn tối đa 2 đáp án.",
    maxSelect: 2,
    options: [
      {
        id: "a-regular",
        label: "Sinh hoạt, học tập định kỳ",
        categories: ["hoc-thuat"],
        tags: ["hoc-hoi", "phat-trien-chuyen-mon"],
        reason: "có lịch sinh hoạt và học tập định kỳ rõ ràng",
      },
      {
        id: "a-field",
        label: "Đi thực tế, tình nguyện",
        categories: ["tinh-nguyen"],
        tags: ["cong-dong", "cong-hien"],
        slugs: ["nhom-hand-in-hand", "doi-cong-tac-xa-hoi", "clb-dia-ly-moi-truong", "clb-du-lich"],
        reason: "có nhiều chuyến đi thực tế và chương trình tình nguyện",
      },
      {
        id: "a-compete",
        label: "Tập luyện và tham gia thi đấu",
        categories: ["the-thao"],
        tags: ["van-dong", "ren-the-luc"],
        slugs: ["clb-bong-chuyen-ued", "clb-bong-da-nu-ued", "clb-cau-long-ued", "clb-karate-do", "clb-vovinam-ued", "clb-vo-thuat-co-truyen-ued", "clb-co-vua-ued", "clb-the-thao-dien-tu-ued"],
        reason: "tập luyện đều đặn và tham gia giao hữu, thi đấu",
      },
      {
        id: "a-perform",
        label: "Biểu diễn, hội diễn, giao lưu",
        categories: ["nghe-thuat"],
        tags: ["nghe-thuat", "giai-tri"],
        slugs: ["clb-diw", "clb-guitar-su-pham-da-nang", "clb-aerobic-shine-your-life"],
        reason: "thường xuyên biểu diễn sân khấu và tham gia hội diễn",
      },
      {
        id: "a-event",
        label: "Tổ chức sự kiện, chương trình",
        categories: ["ky-nang"],
        tags: ["luyen-ky-nang", "nhom"],
        slugs: ["clb-dks", "clb-ky-nang-fsc", "doi-cong-tac-xa-hoi", "clb-trong-tai-ued"],
        reason: "giàu trải nghiệm tổ chức sự kiện và điều phối chương trình",
      },
      {
        id: "a-project",
        label: "Thực hiện dự án, cuộc thi, sản phẩm sáng tạo",
        tags: ["sang-tao", "cong-nghe", "phat-trien-chuyen-mon"],
        slugs: ["clb-khoi-nghiep-doi-moi-sang-tao-ued", "clb-khoa-hoc-tu-nhien", "clb-nghiep-vu-su-pham", "clb-van-hoc-ued", "clb-viet-chu-dep"],
        reason: "tập trung làm dự án, tham gia cuộc thi và tạo sản phẩm thực tế",
      },
      {
        id: "a-connect",
        label: "Giao lưu, kết nối sinh viên",
        tags: ["mo-rong-quan-he", "giao-tiep", "giai-tri"],
        reason: "không khí cởi mở, dễ giao lưu và kết nối bạn mới",
      },
    ],
  },
  {
    id: "role",
    prompt: "4. Bạn muốn đảm nhận vai trò nào?",
    ruleLabel: "Chọn tối đa 2 đáp án.",
    maxSelect: 2,
    options: [
      {
        id: "r-member",
        label: "Thành viên trực tiếp tham gia hoạt động",
        tags: ["giai-tri", "van-dong", "nghe-thuat", "hoc-hoi"],
        reason: "phù hợp để tham gia trực tiếp các buổi sinh hoạt ngay từ đầu",
      },
      {
        id: "r-org",
        label: "Ban tổ chức, điều hành chương trình",
        categories: ["ky-nang"],
        tags: ["luyen-ky-nang", "nhom"],
        slugs: ["clb-dks", "clb-ky-nang-fsc", "clb-sinh-vien-5-tot", "clb-trong-tai-ued", "doi-tu-quan-ky-tuc-xa"],
        reason: "có cơ hội tham gia ban tổ chức và điều hành chương trình",
      },
      {
        id: "r-media",
        label: "Truyền thông, thiết kế, kỹ thuật",
        tags: ["sang-tao", "cong-nghe"],
        slugs: ["clb-khoi-nghiep-doi-moi-sang-tao-ued", "clb-the-thao-dien-tu-ued", "clb-van-hoc-ued", "clb-tuyen-truyen-phap-luat-ued"],
        reason: "cần những thành viên phụ trách truyền thông, nội dung hoặc kỹ thuật",
      },
      {
        id: "r-logistics",
        label: "Hậu cần, hỗ trợ và chuẩn bị",
        categories: ["tinh-nguyen", "ky-nang"],
        tags: ["cong-dong", "cong-hien", "nhom"],
        slugs: ["doi-cong-tac-xa-hoi", "nhom-hand-in-hand", "doi-tu-quan-ky-tuc-xa"],
        reason: "cần sự tỉ mỉ của đội ngũ hậu cần và hỗ trợ chương trình",
      },
      {
        id: "r-pr",
        label: "Đối ngoại, kết nối và giao lưu",
        tags: ["giao-tiep", "mo-rong-quan-he"],
        slugs: ["doi-sinh-vien-tinh-nguyen-quoc-te-ued", "clb-tieng-anh-ecec", "clb-du-lich", "clb-ky-nang-fsc"],
        reason: "phát huy tốt vai trò đối ngoại, kết nối và giao lưu",
      },
      {
        id: "r-ideas",
        label: "Nghiên cứu, xây dựng ý tưởng",
        categories: ["hoc-thuat"],
        tags: ["hoc-hoi", "sang-tao", "phat-trien-chuyen-mon"],
        slugs: ["clb-khoi-nghiep-doi-moi-sang-tao-ued", "clb-khoa-hoc-tu-nhien", "clb-nghiep-vu-su-pham", "clb-sach-va-tuoi-tre-ued"],
        reason: "cần vai trò nghiên cứu, đóng góp và xây dựng ý tưởng mới",
      },
      {
        id: "r-multi",
        label: "Muốn trải nghiệm nhiều vị trí",
        tags: ["luyen-ky-nang", "mo-rong-quan-he", "nhom"],
        beginnerBoost: true,
        reason: "cho phép luân chuyển trải nghiệm nhiều vị trí khác nhau",
      },
    ],
  },
  {
    id: "motivation",
    prompt: "5. Điều gì khiến bạn muốn tham gia CLB?",
    ruleLabel: "Chọn một đáp án quan trọng nhất.",
    maxSelect: 1,
    options: [
      {
        id: "m-passion",
        label: "Theo đuổi đam mê và sở thích",
        categories: ["nghe-thuat", "the-thao"],
        tags: ["nghe-thuat", "giai-tri", "van-dong"],
        reason: "đúng mục tiêu theo đuổi đam mê và sở thích cá nhân",
      },
      {
        id: "m-skill",
        label: "Phát triển kỹ năng, tích lũy kinh nghiệm",
        categories: ["ky-nang", "hoc-thuat"],
        tags: ["luyen-ky-nang", "phat-trien-chuyen-mon"],
        reason: "giúp tích lũy kinh nghiệm và kỹ năng thiết thực cho tương lai",
      },
      {
        id: "m-friends",
        label: "Mở rộng mối quan hệ, kết bạn",
        tags: ["mo-rong-quan-he", "giao-tiep", "nhom"],
        reason: "môi trường thân thiện, dễ mở rộng vòng bạn bè liên khoa",
      },
      {
        id: "m-give",
        label: "Cống hiến và đóng góp cho cộng đồng",
        categories: ["tinh-nguyen"],
        tags: ["cong-hien", "cong-dong"],
        reason: "đáp ứng mong muốn cống hiến và tạo giá trị cho cộng đồng",
      },
      {
        id: "m-challenge",
        label: "Thử thách bản thân, khám phá khả năng mới",
        tags: ["sang-tao", "ren-the-luc", "luyen-ky-nang"],
        reason: "mang lại thử thách mới để bạn bứt phá và khám phá bản thân",
      },
      {
        id: "m-events",
        label: "Tham gia các hoạt động, cuộc thi và sự kiện",
        tags: ["nhom", "phat-trien-chuyen-mon", "giai-tri"],
        reason: "có nhiều sự kiện, giải đấu và hoạt động sôi nổi trong năm",
      },
    ],
  },
  {
    id: "time",
    prompt: "6. Bạn có thể dành thời gian cho CLB như thế nào?",
    ruleLabel: "Chọn một đáp án.",
    maxSelect: 1,
    options: [
      {
        id: "t-regular",
        label: "Thường xuyên, lâu dài",
        times: ["vua", "nhieu"],
        reason: "phù hợp với nhịp sinh hoạt đều đặn, gắn bó lâu dài",
      },
      {
        id: "t-event",
        label: "Theo từng chương trình, hoạt động",
        times: ["vua", "it"],
        tags: ["nhom"],
        reason: "dễ tham gia theo từng đợt chương trình và sự kiện cụ thể",
      },
      {
        id: "t-flex",
        label: "Linh hoạt theo lịch học cá nhân",
        times: ["it"],
        reason: "lịch sinh hoạt nhẹ nhàng, linh hoạt theo lịch học chính khóa",
      },
      {
        id: "t-explore",
        label: "Chưa xác định, muốn tìm hiểu trước",
        times: ["it"],
        beginnerBoost: true,
        reason: "thân thiện với người mới, dễ tìm hiểu trước khi gắn bó sâu",
      },
    ],
  },
];

export function Quiz({ clubs }: QuizProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const isComplete = step >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[step];

  const analysis = useMemo(() => {
    if (!isComplete) return null;

    const selectedByQuestion = QUESTIONS.map((q) => {
      const ids = answers[q.id] ?? [];
      return {
        question: q,
        options: q.options.filter((opt) => ids.includes(opt.id)),
      };
    });

    const scored = clubs.map((club) => {
      let score = 0;
      const reasons: string[] = [];

      const pushReason = (text: string) => {
        if (!reasons.includes(text)) {
          reasons.push(text);
        }
      };

      selectedByQuestion.forEach(({ question, options }) => {
        const isField = question.id === "field";
        const isSkillOrFormat = question.id === "skill" || question.id === "format";
        const isMotivation = question.id === "motivation";
        const isTime = question.id === "time";

        for (const opt of options) {
          let matched = false;

          if (opt.slugs?.includes(club.slug)) {
            score += isField ? 9 : isSkillOrFormat ? 4.5 : 3;
            matched = true;
          }

          if (opt.categories) {
            const catHits = opt.categories.filter((cat) => club.category.includes(cat)).length;
            if (catHits > 0) {
              score += isField ? catHits * 7 : isMotivation ? catHits * 3.5 : catHits * 2.5;
              matched = true;
            }
          }

          if (opt.tags) {
            const tagHits = opt.tags.filter((tag) => club.tags.includes(tag)).length;
            if (tagHits > 0) {
              score += isField ? tagHits * 2.5 : isSkillOrFormat ? tagHits * 2 : tagHits * 1.6;
              matched = true;
            }
          }

          if (opt.times && opt.times.includes(club.timeCommitment)) {
            score += isTime ? 2.5 : 1.5;
            matched = true;
          }

          if (opt.beginnerBoost && club.beginnerFriendly) {
            score += 1.2;
            matched = true;
          }

          if (matched) {
            pushReason(opt.reason);
          }
        }
      });

      if (club.beginnerFriendly) {
        score += 0.3;
      }

      const reasonSummary =
        reasons.length > 0
          ? `Phù hợp vì ${reasons.slice(0, 3).join("; ")}.`
          : "Phù hợp để sinh viên mới bắt đầu tìm hiểu và trải nghiệm thực tế.";

      return { club, score, reason: reasonSummary };
    });

    scored.sort((a, b) => b.score - a.score || a.club.name.localeCompare(b.club.name, "vi"));

    const top3 = scored.slice(0, 3);
    const top3Slugs = new Set(top3.map((item) => item.club.slug));

    // Determine primary matching field labels (from Q1 selections or top3 categories)
    const fieldSelections = selectedByQuestion[0]?.options ?? [];
    const matchedFieldLabels =
      fieldSelections.length > 0
        ? fieldSelections
            .map((opt) => opt.fieldLabel || opt.label)
            .slice(0, 3)
        : Array.from(
            new Set(top3.flatMap((item) => item.club.category.map((cat) => CATEGORY_LABELS[cat])))
          ).slice(0, 2);

    // Closest categories from top 3 clubs for "Khám phá thêm"
    const categoryFrequency = new Map<CategorySlug, number>();
    for (const item of top3) {
      for (const cat of item.club.category) {
        categoryFrequency.set(cat, (categoryFrequency.get(cat) ?? 0) + 1);
      }
    }
    const primaryCategories = Array.from(categoryFrequency.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat);

    const exploreMore = scored
      .filter(
        (item) =>
          !top3Slugs.has(item.club.slug) &&
          item.club.category.some((cat) => primaryCategories.includes(cat))
      )
      .slice(0, 4);

    return {
      matchedFieldLabels,
      primaryCategories,
      top3,
      exploreMore,
    };
  }, [answers, clubs, isComplete]);

  function toggleOption(question: QuizQuestion, optionId: string) {
    setAnswers((prev) => {
      const current = prev[question.id] ?? [];
      if (question.maxSelect === 1) {
        return { ...prev, [question.id]: [optionId] };
      }

      if (current.includes(optionId)) {
        return { ...prev, [question.id]: current.filter((id) => id !== optionId) };
      }

      if (current.length >= question.maxSelect) {
        return prev;
      }

      return { ...prev, [question.id]: [...current, optionId] };
    });
  }

  function handleNext() {
    if (!currentQuestion) return;
    const selected = answers[currentQuestion.id] ?? [];
    if (selected.length === 0) return;
    setStep((prev) => prev + 1);
  }

  function handleBack() {
    setStep((prev) => Math.max(0, prev - 1));
  }

  function handleReset() {
    setAnswers({});
    setStep(0);
  }

  if (isComplete && analysis) {
    return (
      <div className="quiz-results">
        {/* 1. Nhóm lĩnh vực phù hợp */}
        <section className="quiz-result-hero glass-card" aria-labelledby="result-field-heading">
          <span className="quiz-result-hero__eyebrow">Nhóm lĩnh vực phù hợp</span>
          <h2 id="result-field-heading" className="quiz-result-hero__title">
            {analysis.matchedFieldLabels.join(" · ")}
          </h2>
          <div className="quiz-result-hero__badges">
            {analysis.primaryCategories.map((cat) => (
              <span key={cat} className="badge badge--club">
                {CATEGORY_LABELS[cat]}
              </span>
            ))}
          </div>
          <p className="quiz-result-hero__lead">
            Dựa trên 6 câu trả lời của bạn, dưới đây là Top 3 CLB phù hợp nhất kèm lý do và kênh
            đăng ký chính thức.
          </p>
        </section>

        {/* 2. Top 3 CLB đề xuất + Lý do phù hợp + Thông tin CLB */}
        <section className="quiz-section" aria-labelledby="top3-heading">
          <h2 id="top3-heading" className="quiz-section__title">
            Top 3 CLB đề xuất cho bạn
          </h2>
          <div className="quiz-rec-list">
            {analysis.top3.map(({ club, reason }, idx) => {
              const cardStyle = { "--club": club.color } as CSSProperties;
              const ctaLabel = club.register.ctaLabel || REGISTER_CTA_LABELS[club.register.type];
              const isMailto = club.register.url.startsWith("mailto:");
              return (
                <article
                  key={club.slug}
                  className="quiz-rec-card glass-card"
                  style={cardStyle}
                >
                  <div className="quiz-rec-card__head">
                    <div className="motion-thumb motion-thumb--photo" aria-hidden="true">
                      {club.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={club.image}
                          alt=""
                          width={72}
                          height={72}
                          className="club-thumb-img"
                          loading="eager"
                          decoding="async"
                        />
                      ) : (
                        <span className="badge badge--club">
                          {club.name.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="quiz-rec-card__title-wrap">
                      <div className="quiz-rec-card__meta-top">
                        <span className="quiz-rec-card__rank">Đề xuất #{idx + 1}</span>
                        {club.category.map((cat) => (
                          <span key={cat} className="badge badge--club">
                            {CATEGORY_LABELS[cat]}
                          </span>
                        ))}
                      </div>
                      <h3 className="quiz-rec-card__name">
                        <Link href={`/clb/${club.slug}`}>{club.name}</Link>
                      </h3>
                    </div>
                  </div>

                  <p className="quiz-rec-card__reason">
                    <strong>Lý do phù hợp:</strong> {reason}
                  </p>

                  <div className="quiz-rec-card__details">
                    <div className="quiz-rec-card__block">
                      <span className="quiz-rec-card__label">Giới thiệu</span>
                      <p>{club.about}</p>
                    </div>

                    {club.activities.length > 0 ? (
                      <div className="quiz-rec-card__block">
                        <span className="quiz-rec-card__label">Hoạt động tiêu biểu</span>
                        <ul className="plain-list quiz-rec-card__activities">
                          {club.activities.slice(0, 3).map((act) => (
                            <li key={act.title}>{act.title}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div className="quiz-rec-card__info-grid">
                      <div className="quiz-rec-card__block">
                        <span className="quiz-rec-card__label">Lịch sinh hoạt</span>
                        <p>{club.schedule}</p>
                      </div>
                      <div className="quiz-rec-card__block">
                        <span className="quiz-rec-card__label">Cách đăng ký</span>
                        <p>
                          {club.register.note ||
                            "Mở kênh chính thức bên dưới để theo dõi đợt tuyển thành viên hoặc nhắn tin trực tiếp."}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="quiz-rec-card__actions">
                    <a
                      href={club.register.url}
                      className="btn btn--primary"
                      target={isMailto ? undefined : "_blank"}
                      rel={isMailto ? undefined : "noopener noreferrer"}
                    >
                      <span>{ctaLabel}</span>
                      {isMailto ? null : <span aria-hidden="true">→</span>}
                    </a>
                    <Link href={`/clb/${club.slug}`} className="btn btn--secondary">
                      Xem chi tiết CLB
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Khám phá thêm: Các CLB thuộc nhóm lĩnh vực gần nhất */}
        {analysis.exploreMore.length > 0 ? (
          <section className="quiz-section" aria-labelledby="explore-more-heading">
            <h2 id="explore-more-heading" className="quiz-section__title">
              Khám phá thêm cùng nhóm lĩnh vực
            </h2>
            <ul className="club-list">
              {analysis.exploreMore.map(({ club }) => (
                <ClubRow key={club.slug} club={club} />
              ))}
            </ul>
          </section>
        ) : null}

        <div className="notice glass-card glass-card--compact">
          <p>
            <strong>Đây chỉ là gợi ý, bạn vẫn có thể xem tất cả CLB.</strong> Đôi khi một
            buổi tham gia thử trực tiếp sẽ giúp bạn quyết định dễ hơn nhiều.
          </p>
        </div>

        <div className="quiz-nav">
          <button type="button" className="btn btn--secondary" onClick={handleBack}>
            ← Sửa câu cuối
          </button>
          <button type="button" className="btn btn--secondary" onClick={handleReset}>
            Làm lại bài gợi ý
          </button>
          <Link href="/clb" className="btn btn--primary">
            Xem tất cả CLB
          </Link>
        </div>
      </div>
    );
  }

  const selectedIds = answers[currentQuestion.id] ?? [];
  const progressPercent = ((step + 1) / QUESTIONS.length) * 100;
  const isSingle = currentQuestion.maxSelect === 1;
  const isLimitedMulti = Number.isFinite(currentQuestion.maxSelect) && currentQuestion.maxSelect > 1;
  const atLimit = isLimitedMulti && selectedIds.length >= currentQuestion.maxSelect;
  const useTwoColGrid = currentQuestion.options.length >= 6;

  return (
    <div className="quiz-box glass-card">
      <div className="quiz-progress">
        <span>
          Câu {step + 1} / {QUESTIONS.length}
        </span>
        <span>{Math.round(progressPercent)}%</span>
      </div>

      <div className="quiz-bar" aria-hidden="true">
        <div className="quiz-bar__fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="quiz-head">
        <h2 className="quiz-prompt">{currentQuestion.prompt}</h2>
        <p className="quiz-rule">
          {currentQuestion.ruleLabel}
          {isLimitedMulti ? ` (Đã chọn ${selectedIds.length}/${currentQuestion.maxSelect})` : null}
          {!isSingle && !isLimitedMulti && selectedIds.length > 0
            ? ` (Đã chọn ${selectedIds.length})`
            : null}
        </p>
      </div>

      <div
        className={useTwoColGrid ? "quiz-options quiz-options--grid" : "quiz-options"}
        role="group"
        aria-label={currentQuestion.prompt}
      >
        {currentQuestion.options.map((option) => {
          const isSelected = selectedIds.includes(option.id);
          const isDisabled = atLimit && !isSelected;
          return (
            <button
              key={option.id}
              type="button"
              className={
                isDisabled ? "quiz-option quiz-option--compact is-disabled" : "quiz-option quiz-option--compact"
              }
              aria-pressed={isSelected}
              disabled={isDisabled}
              onClick={() => toggleOption(currentQuestion, option.id)}
            >
              <span
                className={
                  isSingle
                    ? isSelected
                      ? "quiz-check quiz-check--radio is-checked"
                      : "quiz-check quiz-check--radio"
                    : isSelected
                      ? "quiz-check is-checked"
                      : "quiz-check"
                }
                aria-hidden="true"
              >
                {isSelected ? (isSingle ? "" : "✓") : null}
              </span>
              <span className="quiz-option__title">{option.label}</span>
            </button>
          );
        })}
      </div>

      <div className="quiz-nav quiz-nav--between">
        {step > 0 ? (
          <button type="button" className="btn btn--secondary" onClick={handleBack}>
            ← Quay lại
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          className="btn btn--primary"
          disabled={selectedIds.length === 0}
          onClick={handleNext}
        >
          {step === QUESTIONS.length - 1 ? "Xem gợi ý CLB →" : "Tiếp theo →"}
        </button>
      </div>
    </div>
  );
}
