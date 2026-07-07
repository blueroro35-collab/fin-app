# END.

> **끝나는 날을 알면, 새는 돈을 막을 수 있습니다.**

END.는 OTT·구독·통신·보험·헬스장·렌탈·교육 등 매달 빠져나가는 정기 결제를 한곳에서 관리하는 개인용 구독 관리 서비스입니다. 단순히 결제일을 달력에 표시하는 데서 그치지 않고, **다음 결제가 일어나기 _전에_ "이 서비스, 계속 쓸 건가요?"** 를 먼저 물어봐 새는 돈을 막는 것을 목표로 합니다.

모든 데이터는 브라우저의 LocalStorage에만 저장되며, 별도의 서버나 로그인, AI API 호출이 없습니다. 모든 "인사이트"는 로컬 데이터를 기반으로 계산되는 규칙 기반(rule-based) 로직입니다.

## 주요 기능

- **오늘의 액션** — 리마인드 설정과 D-day를 계산해 시간에 민감한 항목을 카드 피드로 먼저 보여줍니다.
  - 다가오는 결제: "3일 후 Netflix 17,000원 결제 예정입니다. 계속 이용하시겠습니까?" → `[계속 이용]` / `[해지 검토]` 버튼이 실제 상태를 변경합니다.
  - 무료체험 종료: "무료체험 종료 D-2 — 오늘 해지하지 않으면 결제됩니다." → `[지금 확인]`으로 상세 시트를 엽니다.
  - 확인할 항목이 없으면 차분한 긍정 상태를 보여줍니다.
- **요약 카드** — 이번 달 고정비 / 이번 주 결제 예정 / 해지 검토 필요 / 절약 가능 금액을 2×2로 요약합니다.
- **자동 인사이트** — "이번 달 총 고정비는 OOO원입니다", "오늘 해지하면 매월 OOO원 절약", "무료체험 종료가 N건 남았습니다" 등을 데이터에서 실시간 계산합니다.
- **서비스 등록** — 카테고리 → 검색 → 입력의 3단계 바텀시트. 약 100개 서비스 카탈로그에서 검색하면 브랜드 로고가 자동으로 붙습니다. 카탈로그에 없으면 직접 입력할 수 있습니다.
- **정확한 날짜 계산** — 30/31일을 하드코딩하지 않고 `date-fns`의 실제 달력 연산을 사용합니다. 예) 1/31 → 2/28 → 3/31 (짧은 달은 말일로 보정하되, 지원되는 달에는 원래 일자로 재정렬).
- **달력** — Apple 캘린더 스타일 월간 뷰. 하루에 이벤트가 여러 개면 대표 로고 1개 + `+N` 표시. 날짜를 누르면 그날의 서비스 목록이 열립니다.
- **서비스 목록** — 검색, 카테고리 필터, 상태 필터, 수정, 삭제(확인 + 토스트). 상태 pill: 이용중 / 결제 예정 / 해지 검토 / 종료 임박 / 종료.
- **데모 모드** — 첫 방문 시 현실적인 샘플 8개를 자동으로 시드해 오늘의 액션에 바로 콘텐츠가 나타납니다. 상단 배너로 언제든 초기화할 수 있고, 사용자가 추가/수정/삭제하는 순간 자동으로 내 데이터로 전환됩니다.
- **디테일** — 등록/수정/삭제 토스트, 초기 스켈레톤 로딩, 빈 상태 UI, 모바일 우선 반응형.

## 기술 스택

- React 18 + TypeScript + Vite
- TailwindCSS (Toss 스타일 디자인 시스템)
- date-fns (달력 연산)
- lucide-react (일반/카테고리 아이콘)
- simple-icons (실제 브랜드 로고 — 없는 국내 브랜드는 컬러 이니셜 배지로 대체)
- react-router-dom (HashRouter)

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 프로덕션 빌드 (타입 체크 + 번들)
npm run build

# 빌드 결과 미리보기
npm run preview
```

## Vercel 배포 방법

이 프로젝트는 별도 설정 없이 정적 Vite SPA로 배포됩니다. 라우팅은 **HashRouter**를 사용하므로 새로고침(hard refresh) 시에도 경로가 유지됩니다. (추가 안전장치로 `vercel.json`에 SPA rewrite도 포함되어 있습니다.)

1. GitHub 등 저장소에 이 프로젝트를 푸시합니다.
2. [Vercel](https://vercel.com)에서 **New Project** → 저장소를 Import 합니다.
3. Vercel이 Vite를 자동 감지합니다. 기본값을 그대로 사용하세요.
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Deploy**를 누르면 완료됩니다.

> CLI로 배포하려면 프로젝트 루트에서 `npx vercel` 후 안내를 따르면 됩니다.

## 폴더 구조

```
src/
  components/   재사용 UI (BottomSheet, BrandIcon, ServiceCard, ActionCard 등)
  pages/        Home / Calendar / List 페이지
  hooks/        useServices, useToast (Context)
  types/        도메인 타입 정의
  utils/        date, service, insights, storage, categories, iconRegistry
  data/         serviceCatalog(약 100개) + demoSeed
  assets/
```

## 데이터/프라이버시

모든 데이터는 사용자의 브라우저 LocalStorage(`fin_services`, `fin_demo_mode`)에만 저장됩니다. 서버 전송이나 외부 API 호출은 없습니다.
