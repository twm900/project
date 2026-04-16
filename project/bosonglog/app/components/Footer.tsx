export default function Footer() {
  return (
    <footer className="bg-[#233042] py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <p className="text-[#F3EEE7] text-lg font-bold tracking-widest mb-1">BOSONG LOG</p>
          <p className="text-[#AFC6D9] text-sm">기록형 1:1 펫그루밍</p>
        </div>
        <div className="text-[#7C7C7C] text-sm space-y-1">
          <p>운영시간: 화~일 10:00 – 18:00 (월 정기휴무)</p>
          <p>예약: 네이버 예약 / 카카오채널</p>
        </div>
        <div className="flex gap-6 text-[#AFC6D9] text-sm">
          <a href="#" className="hover:text-[#F3EEE7] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#F3EEE7] transition-colors">Naver</a>
          <a href="#" className="hover:text-[#F3EEE7] transition-colors">Kakao</a>
        </div>
      </div>
      <div className="max-w-5xl mx-auto mt-8 pt-8 border-t border-[#2e3f55] text-center">
        <p className="text-[#2e3f55] text-xs">© 2025 BOSONG LOG. All rights reserved.</p>
      </div>
    </footer>
  );
}
