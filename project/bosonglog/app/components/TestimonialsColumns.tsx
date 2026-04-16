"use client";

import { motion } from "motion/react";
import Image from "next/image";

interface Testimonial {
  text: string;
  name: string;
  role: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    text: "매번 다시 설명했는데, 여기는 지난 로그 그대로 이어줘서 너무 편했어요. 두부 얼굴선이 처음으로 일정하게 나왔어요.",
    name: "수민",
    role: "비숑 '두부' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=sumin",
  },
  {
    text: "예민한 아이라 어디 맡기기 겁났는데, 1:1로 진행해주시니 확실히 덜 떨더라고요. 전후 사진도 보내주셔서 안심됐어요.",
    name: "지영",
    role: "말티즈 '솜이' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=jiyoung",
  },
  {
    text: "퍼피 첫 미용이라 걱정 많았는데 상담부터 꼼꼼하게 해주시고, 컨디션 메모까지 보내주셨어요. 다음 방문이 기다려집니다.",
    name: "현아",
    role: "푸들 '무무' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=hyuna",
  },
  {
    text: "가격도 미리 안내해주시고 추가 요금 없이 딱 맞게 나왔어요. 투명하게 운영하는 게 느껴져서 신뢰가 생겼어요.",
    name: "태호",
    role: "포메 '밤이' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=taeho",
  },
  {
    text: "미용 후 보내주신 로그에 피부 상태까지 적혀있어서 깜짝 놀랐어요. 이런 미용샵은 처음이에요.",
    name: "은정",
    role: "시츄 '콩이' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=eunjung",
  },
  {
    text: "6주 지나니까 재방문 알림이 왔어요. 바빠서 잊고 있었는데 딱 챙겨주셔서 좋았어요.",
    name: "민준",
    role: "비숑 '크림이' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=minjun",
  },
  {
    text: "다른 곳은 맡기고 나서 뭘 했는지 모르잖아요. 여기는 중간 상태도 알려주고 결과도 사진으로 남겨줘서 안심돼요.",
    name: "서연",
    role: "말티즈 '눈꽃이' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=seoyeon",
  },
  {
    text: "시니어 강아지라 천천히 진행해주신다고 하셨는데 진짜로 여유 있게 해주셨어요. 아이가 거의 안 떨었어요.",
    name: "경희",
    role: "슈나우저 '보리' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=kyunghee",
  },
  {
    text: "처음엔 반신반의했는데 두 번 가고 나니 확실히 달라요. 같은 얼굴컷이 나오는 게 신기할 정도예요.",
    name: "준서",
    role: "푸들 '치즈' 보호자",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=junseo",
  },
];

function TestimonialsColumn({
  items,
  duration = 15,
  className = "",
}: {
  items: Testimonial[];
  duration?: number;
  className?: string;
}) {
  return (
    <div className={`flex flex-col overflow-hidden ${className}`}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-4"
      >
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 border border-[#e8e2d9] flex flex-col gap-3"
          >
            <p className="text-[#233042] text-sm leading-relaxed">
              &ldquo;{item.text}&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-1">
              <Image
                src={item.avatar}
                alt={item.name}
                width={36}
                height={36}
                className="rounded-full bg-[#F3EEE7]"
                unoptimized
              />
              <div>
                <p className="text-[#233042] text-xs font-semibold">{item.name}</p>
                <p className="text-[#7C7C7C] text-xs">{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const col1 = testimonials.slice(0, 3);
const col2 = testimonials.slice(3, 6);
const col3 = testimonials.slice(6, 9);

export default function TestimonialsColumns() {
  return (
    <section className="bg-[#F3EEE7] py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#AFC6D9] text-sm tracking-[0.3em] uppercase mb-4">
            Reviews
          </p>
          <h2 className="text-[#233042] text-3xl md:text-4xl font-bold mb-4">
            보호자분들의 이야기
          </h2>
          <p className="text-[#7C7C7C] text-base max-w-sm mx-auto leading-relaxed">
            기록이 쌓일수록 더 편안해지는 미용을 경험하셨어요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[520px] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
          <TestimonialsColumn items={col1} duration={18} />
          <TestimonialsColumn items={col2} duration={22} className="hidden md:flex" />
          <TestimonialsColumn items={col3} duration={16} className="hidden md:flex" />
        </div>
      </div>
    </section>
  );
}
