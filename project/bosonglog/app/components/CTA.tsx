export default function CTA() {
  return (
    <section className="bg-[#F3EEE7] py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-[#AFC6D9] text-sm tracking-[0.3em] uppercase mb-6">
          예약하기
        </p>
        <h2 className="text-[#233042] text-3xl md:text-4xl font-bold mb-6 leading-tight">
          첫 방문이 어렵지 않도록,<br />보송로그가 기다립니다.
        </h2>
        <p className="text-[#7C7C7C] text-base mb-10 leading-relaxed">
          지금 예약하시면 첫 방문 로그를 함께 만들어드립니다.<br />
          다음 방문부터는 훨씬 편해질 거예요.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="bg-[#233042] text-[#F3EEE7] px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-[#AFC6D9] hover:text-[#233042] transition-colors duration-300"
          >
            네이버 예약
          </a>
          <a
            href="#"
            className="border border-[#233042] text-[#233042] px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-[#233042] hover:text-[#F3EEE7] transition-colors duration-300"
          >
            인스타그램
          </a>
        </div>
      </div>
    </section>
  );
}
