# 조사 결과 01 — Figma 디자인 분석

- 일시: 2026-12-01
- Figma 파일: `g3lI51s2q7up6iJbFIhxOE` (파일명 "박보경"), 페이지 1개 (`0:1 Page 1`)
- 요청 프롬프트: [prompt-01-figma-research.md](prompt-01-figma-research.md)
- 조사 방법: Figma MCP (`get_metadata`, `get_variable_defs`, `get_design_context`, `get_screenshot`, `get_comments`, `get_libraries`) + 로컬 폴더 확인
- 상태: **조사만 완료. 구현 코드는 작성/수정하지 않았음. 승인 대기.**

---

## 0. 서비스 개요 (화면에서 추론)

제조·현장 데이터를 대상으로 하는 **AI 분석 어시스턴트 채팅 앱**. 메인(질문 입력) → 채팅 응답(그래프 제안) → 그래프 검색 흐름.
사이드바 메뉴: 가이드(book-open) · 채팅 목록(message-square) · 검색(search).

## 1. 화면 목록 (모두 Light 테마, 1440×1024 데스크톱)

| Node ID | 프레임명 | 내용 |
|---|---|---|
| 1003:78 | light/AImain | 인사말 헤딩, 추천 질문 카드 4개, 추천 질문 새로고침, Composer |
| 1009:292 | light/Search-01-Default | 그래프 검색 기본 (인기 키워드 6개, 최근에 만든 그래프 4개) |
| 1010:387 | light/Search-02-Category Open | 도메인 드롭다운 열림 (전체 도메인 / 설비 데이터 / 자재 데이터) |
| 1010:587 | light/Search-03-Filter Open | 기간 드롭다운 열림 (전체 기간 / 최근 7일 / 최근 30일) |
| 1010:782 | light/Search-04-Loading | "'가동률' 검색 중…" + 플레이스홀더 카드 8개 |
| 1010:940 | light/Search-05-Results | "'가동률' 검색 결과 6건" + 정렬(최신순) + 결과 카드 |
| 1010:1094 | light/Search-06-No Results | 결과 없음 + "검색 조건 초기화" + 추천 키워드 |
| 1010:1262 | light/Search-07-Error | 오류(오류 코드 500) + "다시 시도" |
| 1010:1381 | light/Search-08-Offline | 엔진 연결 끊김, 검색 버튼 비활성 + "다시 연결" |
| 1012:973 | light/Chat-CreditReport | 사용자 질문 → 어시스턴트 답변 + 그래프 4종 2×2 그리드 |
| 1013:1051 | light/Chat-CreditReport-02-Carousel | 같은 답변, 그래프 캐러셀(1/4, 이전/다음, 페이지 점) |
| 1013:1292 | light/Chat-CreditReport-03-Accordion | 같은 답변, 그래프 아코디언(첫 항목 펼침 + 인사이트 + "이 그래프로 보고서 만들기") |

캔버스 메모(1005:973): "월별 크레딧 사용량 보고서를 요청하는 채팅화면, 파이·막대 등 3~4가지 그래프를 제안" → 채팅 화면 3종은 **같은 내용의 레이아웃 대안(그리드/캐러셀/아코디언)** 으로 보임.

## 2. 레이아웃 · 그리드

- 프레임: 1440×1024 고정. 배경 `surface-neutral-primary #f4f6f9`.
- **Sidebar**: 좌측 고정, 폭 76, 높이 1024, 흰 배경 + 우측 1px 보더 `#eaeaea`, 상단 패딩 25, 세로 간격 15. 로고 34×34(radius 12) + 아이콘 버튼 28×28. 활성 메뉴는 원형 배경으로 표시(검색/채팅 화면).
- **Content**: 폭 **756** 단일 컬럼, x=380 (사이드바 제외 영역에서 대략 중앙). 메인은 top 245, 검색은 top 140, 채팅은 top 70.
- **System Controls**: 우상단(top 20, right 12) — 엔진 상태 + 라이트/다크 토글.
- **Disclaimer**: "AI가 부정확한 정보를 제공할 수 있습니다." 하단 중앙.
- **그리드**: Figma 레이아웃 그리드 정의 없음. 카드 행은 auto-layout:
  - 추천 질문 카드 4열, gap 12, 카드 높이 112
  - 검색 결과 카드 4열, 그래프 제안 카드 2열(373 + gap 10 + 373)
- 섹션 간 세로 간격은 토큰이 아닌 raw 값(16, 26, 18, 34 등)이 섞여 있음.

## 3. 컬러 토큰 (Figma Variables)

| 토큰 | 값 | 용도 |
|---|---|---|
| surface-neutral-primary | #f4f6f9 | 페이지 배경 |
| surface-neutral-secondary | #ffffff | 카드, 사이드바, Composer |
| surface-neutral-tertiary | #f1f4f8 | 칩/Scope pill 배경 |
| surface-neutral-strong | #6a6e72 | 토글 트랙 등 |
| surface-neutral-strong-inverse | #2b3444 | 차트 진한 색 |
| surface-neutral-inverse | #1a1a1a | 로고 배경 |
| surface-brand-primary | #5b3fe8 | 주요 버튼, 차트 강조 |
| surface-success-primary | #2e7d51 | 연결됨 상태 점 |
| foreground-neutral-primary | #1c1c1c | 본문 강조 |
| foreground-neutral-secondary | #6a6e72 | 보조 텍스트 |
| foreground-neutral-tertiary | #a2a4a7 | 플레이스홀더/비활성 |
| foreground-neutral-inverse | #ffffff | 브랜드 버튼 텍스트 |
| foreground-primary-gradation-highlight-from/to | #a13d99 → #7042db | "이승연님" 그라데이션 |
| foreground-primary-gradation-heading-from/via/to | #121212 → #241c52 → #5733eb | "무엇이 궁금하신가요?" 그라데이션 |
| border-neutral-primary | #dae3ef | 카드/Composer 보더 |
| border-neutral-secondary | #eaeaea | 사이드바 보더 |
| border-neutral-strong | #c2cddd | 강한 보더 |
| icon-neutral-secondary / tertiary | #6a6e72 / #a2a4a7 | 아이콘 |
| icon-neutral-inverse | #ffffff | 브랜드 버튼 아이콘 |
| icon-neutral-on-strong | #f1f4f8 | 토글 아이콘 |

- 이펙트: `Elevation/Raised/Small` = drop-shadow 0 1 3 0 #00000038
- **다크 모드 토큰 값은 확인되지 않음** (토글 컴포넌트 Mode=Dark는 있으나 dark 화면/변수 모드 값 없음).
- 차트 회색 막대(#c5cedd 계열), 오프라인 회색 점 등 일부 색은 토큰 연결 여부 미확인.

## 4. 타이포그래피

폰트 패밀리: **Asta Sans** (단일 패밀리, Regular/Medium/Bold)

| 스타일 | 크기 | 굵기 | 행간 | 자간 |
|---|---|---|---|---|
| Heading/H1 | 28 | 700 | 1.0 | 0 |
| Body/Medium | 14 | 400 | 1.5 | -0.28px (-2%) |
| Body/Small | 13 | 400 | 1.4 | 0 |
| Label/Small | 12 | 500 | 1.5 | 0 |

- 채팅 답변 본문, 차트 제목(약 14~15 Medium), 차트 값 라벨 등 일부 텍스트는 스타일 연결 여부 미확인.
- Asta Sans 한글 글리프 지원 여부 확인 필요 (스크린샷상 한글 렌더링은 정상 → Figma에서는 폰트 폴백일 가능성 있음).

## 5. 간격 · 반경

- Spacing: `scale-05`=5, `scale-10`=10, `scale-15`=15, `scale-20`=20, `scale-25`=25 (5px 단위 스케일)
- Radius: `container-medium`=12 (카드, Composer, 로고), `control-large`=14, `control-full`=9999 (pill 버튼/칩)
- 컴포넌트 설명에 `Radius/Control/XLarge`가 언급되지만 변수 목록에는 없음 → 명칭 불일치.

## 6. 컴포넌트 (Figma 로컬 컴포넌트)

| 컴포넌트 | Variant / 속성 | 비고 |
|---|---|---|
| Button | Type: Main / Alternative / Outlined / Ghost × Size: Medium(32) / Small(28) × State: Default / Disabled × Icon only | pill 형태. 문서 설명은 "3종"이라 했지만 실제 4종(Ghost 추가). Ghost 설명이 Main 설명 복붙 |
| Card/Prompt | State: Default / Disabled | 180×112, 2줄 텍스트 + 하단 아이콘 |
| Status/Engine | Connected / Disconnected | 7px 점 + Label/Small |
| Field/Composer | State: Default / Disabled | 756×158, placeholder, Scope pill, 파일/이미지 첨부, 글자수 0/1000, 전송 버튼 |
| Field/Select | Size: Medium/Small × State: Default/Open/Disabled × Value: Placeholder/Selected | 검색 바의 도메인/기간 선택 |
| Menu/List | Size: Medium(108) / Small(96) | 드롭다운 메뉴, 176 폭 |
| Toggle | Mode: Light/Dark × State: Default/Disabled | 60×28, sun/moon 아이콘 |
| Sidebar | — | 로고 + 3개 nav |
| Logo | — | 34×34 |

화면에만 있고 컴포넌트화 안 된 요소: 검색 바, 키워드 칩, 그래프 결과 카드, 스켈레톤 카드, 빈/오류/오프라인 상태 박스, 채팅 버블(사용자), 어시스턴트 메시지 헤더/상태, 차트 카드(Bar/Line/Pie/Horizontal Bar), 캐러셀 헤더·페이지네이션, 아코디언 아이템.

## 7. 이미지 · 아이콘 · 에셋

- **래스터 이미지 없음**. 모든 그래픽은 벡터(SVG)이며 차트도 벡터 도형으로 그려짐(데이터 기반으로 재구현 대상).
- 아이콘 15종 (14×14, stroke 1, "시안에서 추출·정규화"): arrow-right, chevron-down, refresh-cw, circle-plus, image, layers, search, book-open, message-square, activity, file-text, trending-up, shield-check + sun, moon(16×16).
  - 이름·형태가 **Lucide 아이콘 세트와 일치** → `lucide` 패키지로 대체 가능성 높음(라이선스 ISC).
- 로고: 34×34 벡터(흰 "S" 모양 심볼, 검정 라운드 배경).
- 숨김 레이어: 사이드바 하단 `icon (숨김)` 21×21, `Avatar (숨김)` 32×32 → 향후 설정/프로필 영역 예정으로 보임.
- 에셋 다운로드 URL은 7일 후 만료 → 구현 시 로컬로 다운로드 필요.

## 8. 인터랙션 (화면 상태에서 도출)

| 영역 | 인터랙션 |
|---|---|
| 추천 질문 카드 | 클릭 시 질문 입력/전송 (Disabled 상태 존재) |
| 추천 질문 새로고침 | 카드 목록 재요청 |
| Composer | 텍스트 입력, 0/1000 글자수, 전송(입력 없을 때 비활성 여부 미정), 파일·이미지 첨부, 도메인 Scope 선택 |
| 테마 토글 | Light/Dark 전환 |
| 엔진 상태 | 연결됨/연결 끊김 표시. 끊김 시 검색 버튼 비활성, "다시 연결" |
| 검색 | 도메인/기간 드롭다운, 키워드 입력, 검색 버튼, 인기 키워드 칩 클릭, 전체 보기, 정렬(최신순), 로딩/결과/결과없음/오류/오프라인 상태 |
| 채팅 응답 | 어시스턴트 상태("분석 완료 · 크레딧 사용 내역 11개월 · 6초"), 그래프 4종 제안 |
| 캐러셀 | 이전/다음 버튼, 1/4 표시, 페이지 점 4개 (한 번에 2장 표시, 스크롤 단위 불명) |
| 아코디언 | 항목 펼침/접힘(단일 펼침 추정), "이 그래프로 보고서 만들기" CTA |
| 답변 액션 | 다시 답변 받기, 데이터 표로 보기 |

- Hover / Focus / Pressed 상태는 디자인에 **없음** (Default/Disabled/Open만 존재).
- 프로토타입 연결, 애니메이션/모션 정보 없음 (`hasMotion` 표시 없음).

## 9. 반응형

- **1440 데스크톱 단일 사이즈만 존재**. 태블릿/모바일 프레임, 브레이크포인트 정의, Figma 레이아웃 그리드 없음.
- 콘텐츠 폭 756 고정 + 사이드바 76 고정 구조라 `max-width: 756px` 중앙 정렬로 데스크톱 대응은 쉬움. 좁은 화면에서의 사이드바·카드 4열 처리 규칙은 결정 필요.

## 10. 로컬 프로젝트 (기술 스택 · 폴더 · MD 규칙 · 재사용 코드)

- 작업 폴더 `C:\Users\YUHAN\Downloads\chat app` 은 **완전히 비어 있음** (이번 조사로 `docs/` 폴더만 생성).
- git 저장소 아님. `package.json`, 소스, 설정 파일 없음 → **기술 스택 미정**.
- `CLAUDE.md`, `README.md`, `AGENTS.md` 등 **기존 MD 규칙 없음**. 상위 폴더에도 MD 없음.
- 재사용할 코드/컴포넌트 없음. Figma Code Connect 매핑 없음, Figma에 연결된 외부 라이브러리 없음(로컬 컴포넌트만 사용).
- Figma 코멘트 0개.
- 참고: Figma MCP가 생성하는 참조 코드는 React + Tailwind 형식이며 CSS 변수명이 토큰명과 1:1 대응(`--surface-brand-primary` 등) → 어떤 스택이든 CSS 변수로 토큰을 옮기기 쉬움.

---

## 11. 정리표

### 11-1. 확인된 사실

| # | 항목 | 내용 | 근거 |
|---|---|---|---|
| F1 | 화면 | Light 테마 12개 화면(메인 1, 검색 8, 채팅 3) | get_metadata |
| F2 | 캔버스 | 1440×1024 데스크톱 고정 | get_metadata |
| F3 | 레이아웃 | 사이드바 76 + 콘텐츠 756 단일 컬럼 | design_context |
| F4 | 컬러 | 시맨틱 컬러 토큰 약 25개, 브랜드 #5b3fe8 | get_variable_defs |
| F5 | 폰트 | Asta Sans, 텍스트 스타일 4개 (H1/Body M/Body S/Label S) | get_variable_defs |
| F6 | 간격/반경 | spacing 5단계(5~25), radius 12/14/9999 | get_variable_defs |
| F7 | 이펙트 | Elevation/Raised/Small 1개 | get_variable_defs |
| F8 | 컴포넌트 | Button, Card/Prompt, Status/Engine, Field/Composer, Field/Select, Menu/List, Toggle, Sidebar, Logo | get_metadata |
| F9 | 아이콘 | 14px Lucide 계열 13종 + sun/moon | 컴포넌트 설명 |
| F10 | 이미지 | 래스터 이미지 없음, 차트는 벡터 | metadata/screenshot |
| F11 | 상태 화면 | 검색 로딩/결과/없음/오류/오프라인, 드롭다운 열림 | screenshot |
| F12 | 차트 | 막대, 꺾은선, 파이, 가로 막대 4종 × 그리드/캐러셀/아코디언 3안 | screenshot |
| F13 | 로컬 | 빈 폴더, 스택·MD 규칙·재사용 코드 없음 | 파일 목록 |

### 11-2. 누락 정보 (결정/추가 자료 필요)

| # | 항목 | 필요한 결정 |
|---|---|---|
| M1 | 기술 스택 | React/Next.js/Vue/순수 HTML 중 무엇? TypeScript 여부, 스타일링(Tailwind/CSS Modules/CSS 변수) |
| M2 | 차트 라이브러리 | Recharts/Chart.js/ECharts/직접 SVG 중 선택 |
| M3 | 다크 모드 | 토글은 있으나 다크 토큰 값/화면 없음 → 범위 제외 또는 값 정의 필요 |
| M4 | 반응형 | 태블릿/모바일 디자인, 브레이크포인트 없음 |
| M5 | 인터랙션 상태 | Hover/Focus/Pressed/Active 스타일 없음 |
| M6 | 채팅 레이아웃 3안 | 그리드/캐러셀/아코디언 중 최종안, 또는 전부 구현? |
| M7 | 미설계 화면 | 가이드 페이지, 채팅 목록, 채팅 진행 중(스트리밍/로딩), 데이터 표로 보기, 보고서 만들기 결과, 파일 첨부 후 상태 |
| M8 | 백엔드/API | 분석 엔진·LLM·검색 API, 엔진 연결 상태 체크 방식, 목업 데이터로 진행할지 |
| M9 | 폰트 라이선스/파일 | Asta Sans 웹폰트 입수 경로, 한글 글리프 지원 여부, 대체 한글 폰트 |
| M10 | 숨김 요소 | 사이드바 하단 icon/Avatar 사용 여부 |
| M11 | 토큰 연결 | 섹션 간 raw 간격(16/26/18/34), 차트 색, 버튼 흰색 라벨(설명상 raw #FFFFFF) |
| M12 | 접근성 | 대비(#a2a4a7 on #f4f6f9 텍스트), 키보드 내비게이션 기준 |

### 11-3. 위험 요소

| # | 위험 | 영향 | 대응안 |
|---|---|---|---|
| R1 | 스택·규칙이 전혀 없음 | 구조를 처음부터 정해야 하고 이후 변경 비용 큼 | 구현 전 스택/폴더 구조 확정 + CLAUDE.md 작성 |
| R2 | Asta Sans 한글 미지원 가능성 | 실제 렌더링이 Figma와 달라짐 | 폰트 확인 후 Pretendard 등 한글 폴백 지정 |
| R3 | 다크 모드 값 없음 | 토글이 동작하지 않거나 임의 색상 생성 | 1차 범위에서 다크 제외 또는 토큰 값 요청 |
| R4 | 반응형 미정의 | 1440 외 해상도에서 레이아웃 깨짐 | 최소 지원 폭 합의, 임의 규칙 문서화 |
| R5 | 차트가 벡터 도형 | 그대로 쓰면 데이터 연동 불가 | 차트 라이브러리/SVG로 데이터 기반 재구현 |
| R6 | Figma 에셋 URL 7일 만료 | 늦게 받으면 재요청 필요 | 구현 시작 시 즉시 로컬 저장 (또는 Lucide 사용) |
| R7 | 컴포넌트 문서 불일치 (Button 3종↔4종, Ghost 설명 복붙, XLarge↔full) | 잘못된 스펙 구현 | 실제 variant 기준으로 구현, 디자이너 확인 |
| R8 | Hover/Focus 미정의 | 임의 스타일 → 디자인 불일치, 접근성 저하 | 기본 규칙 제안 후 승인 |
| R9 | 채팅 3안 공존 | 범위 확대 | 최종안 1개 선택 또는 토글 가능한 구조 |
| R10 | 실제 데이터/API 없음 | 화면만 완성되고 동작 검증 불가 | 목업 데이터 + API 인터페이스 분리 |
| R11 | 낮은 대비 텍스트 | WCAG AA 미달 가능 | 대비 검사 후 보고 |

---

## 12. 결정 사항

| 날짜 | 항목 | 결정 |
|---|---|---|
| 2026-12-01 | M1 기술 스택 | **React + TypeScript + Vite** |
| 2026-12-01 | M2 차트 라이브러리 | **Recharts** |
| 2026-12-01 | M3 다크 모드 | **1차 범위 제외** — 토글 UI만 두고, CSS 변수 구조는 다크 추가가 가능하게 준비 |
| 2026-12-01 | M6 채팅 그래프 배치 | **그리드·캐러셀·아코디언 3안 모두 구현**, 전환 가능한 컴포넌트로 |
| 2026-12-01 | 검증 D1~D4 | **현재 구현 유지** (결과 2행 카드 폭, 캐러셀 4단계, 보조 텍스트 색, 모바일 사이드바) — [verification-01.md](verification-01.md) §6 |

미결정(구현 시 기본값으로 진행, 별도 지시 없으면): 반응형은 데스크톱 우선(최소 폭 합의 전까지 756 중앙 정렬), Hover/Focus는 기본 규칙 제안, API는 목업 데이터, 한글 폰트 폴백은 Pretendard 검토.

### 구현 중 확인된 사실 (2026-12-01)
- **Asta Sans는 Google Fonts에 있고 한글 서브셋을 제공** → R2(한글 미지원) 해소. Pretendard는 폴백으로만 지정.
- Node.js가 없어 winget으로 Node.js LTS(v26.14.0) 설치 후 진행.
- 미설계 영역의 임시 구현: 답변 생성 중 상태, "데이터 표로 보기" 표, "이 그래프로 보고서 만들기" 응답, 첨부 파일 칩, 가이드 메뉴(비활성), 추천 질문 2번째 세트, 정렬 옵션 "오래된순".
- 구현 결과와 검증 내역: [implementation-01.md](implementation-01.md)

## 13. 다음 단계 제안 (승인 후 진행)

1. M1·M2·M3·M6 결정 (스택, 차트 라이브러리, 다크 모드 범위, 채팅 레이아웃안)
2. 프로젝트 초기화 + `CLAUDE.md` 규칙 작성 + 토큰을 CSS 변수로 이관
3. 아이콘/로고 에셋 로컬화, 공통 컴포넌트(Button, Select, Menu, Toggle, Card, Composer, Status) 구현
4. 화면 구현: 메인 → 채팅 응답 → 검색(상태 8종)
5. Figma 스크린샷 대비 시각 검증
