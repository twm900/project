const steps = [
  {
    step: "01",
    title: "예약",
    desc: "견종, 몸무게, 예민 포인트를 미리 입력합니다. 지난 방문 로그가 있으면 바로 이어집니다.",
  },
  {
    step: "02",
    title: "상담 & 미용",
    desc: "5분 상담으로 오늘의 요청을 확인합니다. 1:1 집중 케어로 내 아이만의 시간.",
  },
  {
    step: "03",
    title: "로그 전달",
    desc: "전/후 사진 2컷 + 스타일 기록 + 컨디션 메모를 픽업 시 전달합니다.",
  },
  {
    step: "04",
    title: "재방문",
    desc: '"지난 로그 이어서 진행"으로 다음 방문은 더 편합니다. 재방문 알림도 드려요.',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F3EEE7] py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#AFC6D9] text-sm tracking-[0.3em] uppercase mb-4">
            How It Works
          </p>
          <h2 className="text-[#233042] text-3xl md:text-4xl font-bold">
            보송로그 이용 흐름
          </h2>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#e8e2d9] -translate-x-1/2" />
          <div className="flex flex-col gap-12">
            {steps.map((item, i) => (
              <div
                key={item.step}
                className={`flex flex-col md:flex-row items-center gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <p className="text-[#AFC6D9] text-xs tracking-widest mb-2">{item.step}</p>
                  <h3 className="text-[#233042] text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-[#7C7C7C] text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#233042] flex items-center justify-center text-[#F3EEE7] text-xs font-bold z-10 shrink-0">
                  {item.step}
                </div>
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
