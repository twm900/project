# Changelog

## 현재 상태
<!-- /wrap이 매 세션 이 섹션을 업데이트합니다 -->
- **상태:** 보송로그 홈페이지 개발 완료, Claude Code 문서 처리 환경 구성 완료
- **주요 기능:**
  - Next.js 16 + Tailwind CSS 홈페이지 (8개 섹션)
  - ContactModal — 플로팅 버튼 + 문의 폼 + 성공 피드백
  - TestimonialsColumns — Framer Motion 무한 스크롤 후기 섹션
  - GitHub 푸시 완료 (twm900/project)
  - Claude Code Skills: `/docx` `/pptx` `/xlsx` `/pdf` `/hwpx` 설치
- **알려진 이슈:** python-hwpx 패키지 32-bit Python 3.8 미지원 (lxml XML 직접 조작으로 대체)

## 세션 로그
<!-- ⚠️ APPEND ONLY — 아래 항목을 절대 삭제/수정하지 마세요. 새 항목은 이 줄 바로 아래에 추가합니다. -->

### 2026-04-21
- PPTX/XLSX/DOCX/HWPX/PDF 처리용 MCP 서버 조사 및 비교 (kordoc, LibreOffice MCP vs Anthropic Skills)
- Anthropic Skills 5종 설치: `/docx` `/pptx` `/xlsx` `/pdf` (anthropics/skills) + `/hwpx` (jkf87/hwpx-skill)
- 의존 패키지 설치: openpyxl, pandas, pypdf, lxml, markitdown (Python) / docx, pptxgenjs (npm)
- `~/.claude/settings.json`에 NODE_PATH 환경변수 및 kordoc/LibreOffice MCP 서버 설정

### 2026-04-16
- 보송로그 브랜드 기획안 분석 및 Next.js + Tailwind 기술 스택 결정
- 홈페이지 8개 섹션 구현 + ContactModal + TestimonialsColumns(motion) 추가
- vercel.json 스키마 오류 수정 및 GitHub 푸시, superpowers 스킬셋 설치
