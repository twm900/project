"use client";

import { useState } from "react";

interface FormData {
  name: string;
  phone: string;
  dogName: string;
  breed: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: "",
  phone: "",
  dogName: "",
  breed: "",
  message: "",
};

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("success");
  }

  function handleClose() {
    setIsOpen(false);
    setTimeout(() => {
      setForm(INITIAL_FORM);
      setStatus("idle");
    }, 300);
  }

  return (
    <>
      {/* 플로팅 버튼 */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#233042] text-[#F3EEE7] px-5 py-3 rounded-full text-sm font-medium shadow-lg hover:bg-[#AFC6D9] hover:text-[#233042] transition-colors duration-300"
        aria-label="문의하기"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        문의하기
      </button>

      {/* 오버레이 */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 px-4 pb-0 sm:pb-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          {/* 모달 */}
          <div className="w-full max-w-md bg-[#F3EEE7] rounded-t-3xl sm:rounded-3xl overflow-hidden">
            {/* 헤더 */}
            <div className="bg-[#233042] px-6 py-5 flex justify-between items-center">
              <div>
                <p className="text-[#AFC6D9] text-xs tracking-widest uppercase mb-1">
                  Contact
                </p>
                <h2 className="text-[#F3EEE7] text-lg font-bold">
                  상담 문의
                </h2>
              </div>
              <button
                onClick={handleClose}
                className="text-[#AFC6D9] hover:text-[#F3EEE7] transition-colors"
                aria-label="닫기"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* 본문 */}
            <div className="px-6 py-6">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#233042] flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F3EEE7"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-[#233042] text-xl font-bold">
                    문의가 접수됐어요
                  </h3>
                  <p className="text-[#7C7C7C] text-sm leading-relaxed">
                    확인 후 빠르게 연락드릴게요.<br />
                    보송로그를 찾아주셔서 감사합니다.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-2 bg-[#233042] text-[#F3EEE7] px-6 py-3 rounded-full text-sm hover:bg-[#AFC6D9] hover:text-[#233042] transition-colors duration-300"
                  >
                    닫기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[#233042] text-xs font-medium block mb-1">
                        보호자 이름 <span className="text-[#AFC6D9]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="홍길동"
                        className="w-full bg-white border border-[#e8e2d9] rounded-xl px-3 py-2.5 text-sm text-[#233042] placeholder-[#c8c2b9] focus:outline-none focus:border-[#AFC6D9]"
                      />
                    </div>
                    <div>
                      <label className="text-[#233042] text-xs font-medium block mb-1">
                        연락처 <span className="text-[#AFC6D9]">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="010-0000-0000"
                        className="w-full bg-white border border-[#e8e2d9] rounded-xl px-3 py-2.5 text-sm text-[#233042] placeholder-[#c8c2b9] focus:outline-none focus:border-[#AFC6D9]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[#233042] text-xs font-medium block mb-1">
                        강아지 이름
                      </label>
                      <input
                        type="text"
                        name="dogName"
                        value={form.dogName}
                        onChange={handleChange}
                        placeholder="두부"
                        className="w-full bg-white border border-[#e8e2d9] rounded-xl px-3 py-2.5 text-sm text-[#233042] placeholder-[#c8c2b9] focus:outline-none focus:border-[#AFC6D9]"
                      />
                    </div>
                    <div>
                      <label className="text-[#233042] text-xs font-medium block mb-1">
                        견종
                      </label>
                      <input
                        type="text"
                        name="breed"
                        value={form.breed}
                        onChange={handleChange}
                        placeholder="비숑"
                        className="w-full bg-white border border-[#e8e2d9] rounded-xl px-3 py-2.5 text-sm text-[#233042] placeholder-[#c8c2b9] focus:outline-none focus:border-[#AFC6D9]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[#233042] text-xs font-medium block mb-1">
                      문의 내용 <span className="text-[#AFC6D9]">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="궁금한 점이나 요청 사항을 자유롭게 적어주세요."
                      className="w-full bg-white border border-[#e8e2d9] rounded-xl px-3 py-2.5 text-sm text-[#233042] placeholder-[#c8c2b9] focus:outline-none focus:border-[#AFC6D9] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#233042] text-[#F3EEE7] py-3.5 rounded-full text-sm font-medium hover:bg-[#AFC6D9] hover:text-[#233042] transition-colors duration-300 mt-1"
                  >
                    문의 보내기
                  </button>
                  <p className="text-center text-[#7C7C7C] text-xs">
                    확인 후 연락처로 빠르게 답변드릴게요.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
