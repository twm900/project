const services = [
  {
    name: "보송 베이직 배스",
    desc: "목욕 + 드라이 + 발톱 + 발바닥 + 귀관리",
    price: "39,000원~",
    highlight: false,
  },
  {
    name: "보송 시그니처 컷",
    desc: "배스 포함 디자인컷 + 미용로그 기록",
    price: "79,000원~",
    highlight: true,
  },
  {
    name: "보송 퍼피 퍼스트",
    desc: "첫 미용 적응 중심, 짧은 세션 + 보호자 상담",
    price: "89,000원",
    highlight: false,
  },
  {
    name: "보송 컴포트 케어",
    desc: "시니어·예민견 맞춤, 쉬는 시간 포함 저속 진행",
    price: "99,000원~",
    highlight: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#D8E3DB] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#233042] text-sm tracking-[0.3em] uppercase mb-4 opacity-60">
            Services
          </p>
          <h2 className="text-[#233042] text-3xl md:text-4xl font-bold mb-4">
            서비스 라인업
          </h2>
          <p className="text-[#233042] text-base opacity-70 max-w-sm mx-auto leading-relaxed">
            합리적 프리미엄 — 비싸서 좋은 곳이 아니라<br />
            다시 맡기기 쉬워서 좋은 곳
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((svc) => (
            <div
              key={svc.name}
              className={`rounded-3xl p-8 ${
                svc.highlight
                  ? "bg-[#233042] text-[#F3EEE7]"
                  : "bg-white text-[#233042]"
              }`}
            >
              {svc.highlight && (
                <span className="inline-block bg-[#AFC6D9] text-[#233042] text-xs px-3 py-1 rounded-full mb-4 tracking-wide">
                  SIGNATURE
                </span>
              )}
              <h3 className="text-xl font-bold mb-2">{svc.name}</h3>
              <p
                className={`text-sm leading-relaxed mb-6 ${
                  svc.highlight ? "text-[#AFC6D9]" : "text-[#7C7C7C]"
                }`}
              >
                {svc.desc}
              </p>
              <p className="text-2xl font-bold">{svc.price}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-[#233042] text-sm opacity-50 mt-6">
          소형견 3~8kg 기준 / 견종·상태에 따라 상이할 수 있습니다
        </p>
      </div>
    </section>
  );
}
