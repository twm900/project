# Changelog

## 현재 상태
<!-- /wrap이 매 세션 이 섹션을 업데이트합니다 -->
- **상태:** 마케팅 주간 보고서 W4 완성 — HTML 덱 + PPTX(이미지형) 생성, 프로젝트 폴더 구조 정립
- **주요 기능:**
  - Next.js 16 + Tailwind CSS 홈페이지 (8개 섹션)
  - Claude Code Skills: `/docx` `/pptx` `/xlsx` `/pdf` `/hwpx` 설치
  - marketing-report/ 프로젝트 구조: design/ + reports/W4/ + scripts/
  - design/tokens.css — 공유 CSS 디자인 토큰 (색상·타이포·간격)
  - design/deck-stage.js — 슬라이드 웹 컴포넌트 (키보드 네비, 자동 스케일, print)
  - reports/W4/마케팅 주간 리포트 W4.html — 8장 HTML 슬라이드 덱
  - reports/W4/마케팅_주간리포트_W4_design.pptx — Puppeteer 캡처 PPTX
  - scripts/html_to_pptx.js — HTML→PPTX 변환 재사용 스크립트
- **알려진 이슈:** 마케팅_주간보고서_W4_인사이트_v2.pptx PowerPoint 열려있어 이동 미완료 (수동 이동 필요)

## 세션 로그
<!-- ⚠️ APPEND ONLY — 아래 항목을 절대 삭제/수정하지 마세요. 새 항목은 이 줄 바로 아래에 추가합니다. -->

### 2026-04-21 (세션 2)
- Claude Design 핸드오프 번들 확인 및 마케팅 주간 리포트 W4.html 저장
- marketing-report/ 프로젝트 폴더 구조 정립: design/, reports/W4/, scripts/, scripts/archive/
- design/tokens.css 추출, HTML에서 상대경로 참조로 수정
- Puppeteer 기반 html_to_pptx.js 작성 → 마케팅_주간리포트_W4_design.pptx 생성

### 2026-04-21
- PPTX/XLSX/DOCX/HWPX/PDF 처리용 MCP 서버 조사 및 비교 (kordoc, LibreOffice MCP vs Anthropic Skills)
- Anthropic Skills 5종 설치: `/docx` `/pptx` `/xlsx` `/pdf` (anthropics/skills) + `/hwpx` (jkf87/hwpx-skill)
- 의존 패키지 설치: openpyxl, pandas, pypdf, lxml, markitdown (Python) / docx, pptxgenjs (npm)
- `~/.claude/settings.json`에 NODE_PATH 환경변수 및 kordoc/LibreOffice MCP 서버 설정

### 2026-04-16
- 보송로그 브랜드 기획안 분석 및 Next.js + Tailwind 기술 스택 결정
- 홈페이지 8개 섹션 구현 + ContactModal + TestimonialsColumns(motion) 추가
- vercel.json 스키마 오류 수정 및 GitHub 푸시, superpowers 스킬셋 설치
