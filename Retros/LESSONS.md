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

## Third-party Components

### 21st.dev 컴포넌트는 WebFetch로 코드 직접 추출 불가 #coding #tooling
21st.dev는 JS 렌더링 기반이라 WebFetch가 실제 TSX 코드를 가져오지 못한다. `git clone` 후 직접 참조하거나, 컴포넌트 구조 파악 후 재구현하는 방식이 현실적이다.
