const solutions = [
  {
    number: "01",
    title: "1견",
    subtitle: "한 타임, 한 강아지",
    desc: "한 번에 한 강아지에게만 집중합니다. 과밀 운영 없이, 내 아이만을 위한 시간입니다.",
  },
  {
    number: "02",
    title: "1타임",
    subtitle: "여유 있는 스케줄",
    desc: "몰아치기식 예약 없이 충분한 시간을 확보합니다. 예민한 아이도 안심하고 맡길 수 있어요.",
  },
  {
    number: "03",
    title: "1로그",
    subtitle: "매 방문 기록",
    desc: "얼굴선, 몸 길이, 예민 포인트, 피부 상태까지 매번 기록합니다. 다음 방문이 더 쉬워집니다.",
  },
];

export default function Solution() {
  return (
    <section className="bg-[#F3EEE7] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#AFC6D9] text-sm tracking-[0.3em] uppercase mb-4">
            Our Approach
          </p>
          <h2 className="text-[#233042] text-3xl md:text-4xl font-bold mb-4">
            1견 1타임 1로그
          </h2>
          <p className="text-[#7C7C7C] text-base max-w-md mx-auto leading-relaxed">
            보송로그의 운영 철학입니다.<br />
            다시 설명하지 않아도 되는 미용을 만들기 위한 약속.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {solutions.map((item) => (
            <div
              key={item.number}
              className="bg-white rounded-3xl p-8 border border-[#e8e2d9]"
            >
              <p className="text-[#AFC6D9] text-xs tracking-widest mb-4">{item.number}</p>
              <h3 className="text-[#233042] text-3xl font-bold mb-1">{item.title}</h3>
              <p className="text-[#233042] text-sm font-medium mb-4">{item.subtitle}</p>
              <p className="text-[#7C7C7C] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
