# 검증 01 — Figma 원본 대비 웹 구현 검증

- 일시: 2026-12-01
- 요청: [prompt-02-verification.md](prompt-02-verification.md)
- 대상: 커밋 `ae95f57` + 이번 검증 중 수정분(미커밋)
- 환경: Vite dev 서버(localhost:5173), Claude 내장 브라우저(Chromium) 뷰포트 에뮬레이션
  - PC 1440×1024 · 태블릿 768×1024 · 모바일 375×812 (모바일 UA·터치 에뮬레이션, 실기기 아님)
- 증빙 이미지: [verification/](verification/) (Figma 원본 `figma-*.png`, 브라우저 `web-*.jpg`)

## 판정 기준

| 판정 | 의미 |
|---|---|
| **Pass** | 측정·조작으로 확인했고 기준 충족 (위치·크기 오차 ≤ 1px) |
| **Fail** | 확인했고 기준 미달 → 수정 대상 |
| **Warning** | 동작은 하나 오차 1~3px, 디자인 원본 자체의 문제, 또는 승인이 필요한 차이 |
| **Not tested** | 이번 환경에서 확인하지 못함 (Pass로 간주하지 않음) |
| **N/A** | 범위 밖(승인된 결정으로 제외) 또는 해당 요소 없음 |

측정 방법: Figma `get_metadata` 좌표(프레임 기준 절대 좌표)와 브라우저 `getBoundingClientRect()` / `getComputedStyle()` 값을 직접 비교. 시각 비교는 Figma `get_screenshot`과 브라우저 스크린샷을 나란히 확인.

---

## 1. 수정 내역 (발견 → 수정 → 재검증)

| # | 발견 내용 | 1차 판정 | 원인 | 수정 | 재검증 |
|---|---|---|---|---|---|
| F1 | 채팅 화면 대화 전체가 Figma보다 **25px 위**에 위치 (AI 턴 y 171.6 ↔ 197, 그래프 카드 328 ↔ 353) | Fail | 자동 스크롤용 빈 `<div>`가 flex gap 25px을 하나 더 만듦 | 빈 요소 제거, `scrollTop`으로 스크롤 ([ChatPage.tsx](../src/features/chat/ChatPage.tsx)) | **Pass** — 말풍선 128.6(129), AI 턴 196.6(197), 카드 353/549, 액션 750 |
| F2 | 모바일 375에서 **보내기 버튼 잘림**, 페이지 가로 스크롤 24px | Fail | Composer 하단 줄(첨부 2개+글자수+보내기)이 줄바꿈 없음 | ≤720px에서 줄바꿈·패딩 축소 ([Composer.module.css](../src/components/Composer/Composer.module.css)) | **Pass** — scrollWidth 375, 보내기 x 311~343 |
| F3 | Select·검색 버튼·키워드 칩 폭이 Figma보다 1.4~1.7px 넓음 (도메인 121.7↔120, 검색 64.4↔63) | Warning | Figma에 없는 투명 1px 보더가 레이아웃에 포함 | Main/Alternative/Ghost 버튼·Select 기본 상태 보더 제거, 열림/비활성 보더는 inset 그림자로 ([Button.module.css](../src/components/Button/Button.module.css), [Select.module.css](../src/components/Select/Select.module.css)) | **Pass** — 도메인 119.7, 기간 89, 검색 62.4, 새로고침 134.4(135) |
| F4 | 키워드 칩 순번-키워드 간격이 Figma와 다름 | Warning | `gap: 0.6em` 사용 (Figma는 공백 2칸 whitespace-pre) | 텍스트 `"1  설비 가동률"` + `white-space: pre` | **Pass** — 칩 폭 93.6/94.6/95.1/95.2/106.1/109.4 (Figma 94/95/96/96/107/110) |
| F5 | 정렬 버튼 폭 69.8 ↔ Figma 73 | Warning | 글자 크기 12px 사용 (Figma 13px Body/Small) | ghost Select도 size 기준 텍스트 스타일 | **Pass** — x 1063.6 w72.4 (1063/73) |
| F6 | 파이 범례가 세로 12px 위에 붙음 (모바일 대응 수정 중 발생한 회귀) | Fail | `.legend`의 `margin: 0`이 `margin-top: 12px`를 덮음 | `margin: 12px 0 0` | **Pass** — 범례 (190, 12) = Figma |
| F7 | 모바일에서 파이 범례가 카드 밖으로 넘칠 구조(절대 위치 40/190) | Fail(예방) | 고정 좌표 배치 | flex + padding 40 + gap 50(데스크톱 동일 좌표), ≤720px 축소 | **Pass** — PC (40,0)/(190,12) 유지, 모바일 범례 우측 334 < 카드 359 |
| F8 | 모바일 검색 입력칸 폭 64px | Fail | 줄바꿈 시 입력칸 최소 폭 없음 | ≤720px `flex: 1 1 140px` | **Pass** — 입력칸 141px |
| F9 | 모바일에서 카드 문구 4줄 줄바꿈 시 아이콘과 겹칠 위험 (높이 112 고정) | Fail(예방) | `height: 112px` 고정 | `min-height: 112px` + gap 10 | **Pass** — PC 112 유지, 모바일 128로 늘어나고 겹침 없음 |
| F10 | 추천 질문 카드 버튼의 접근성 이름이 접근성 트리에 비어 보임 | Warning | `<br>`로 나뉜 텍스트 | `aria-label` 추가 | **Pass** |

수정 후 `npm run build` / `npm run lint` 통과. 콘솔 오류 0건.

---

## 2. PC 1440×1024 — Figma 비교

### 2-1. 메인 (light/AImain)

| 항목 | Figma | 웹 | 판정 | 근거 |
|---|---|---|---|---|
| 콘텐츠 시작 위치 | x380 y245 | x380 y245 | Pass | h1 rect |
| 인사말 1줄 폭 | 235 | 234.2 | Pass | 0.8px |
| 보조 문구 | y301 h58 | y301 h58 | Pass | |
| 추천 카드 4개 | x380/572/764/956, 180×112 | 동일 | Pass | |
| 새로고침 버튼 | y515 w135 | y515 w134.4 | Pass | F3 이후 |
| Composer | y577 756×158, 패딩 20/20/25 | 동일 | Pass | |
| Scope pill / 보내기 | y598 / y682 32×32 | 598 / 682 | Pass | |
| 디스클레이머 | y790 가운데 | 텍스트 top 790, center | Pass | |
| 시스템 컨트롤 | x1265 y20 163×28, 토글 x1368 | 1265.2/20/162.8, 1368 | Pass | |
| 사이드바 | 76×1024, 흰색, 우측 #eaeaea | 동일 | Pass | |
| 로고 / 메뉴 | 로고 34×34 y25, 메뉴 28×28 y74/117/160 | 로고 x20.5(Figma 21), 메뉴 동일 | Pass | 0.5px (보더 1px 포함 중앙 정렬) |
| 폰트 | Asta Sans 28/700/1.0 · 14/400/1.5/-0.28 · 12/500/1.5 · 13/400/1.4 | computed 동일, `document.fonts.check` true | Pass | |
| 컬러 | 배경 #f4f6f9, 카드 보더 #dae3ef, 텍스트 #1c1c1c/#6a6e72/#a2a4a7, 브랜드 #5b3fe8 | computed 동일 | Pass | |
| 헤딩 그라데이션 | #a13d99→#7042db / #121212→#241c52(50%)→#5733eb | 동일 linear-gradient | Pass | |
| 이미지·아이콘 | Figma SVG 16개 | 16개 모두 로드(naturalWidth>0) | Pass | |
| 시각 비교 | [figma-main.png](verification/figma-main.png) | [web-pc-main.jpg](verification/web-pc-main.jpg) | Pass | 구성·배치 일치 |

### 2-2. 채팅 (Chat-CreditReport 3안)

| 항목 | Figma | 웹 | 판정 | 근거 |
|---|---|---|---|---|
| 말풍선 | x670 y129 466×43 | 670.9/128.6/465.1×43 | Pass | F1 수정 후 |
| AI 턴 시작 / 높이 | y197 / 581 | 196.6 / 581.4 | Pass | F1 수정 후 |
| 그래프 카드 4개 | 373×186, y353/549, x380/763 | 동일 | Pass | |
| 카드 헤더 / 차트 영역 | 헤더 x+16 y+16 h44, 차트 x+16 y+70 h100 | 동일 | Pass | |
| 월별 막대 높이 | 41,45,50,52,49,56,60,55,66,78,64 | 40.9,44.8,49.9,52.4,48.6,56.3,60.1,55,66.5,78,63.9 | Pass | ≤0.6px |
| 월별 막대 x 위치 | 6~317 (간격 31.1) | 5~315 (간격 31) | Warning | 오른쪽으로 갈수록 최대 2px 누적 — Recharts 밴드 계산(승인된 차트 라이브러리) |
| 파이 / 범례 위치 | (40,0) 100×100 / (190,12) | 동일 | Pass | F6 수정 후 |
| 액션 버튼 | y750, 113/124 폭 | 750, 112.2/123.3 | Pass | |
| Composer / 디스클레이머 | y803 / y981 | 803 / 981 | Pass | |
| 캐러셀 헤더·뷰포트·점 | y494 / y532 / 점 x733 y728 | 동일 | Pass | |
| 아코디언 | y396 h339, 본문 x396 y448 h115, 인사이트 x764 | 동일 | Pass | 2~4번 항목 y 1px 차(보더 위치) |
| 시각 비교 | [grid](verification/figma-chat-grid.png) · [carousel](verification/figma-chat-carousel.png) · [accordion](verification/figma-chat-accordion.png) | [web-pc-chat-grid.jpg](verification/web-pc-chat-grid.jpg) | Pass | |

### 2-3. 그래프 검색 (Search-01 ~ 08)

| 항목 | Figma | 웹 | 판정 | 근거 |
|---|---|---|---|---|
| 제목 / 설명 / 검색바 | y140 / y183 / y229 756×54 | 동일 | Pass | |
| 검색 아이콘 | x401 y249 | 401 / 249 | Pass | |
| 도메인·기간 Select | x425 w120 / x555 w90 | 425 w119.7 / 554.7 w89 | Pass | F3 이후 |
| 입력칸 | x655 w397 | 653.7 w398.9 | Warning | 1.3px — 앞 요소 글자 폭 렌더링 차 |
| 검색 버튼 | x1062 63×32 | 1062.6 62.4×32 | Pass | |
| 인기 키워드 칩 x 위치 | 380/484/589/695/801/918 | 380/483.6/588.2/693.3/798.5/914.6 | Warning | 칩 폭은 ≤0.9px이나 6개 누적 최대 3.4px — 브라우저 글꼴 렌더링 차 |
| 최근 그래프 카드 | y427, 181.5×112 ×4 | 427.2, 181.5×112 | Pass | |
| 로딩 (04) | 헤더 y308, 카드 y336/458 | 308 / 336.2 / 458.2 | Pass | |
| 결과 (05) 헤더·정렬 | y308 h28, 정렬 x1063 w73 | 308, 1063.6 w72.4 | Pass | F5 이후 |
| 결과 (05) 카드 1행 | y346, 181.5 ×4 | 동일 | Pass | |
| 결과 (05) 카드 2행 | y468, **197.5** ×2 (x380/587.5) | y468, 181.5 ×2 (x380/571.5) | Warning | Figma 2행만 폭이 다름(그리드 불일치). 웹은 4열 그리드 유지 → **결정 필요 D1** |
| 결과 없음 (06) | 박스 y308 h186, 버튼 x695 y440 w126, 키워드 y519 | 308/186, 695.3/440/125.3, 519 | Pass | |
| 오류 (07) | 박스 h186, 버튼 x713.5 y440 w89 | 186, 713.6/440/88.7 | Pass | |
| 오프라인 (08) | 박스 h172, 버튼 y426, 시스템 컨트롤 x1251 w177 | 172, 426, 1252 w176 | Pass | |
| 드롭다운 (02/03) | 메뉴 x425 y277, 176폭 | 스크린샷 대조 일치 | Pass | [figma](verification/figma-search-02-category.png) |
| 시각 비교 | [05](verification/figma-search-05-results.png) · [06](verification/figma-search-06-empty.png) · [07](verification/figma-search-07-error.png) · [08](verification/figma-search-08-offline.png) | [web-pc-search-default.jpg](verification/web-pc-search-default.jpg) | Pass | |

---

## 3. 기능 테스트 — PC

| 영역 | 테스트 | 판정 | 근거 |
|---|---|---|---|
| 내비게이션 | 홈·채팅 목록·검색 이동, 활성 표시(`aria-current`) | Pass | 각 화면 h1/콘텐츠 전환 확인 |
| 내비게이션 | 가이드(준비 중) 클릭 시 이동 없음 | Pass | 화면 유지 |
| 내비게이션 | 채팅 → 검색 → 채팅 이동 후 대화 유지 | Pass | 그래프 카드 4개 유지 |
| 링크 | 외부/내부 `<a>` 하이퍼링크 | N/A | 디자인·구현에 하이퍼링크 없음 |
| 입력 | 글자 수 카운터 `3/1000`, `maxLength` 1000 | Pass | |
| 입력 | 공백만 입력 후 Enter → 전송 안 됨 | Pass | |
| 입력 | Shift+Enter → 전송 안 됨 | Pass | |
| 입력 | 한글 조합 중 Enter(isComposing) → 전송 안 됨 | Pass | 합성 이벤트로 확인 |
| 입력 | 실제 한글 IME로 타이핑 | Not tested | 자동화 환경에서 OS IME 사용 불가 |
| 입력 | 파일 첨부 → 칩 표시 → 취소 | Pass | DataTransfer로 파일 주입 |
| 입력 | OS 파일 선택 창 열기 | Not tested | 네이티브 대화상자는 자동화 불가 |
| 입력 | 도메인 Select: 열기, ↓ 이동, Esc 닫기 후 포커스 복귀, 선택, 바깥 클릭 닫기 | Pass | |
| 상태 | 추천 질문 새로고침 2세트 순환 | Pass | |
| 상태 | 추천 카드 클릭 → 채팅 이동 → 작성 중(`aria-busy`) → 완료, 그래프 4개 | Pass | |
| 상태 | 다시 답변 받기 → 작성 중 → 완료 | Pass | |
| 상태 | 데이터 표로 보기 열기/닫기 (표 3개) | Pass | 미설계 영역 |
| 상태 | 테마 토글: `aria-checked`, `data-theme=dark`, 토글 이미지 교체 | Pass | 색 전환은 범위 제외 |
| 상태 | 다크 모드 색상 | N/A | 승인된 결정으로 제외 |
| 캐러셀 | 1/4 이전 비활성 → 다음 3회 → 4/4 다음 비활성, 점 클릭 이동, 숨김 슬라이드 `aria-hidden` | Pass | |
| 캐러셀 | 4/4에서 마지막 카드 1장 + 오른쪽 절반 빈 공간 | Warning | Figma에 4/4 화면 없음. 표시 방식 → **결정 필요 D2** |
| 아코디언 | 단일 펼침, 다른 항목 클릭 시 전환, 다시 클릭 시 모두 접힘 | Pass | |
| 아코디언 | 이 그래프로 보고서 만들기 → 사용자 메시지 + 텍스트 답변 | Pass | 미설계 영역 |
| 검색 | 키워드 칩 클릭 → 입력 반영·검색 | Pass | |
| 검색 | 설비+최근 7일+"가동률" → 2건 / 자재 → 1건 | Pass | 목업 필터 |
| 검색 | 정렬 최신순 ↔ 오래된순 (9건 날짜 순서) | Pass | |
| 검색 | 연속 검색 시 마지막 요청만 반영 | Pass | |
| 검색 | 결과 없음 → 조건 초기화(입력·도메인·기간 초기화, 입력칸 포커스) | Pass | |
| 검색 | 전체 보기 / 공백 검색 → 전체 9건 | Pass | |
| 검색 | 오류 500 → 다시 시도 → 정상 결과 | Pass | DEV 패널 시뮬레이션 |
| 검색 | 오프라인: 입력·Select·검색 비활성, 상단 "연결 끊김" → 다시 연결(연결 중…) → 활성 복귀 | Pass | |
| 메인 | 오프라인 시 추천 카드·새로고침·Composer 비활성 | Pass | 스크린샷 대조 |
| 상호작용 | Hover 스타일 | Not tested | CSS 규칙만 존재, 실제 hover 화면 미확인 |
| 접근성 | 키보드 Tab 순서 전체 | Not tested | Select 키보드만 확인 |
| 접근성 | 보조 텍스트 #a2a4a7 대비 (배경 #f4f6f9 약 2.3:1, 흰색 약 2.5:1) | Warning | WCAG AA(4.5:1) 미달 — Figma 토큰 값 문제 → **결정 필요 D3** |
| 콘솔 | 오류·경고 | Pass | 0건 |

---

## 4. 반응형 — 모바일 375×812 · 태블릿 768×1024

| 화면 | 테스트 | 판정 | 근거 |
|---|---|---|---|
| Figma 대비 | 모바일·태블릿 원본 | N/A | Figma에 해당 프레임 없음 |
| 메인 (모바일) | 가로 잘림 / 스크롤 | Pass | F2 수정 전 Fail([before](verification/web-mobile-main-before-fix.jpg)) → scrollWidth 375 |
| 메인 (모바일) | 카드 2열, 보내기 버튼 화면 안 | Pass | x 311~343 |
| 채팅 (모바일) | 질문 전송 → 답변, 자동 스크롤 맨 아래 | Pass | [after](verification/web-mobile-chat-after-fix.jpg) |
| 채팅 (모바일) | 그래프 1열, 잘림 없음 | Pass | 카드 267px |
| 채팅 (모바일) | 캐러셀 1장씩 이동, 잘림 없음 | Pass | 다음 클릭 후 보이는 슬라이드 1장(267px) |
| 채팅 (모바일) | 아코디언 본문 세로 배치, 잘림 없음 | Pass | |
| 검색 (모바일) | 검색바 줄바꿈, 입력칸 141px, 잘림 없음 | Pass | F8 수정 전 64px([before](verification/web-mobile-search-before-fix.jpg)) |
| 검색 (모바일) | 결과 없음 상태 | Pass | 박스 화면 안 |
| 검색 (모바일) | 카드 문구 줄바꿈 시 겹침 | Pass | F9 이후 |
| 공통 (모바일) | 사이드바 76px 고정으로 콘텐츠 폭 267px | Warning | 동작은 정상이나 공간 효율 낮음, 모바일 내비 디자인 없음 → **결정 필요 D4** |
| 태블릿 768 | 메인·채팅·검색 가로 넘침 | Pass | scrollWidth 768, 넘침 0 |
| 태블릿 768 | 차트 카드 내부 여백 침범 | Pass | 꺾은선 라벨·범례가 카드 패딩 안쪽 3px 침범, 잘림 없음 |
| 실기기 | iOS Safari / Android Chrome 실기기, 터치 제스처(캐러셀 스와이프) | Not tested | 에뮬레이션만 수행. 스와이프는 미구현 |

---

## 5. 요약

| 판정 | 개수 |
|---|---|
| Fail → 수정 후 Pass | 6 (F1, F2, F6, F7, F8, F9) |
| Warning → 수정 후 Pass | 4 (F3, F4, F5, F10) |
| 현재 Fail | 0 |
| Warning (남음) | 7 — 막대 x 누적 2px, 입력칸 1.3px, 키워드 칩 누적 3.4px, 결과 2행 카드 폭(D1), 캐러셀 4/4(D2), 대비(D3), 모바일 사이드바(D4) |
| Not tested | 6 — 실제 IME, OS 파일 창, Hover 화면, Tab 순서 전체, 실기기, 터치 스와이프 |
| N/A | 4 — 하이퍼링크, 다크 모드, 모바일/태블릿 Figma 원본 |

## 6. 승인이 필요했던 결정

> **2026-12-01 사용자 결정: D1~D4 모두 현재 구현 유지.** 코드 변경 없음. 해당 Warning 4건은 "승인된 차이"로 남긴다.

| ID | 내용 | 현재 구현 | 선택지 |
|---|---|---|---|
| D1 | Search-05 결과 2행 카드 폭 (Figma 197.5, 1행과 불일치) | 4열 그리드 유지(181.5) | 유지 / Figma처럼 2행 카드 확장 |
| D2 | 캐러셀 마지막(4/4)에서 오른쪽 빈 공간 | Figma 표기(1/4, 점 4개)대로 4단계 이동 | 유지 / 3단계(1/3)로 바꿔 항상 2장 표시 |
| D3 | 보조 텍스트 #a2a4a7 대비 부족 | Figma 토큰 그대로 | 유지 / 토큰 진하게 조정(디자이너 확인 필요) |
| D4 | 모바일 사이드바 76px 고정 | 유지 | 유지 / 모바일 하단 내비 등 디자인 추가 |

참고: 모바일 대응 수정(F2, F7, F8, F9, 차트 1열·캐러셀 1장)은 승인된 "데스크톱 우선, 좁은 화면에서 잘림 없음" 범위 안의 버그 수정으로 진행했고, PC 1440 수치는 수정 전후 동일함을 재측정으로 확인했다.
