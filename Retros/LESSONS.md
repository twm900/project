# 교훈 기록 (Lessons Learned)

코딩 및 전략 교훈. /wrap 세션에서 기록됩니다.
#coding 태그 항목은 SessionStart 시 자동 주입됩니다.
반복 패턴은 /wrap HITL 승급을 통해 적절한 vehicle로 적용됩니다.

## Deployment

### vercel.json은 rootDirectory를 지원하지 않음 #coding #deployment
`rootDirectory`는 vercel.json 스키마에 없는 필드다. 모노레포에서 특정 서브디렉토리를 배포 루트로 지정하려면 Vercel 대시보드 → Project Settings → General → Root Directory에서 설정해야 한다.

## Third-party Components

### 21st.dev 컴포넌트는 WebFetch로 코드 직접 추출 불가 #coding #tooling
21st.dev는 JS 렌더링 기반이라 WebFetch가 실제 TSX 코드를 가져오지 못한다. `git clone` 후 직접 참조하거나, 컴포넌트 구조 파악 후 재구현하는 방식이 현실적이다.
