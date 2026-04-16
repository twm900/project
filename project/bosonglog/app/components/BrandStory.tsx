export default function BrandStory() {
  return (
    <section className="bg-[#233042] py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#AFC6D9] text-sm tracking-[0.3em] uppercase mb-4">
            Our Story
          </p>
          <h2 className="text-[#F3EEE7] text-3xl md:text-4xl font-bold">
            보송로그가 시작된 이유
          </h2>
        </div>
        <div className="bg-[#1a2535] rounded-3xl p-8 md:p-12 border-l-4 border-[#AFC6D9] mb-12">
          <p className="text-[#F3EEE7] text-lg leading-loose">
            사진을 보여주고 맡겼다.<br />
            찾으러 가니 얼굴선이 조금 달랐다.<br />
            다음 달 다시 설명했다. 또 조금 달랐다.
          </p>
          <p className="text-[#AFC6D9] text-base mt-6 leading-relaxed">
            그때 생각했다.<br />
            <span className="text-[#F3EEE7] font-semibold">
              "왜 사람 미용실에는 시술 이력이 있는데, 강아지 미용엔 없지?"
            </span>
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { label: "미션", value: "매 방문마다 더 편안한 미용" },
            { label: "비전", value: "기록형 펫그루밍의 대명사" },
            { label: "철학", value: "조용히 꼼꼼한 펫뷰티 매니저" },
          ].map((item) => (
            <div key={item.label} className="border border-[#2e3f55] rounded-2xl p-6">
              <p className="text-[#AFC6D9] text-xs tracking-widest mb-3 uppercase">{item.label}</p>
              <p className="text-[#F3EEE7] text-sm leading-relaxed">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
