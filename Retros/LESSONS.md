# 교훈 기록 (Lessons Learned)

코딩 및 전략 교훈. /wrap 세션에서 기록됩니다.
#coding 태그 항목은 SessionStart 시 자동 주입됩니다.
반복 패턴은 /wrap HITL 승급을 통해 적절한 vehicle로 적용됩니다.

## Deployment

### vercel.json은 rootDirectory를 지원하지 않음 #coding #deployment
`rootDirectory`는 vercel.json 스키마에 없는 필드다. 모노레포에서 특정 서브디렉토리를 배포 루트로 지정하려면 Vercel 대시보드 → Project Settings → General → Root Directory에서 설정해야 한다.

## Tooling

### MCP 서버보다 Skills가 파일 생성·편집에 적합 #coding #tooling
MCP는 외부 프로세스를 통한 도구 호출이고, Skills는 Claude에게 방법을 알려주는 지침이다. PPTX/DOCX/XLSX 같이 읽기+쓰기+QA 워크플로우가 필요한 작업은 Anthropic Skills가 훨씬 강력하다. MCP는 "빠른 파싱 보조"에만 활용하라.

### 32-bit Python 환경에서는 PyPI wheel 지원 여부 먼저 확인 #coding #tooling
Python 3.8.5 32-bit 환경에서 `python-hwpx` 같은 패키지는 wheel이 없어 설치 불가다. 새 패키지 추가 전 PyPI 페이지에서 `cp38-win32` wheel 존재 여부를 확인하고, 없으면 대체 라이브러리(`lxml` 등)를 미리 탐색한다.

## HTML Decks & PPTX

### Puppeteer로 HTML 슬라이드를 이미지 PPTX로 변환 #coding #tooling
deck-stage 웹 컴포넌트의 `goTo(idx)` API로 슬라이드를 이동하면서 Puppeteer로 스크린샷 후 pptxgenjs로 이미지 슬라이드를 만든다. `scripts/html_to_pptx.js` 패턴 재사용 가능. 텍스트 편집이 필요하면 pptxgenjs 직접 생성 방식을 쓴다.

### CSS 디자인 토큰은 design/tokens.css로 분리 #coding #strategy
HTML 리포트 파일 내 `:root` 변수를 별도 `design/tokens.css`로 분리하면 동일 프로젝트의 후속 리포트(W5, W6...)가 색상·타이포·간격을 한 곳에서 일관 관리할 수 있다. 참조 경로: `../../design/tokens.css`.

## Third-party Components

### 21st.dev 컴포넌트는 WebFetch로 코드 직접 추출 불가 #coding #tooling
21st.dev는 JS 렌더링 기반이라 WebFetch가 실제 TSX 코드를 가져오지 못한다. `git clone` 후 직접 참조하거나, 컴포넌트 구조 파악 후 재구현하는 방식이 현실적이다.
