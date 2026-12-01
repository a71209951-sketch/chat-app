# CLAUDE.md — 분석 어시스턴트 채팅 앱

Figma `g3lI51s2q7up6iJbFIhxOE` (파일명 "박보경") 시안을 구현한 프론트엔드. 조사·결정 기록은 [docs/](docs/)에 있다.

## 명령어

```powershell
npm run dev     # http://localhost:5173 (개발용 DEV 패널 포함)
npm run build   # tsc -b + vite build
npm run lint
```

URL 파라미터로 초기 화면 지정: `?view=home|chat|search`, `?layout=grid|carousel|accordion`.

## 스택

- React 19 + TypeScript + Vite 6
- 스타일: **CSS Modules + CSS 변수** (Tailwind 사용 안 함)
- 차트: Recharts 2
- 상태: React state + Context(`src/context/AppContext.tsx`), 라우터 없음(`App.tsx`의 view 상태)
- API: `src/api/mockApi.ts` 목업. 실제 백엔드 연결 시 이 파일만 교체

## 폴더 구조

```
src/
  api/            목업 API (searchGraphs, askAssistant, reconnectEngine)
  assets/figma/   Figma에서 내보낸 SVG (아이콘, 로고, 토글, 상태 점)
  components/     공통 UI — Figma 컴포넌트와 1:1 대응
    Button, Card, Composer, Menu, Select, Sidebar, StatusEngine, ThemeToggle,
    StateBox, AppLayout(+Disclaimer), Icon, charts/
  context/        앱 전역 상태 (엔진 연결, 테마)
  data/           목업 데이터 (Figma 문구·수치 그대로)
  features/       화면 단위 — home, chat, search, dev(개발 전용 패널)
  hooks/
  styles/         tokens.css(Figma Variables), global.css(텍스트 스타일)
```

## 규칙

### 디자인 토큰
- 색·간격·반경은 **반드시 `src/styles/tokens.css`의 CSS 변수**를 사용한다. hex 하드코딩 금지.
  - 예외: Figma에서 토큰이 아닌 raw 값(섹션 간격 16/26/18/34, 레이아웃 폭 76/756 등)은 해당 CSS에 주석으로 출처를 남긴다.
- 변수명은 Figma Variable 이름과 1:1 (`Surface/Brand/Primary` → `--surface-brand-primary`).
- 텍스트는 전역 클래스 `text-heading-h1 | text-body-medium | text-body-small | text-label-small`(Figma Text Styles)을 쓴다.
- Recharts처럼 SVG 속성에 색을 넣어야 할 때는 `useTokenColors()`로 CSS 변수를 읽는다.

### 아이콘·에셋
- 아이콘은 `<Icon name tone />`만 사용. 파일은 `src/assets/figma/`의 Figma 내보내기 SVG 그대로이며 **수정·재작성 금지**.
- tone: `default`(#6A6E72) / `disabled`(#A2A4A7) / `inverse`(#FFF). Figma에 disabled 변형이 없는 아이콘은 opacity 0.6으로 근사.
- 새 아이콘은 Figma `Icon/*` 컴포넌트(14×14, stroke 1)에서 내보내 추가한다. Figma MCP 에셋 URL은 7일 후 만료되므로 받자마자 로컬 저장.

### 컴포넌트
- Figma 컴포넌트에 대응하는 공통 컴포넌트를 먼저 재사용한다. 새로 만들 때는 파일 상단 주석에 Figma 노드 ID를 남긴다.
- 컴포넌트 폴더 = `Name/Name.tsx` + `Name/Name.module.css`.
- 클래스 결합은 배열 `.join(' ')` 패턴(외부 유틸 없음).

### 인터랙션 (Figma 미정의 → 이 규칙을 따른다)
- Hover: Ghost/메뉴 항목 → 배경 `--surface-neutral-tertiary`, Outlined/카드/Select → 보더 `--border-neutral-strong`, Main → `filter: brightness(0.92)`.
- Focus: `:focus-visible`에 `--focus-ring`(브랜드색 2px 링). 텍스트 입력은 컨테이너 보더를 strong으로.
- Disabled: 배경 `--surface-neutral-primary`, 텍스트·아이콘 tertiary.
- 전환 시간 0.15s, `prefers-reduced-motion` 존중.

### 접근성
- 아이콘 전용 버튼은 `aria-label` 필수. 드롭다운은 `listbox/option` + 방향키·Esc 지원.
- 상태 변화(검색 결과 수, 캐러셀 위치, 답변 생성)는 `aria-live`로 알린다.

### 범위·결정 (2026-12-01)
- 다크 모드: 토큰 값이 없어 제외. 토글은 `<html data-theme>`만 바꾼다. 추가 시 tokens.css에 `[data-theme='dark']` 블록 작성.
- 반응형: 1440 데스크톱 기준, 콘텐츠 `max-width: 756px` 중앙 정렬. 720px 이하에서 카드 그리드 2열, 그래프 카드 1열, 캐러셀 1장씩, Composer·검색바 줄바꿈. 어떤 폭에서도 가로 스크롤·잘림이 없어야 한다.
- 보더: Figma에서 보더가 레이아웃에 포함된 요소(Outlined 버튼, 카드)만 실제 `border`를 쓴다. 보더 없는 상태에서 나타나는 보더(Select 열림·비활성, hover)는 `box-shadow: inset`으로 그려 크기를 유지한다.
- 검증 기록: [docs/verification-01.md](docs/verification-01.md)
- 승인된 Figma와의 차이 (2026-12-01, 유지 결정): 검색 결과 2행 카드도 4열 그리드 폭 유지 · 캐러셀은 Figma 표기대로 4단계(4/4에서 1장 표시) · 보조 텍스트 #a2a4a7 그대로(대비 미달은 디자이너 결정 대기) · 모바일에서도 사이드바 76px 유지. 이 항목은 별도 지시 없이 바꾸지 않는다.
- 채팅 그래프 제안: 그리드·캐러셀·아코디언 3안 모두 구현(`ChartSuggestions`의 `layout` prop).
- `DevPanel`은 `import.meta.env.DEV`에서만 렌더링되는 Figma 외 도구다. 프로덕션 UI에 넣지 않는다.
