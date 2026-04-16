const problems = [
  "사진까지 보여줬는데 결과가 조금씩 달라요.",
  "픽업 전까지 상태를 몰라 너무 불안해요.",
  "다음 방문 때 또 처음부터 설명해야 해요.",
  "강아지가 많이 떨었는지 설명이 없어요.",
];

export default function Problem() {
  return (
    <section className="bg-[#233042] py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-[#AFC6D9] text-sm tracking-[0.3em] uppercase mb-6">
          The Problem
        </p>
        <h2 className="text-[#F3EEE7] text-3xl md:text-4xl font-bold mb-6 leading-tight">
          왜 강아지 미용은<br />매번 다시 설명해야 할까요?
        </h2>
        <p className="text-[#AFC6D9] text-base mb-16 max-w-lg mx-auto leading-relaxed">
          사람 미용실엔 시술 이력이 있는데,<br />
          강아지 미용엔 왜 없을까요? 보송로그는 거기서 시작됐습니다.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {problems.map((text, i) => (
            <div
              key={i}
              className="bg-[#1a2535] border border-[#2e3f55] rounded-2xl px-6 py-5 text-left"
            >
              <span className="text-[#AFC6D9] text-xl mr-3">"</span>
              <span className="text-[#F3EEE7] text-sm leading-relaxed">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
