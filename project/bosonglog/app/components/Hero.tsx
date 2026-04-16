export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-[#F3EEE7] px-6 text-center">
      <p className="text-[#AFC6D9] text-sm tracking-[0.3em] uppercase mb-6 font-medium">
        기록형 1:1 펫그루밍
      </p>
      <h1 className="text-[#233042] text-4xl md:text-6xl font-bold leading-tight mb-6">
        다음에도,<br />똑같이 예쁘게.
      </h1>
      <p className="text-[#7C7C7C] text-lg md:text-xl max-w-md mb-10 leading-relaxed">
        매 방문마다 스타일과 컨디션을 기록해<br />
        다시 설명하지 않아도 되는 미용을 만듭니다.
      </p>
      <a
        href="#services"
        className="bg-[#233042] text-[#F3EEE7] px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-[#AFC6D9] hover:text-[#233042] transition-colors duration-300"
      >
        서비스 보기
      </a>
      <div className="mt-20 flex items-center gap-3 text-[#7C7C7C] text-sm">
        <span className="w-8 h-px bg-[#7C7C7C]"></span>
        <span>BOSONG LOG</span>
        <span className="w-8 h-px bg-[#7C7C7C]"></span>
      </div>
    </section>
  );
}
