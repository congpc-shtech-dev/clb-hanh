"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Club } from "@/lib/club-schema";
import { ClubRow } from "./ClubRow";

interface QuizProps {
  clubs: Club[];
}

interface QuizOption {
  id: string;
  label: string;
  hint: string;
  tags: string[];
  time?: "it" | "vua" | "nhieu";
  reason: string;
}

interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: "interest",
    prompt: "Lúc rảnh bạn thích làm gì nhất?",
    options: [
      {
        id: "study",
        label: "Đọc sách, ngoại ngữ hoặc tìm hiểu kiến thức mới",
        hint: "Học thuật, văn học, lịch sử, khoa học, tiếng Anh",
        tags: ["hoc-hoi", "giao-tiep"],
        reason: "Hợp với sở thích học hỏi và trao đổi kiến thức",
      },
      {
        id: "art",
        label: "Chơi nhạc, nhảy múa hoặc làm điều gì đó sáng tạo",
        hint: "Guitar, vũ đạo, viết chữ đẹp, khởi nghiệp",
        tags: ["nghe-thuat", "sang-tao"],
        reason: "Hợp với gu nghệ thuật và sáng tạo của bạn",
      },
      {
        id: "sport",
        label: "Vận động, chơi thể thao hoặc đấu trí",
        hint: "Bóng chuyền, cầu lông, võ thuật, bóng đá, cờ vua, esports",
        tags: ["van-dong", "ren-the-luc"],
        reason: "Hợp với nhu cầu vận động và thể thao",
      },
      {
        id: "community",
        label: "Đi tình nguyện, hỗ trợ cộng đồng và làm việc cùng mọi người",
        hint: "Công tác xã hội, thiện nguyện, hỗ trợ dịch vụ số, kỹ năng",
        tags: ["cong-dong", "cong-hien"],
        reason: "Hợp với mong muốn đóng góp cho cộng đồng",
      },
    ],
  },
  {
    id: "time",
    prompt: "Bạn có thể dành khoảng bao nhiêu thời gian mỗi tuần?",
    options: [
      {
        id: "light",
        label: "Ít (khoảng 1–2 giờ/tuần)",
        hint: "Muốn tham gia nhẹ nhàng, ưu tiên lịch học chính khóa",
        tags: [],
        time: "it",
        reason: "Quỹ thời gian sinh hoạt nhẹ nhàng, dễ sắp xếp",
      },
      {
        id: "medium",
        label: "Vừa phải (khoảng 2–4 giờ/tuần)",
        hint: "Có thể tập luyện hoặc họp nhóm đều đặn 1–2 buổi",
        tags: [],
        time: "vua",
        reason: "Nhịp sinh hoạt vừa vặn với quỹ thời gian bạn có",
      },
      {
        id: "flexible",
        label: "Linh hoạt, sẵn sàng dành thêm thời gian khi có sự kiện",
        hint: "Thích tham gia sâu vào chiến dịch, giải đấu hoặc biểu diễn",
        tags: ["luyen-ky-nang"],
        time: "vua",
        reason: "Có nhiều hoạt động thực tế để bạn tham gia sâu",
      },
    ],
  },
  {
    id: "goal",
    prompt: "Điều bạn muốn nhận được nhiều nhất khi vào CLB là gì?",
    options: [
      {
        id: "career",
        label: "Rèn kỹ năng mềm và hỗ trợ nghề nghiệp tương lai",
        hint: "Giao tiếp, đứng lớp, thuyết trình, làm dự án",
        tags: ["phat-trien-chuyen-mon", "luyen-ky-nang"],
        reason: "Giúp rèn kỹ năng thực tế cho học tập và nghề nghiệp",
      },
      {
        id: "fun",
        label: "Giải trí lành mạnh, giảm áp lực sau giờ học",
        hint: "Thư giãn, theo đuổi đam mê cá nhân",
        tags: ["giai-tri", "nghe-thuat"],
        reason: "Không khí thoải mái để giải tỏa sau giờ lên lớp",
      },
      {
        id: "health",
        label: "Tăng sức bền, cải thiện thể lực",
        hint: "Tập luyện đều đặn mỗi tuần",
        tags: ["ren-the-luc", "van-dong"],
        reason: "Giúp duy trì thói quen vận động đều đặn",
      },
      {
        id: "friends",
        label: "Làm quen bạn mới và sẻ chia cùng cộng đồng",
        hint: "Mở rộng mối quan hệ liên khoa, hoạt động xã hội",
        tags: ["mo-rong-quan-he", "cong-hien"],
        reason: "Dễ kết nối thêm nhiều bạn mới trong trường",
      },
    ],
  },
  {
    id: "style",
    prompt: "Bạn thấy thoải mái với kiểu hoạt động nào hơn?",
    options: [
      {
        id: "group",
        label: "Hoạt động nhóm sôi nổi, phối hợp cùng đồng đội",
        hint: "Thi đấu tập thể, sự kiện, tình nguyện theo đội",
        tags: ["nhom"],
        reason: "Môi trường làm việc nhóm gắn kết",
      },
      {
        id: "solo",
        label: "Nhóm nhỏ, nhịp vừa phải, có không gian rèn cá nhân",
        hint: "Đọc sách, luyện chữ, cờ vua, tập kỹ thuật cá nhân",
        tags: ["ca-nhan"],
        reason: "Phù hợp với nhịp sinh hoạt vừa phải, không quá ồn ào",
      },
      {
        id: "tech",
        label: "Gắn với công nghệ, số hóa hoặc giải quyết vấn đề mới",
        hint: "Dịch vụ số, esports, khoa học, đổi mới sáng tạo",
        tags: ["cong-nghe", "sang-tao"],
        reason: "Có yếu tố công nghệ và cách tiếp cận mới mẻ",
      },
    ],
  },
];

export function Quiz({ clubs }: QuizProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuizOption>>({});

  const isComplete = step >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[step];

  const recommendations = useMemo(() => {
    if (!isComplete) return [];

    const chosenOptions = Object.values(answers);

    const scored = clubs.map((club) => {
      let score = 0;
      const reasons: string[] = [];

      chosenOptions.forEach((opt, idx) => {
        const tagHits = opt.tags.filter((tag) => club.tags.includes(tag)).length;
        if (tagHits > 0) {
          score += idx === 0 ? tagHits * 4 : tagHits * 2.5;
          if (!reasons.includes(opt.reason)) {
            reasons.push(opt.reason);
          }
        }
        if (opt.time && club.timeCommitment === opt.time) {
          score += 2;
          if (!reasons.includes(opt.reason)) {
            reasons.push(opt.reason);
          }
        }
      });

      if (club.beginnerFriendly) {
        score += 0.5;
      }

      const primaryReason =
        reasons.slice(0, 2).join(" · ") ||
        "Mới bắt đầu cũng tham gia được, phù hợp để tìm hiểu thêm.";

      return { club, score, reason: primaryReason };
    });

    return scored
      .sort((a, b) => b.score - a.score || a.club.name.localeCompare(b.club.name, "vi"))
      .slice(0, 3);
  }, [answers, clubs, isComplete]);

  function selectOption(option: QuizOption) {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));
    setStep((prev) => prev + 1);
  }

  function handleBack() {
    setStep((prev) => Math.max(0, prev - 1));
  }

  function handleReset() {
    setAnswers({});
    setStep(0);
  }

  if (isComplete) {
    return (
      <div className="quiz-box">
        <div>
          <h2>Gợi ý dành cho bạn</h2>
          <p style={{ color: "var(--ink-soft)", marginTop: "var(--s-2)" }}>
            Dựa trên 4 lựa chọn vừa rồi, đây là tối đa 3 CLB gần với mong muốn của bạn nhất.
            Đáp án không được lưu lại hay gửi đi đâu.
          </p>
        </div>

        <ul className="club-list">
          {recommendations.map(({ club, reason }) => (
            <ClubRow key={club.slug} club={club} matchReason={reason} />
          ))}
        </ul>

        <div className="notice">
          <p>
            <strong>Đây chỉ là gợi ý, bạn vẫn có thể xem tất cả CLB.</strong> Đôi khi một
            buổi tham gia thử trực tiếp sẽ giúp bạn quyết định dễ hơn nhiều.
          </p>
        </div>

        <div className="quiz-nav">
          <button type="button" className="btn btn--secondary" onClick={handleBack}>
            Quay lại câu cuối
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

  const selectedForCurrent = answers[currentQuestion.id];
  const progressPercent = ((step + 1) / QUESTIONS.length) * 100;

  return (
    <div className="quiz-box">
      <div className="quiz-progress">
        <span>
          Câu {step + 1} / {QUESTIONS.length}
        </span>
        <span>Không lưu câu trả lời</span>
      </div>

      <div className="quiz-bar" aria-hidden="true">
        <div className="quiz-bar__fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <h2>{currentQuestion.prompt}</h2>

      <div className="quiz-options" role="group" aria-label={currentQuestion.prompt}>
        {currentQuestion.options.map((option) => {
          const isSelected = selectedForCurrent?.id === option.id;
          return (
            <button
              key={option.id}
              type="button"
              className="quiz-option"
              aria-pressed={isSelected}
              onClick={() => selectOption(option)}
            >
              <span>
                <span className="quiz-option__title">{option.label}</span>
                <span className="quiz-option__hint">{option.hint}</span>
              </span>
              {isSelected ? <span aria-hidden="true">✓</span> : null}
            </button>
          );
        })}
      </div>

      <div className="quiz-nav">
        {step > 0 ? (
          <button type="button" className="btn btn--secondary" onClick={handleBack}>
            Quay lại
          </button>
        ) : (
          <Link href="/clb" className="btn btn--secondary">
            Xem tất cả CLB
          </Link>
        )}
      </div>
    </div>
  );
}
