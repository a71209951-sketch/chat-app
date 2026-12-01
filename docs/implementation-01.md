# 구현 01 — Figma 시안 1차 구현

- 일시: 2026-12-01
- 근거: [research-01-figma-analysis.md](research-01-figma-analysis.md) §12 결정 사항
- 규칙: [../CLAUDE.md](../CLAUDE.md)

## 구현 범위

| Figma 프레임 | 구현 위치 | 상태 |
|---|---|---|
| light/AImain | `features/home/HomePage` | 완료 (오프라인 시 Disabled 상태 포함) |
| light/Chat-CreditReport (그리드) | `features/chat/ChatPage` + `components/charts` | 완료 |
| …-02-Carousel | `ChartSuggestions layout="carousel"` | 완료 (1/4, 이전·다음, 페이지 점) |
| …-03-Accordion | `ChartSuggestions layout="accordion"` | 완료 (단일 펼침, 인사이트, 보고서 만들기) |
| light/Search-01 Default | `features/search/SearchPage` (idle) | 완료 |
| Search-02/03 Category·Filter Open | `components/Select` + `Menu` | 완료 (키보드 지원) |
| Search-04 Loading | status `loading` | 완료 |
| Search-05 Results | status `results` + 정렬 | 완료 |
| Search-06 No Results | status `empty` + 조건 초기화 + 추천 키워드 | 완료 |
| Search-07 Error | status `error` + 다시 시도 | 완료 |
| Search-08 Offline | 엔진 연결 끊김 + 다시 연결 | 완료 |

공통 컴포넌트: Button(4종×2사이즈×Disabled), Card/Prompt, Status/Engine, Field/Composer, Field/Select, Menu/List, Toggle, Sidebar+Logo, StateBox, Charts(막대·꺾은선·파이·가로 막대).

## 시각 검증 (1440×1024, 브라우저)

| 화면 | 결과 |
|---|---|
| 메인 | 카드 180×112 @ x380, Composer 756×158, 상단 245 위치 일치 (패딩 보정 후) |
| 채팅 그리드/캐러셀/아코디언 | 레이아웃·차트 형태·라벨 위치 Figma와 일치 |
| 검색 기본/드롭다운/로딩/결과/결과 없음/오류/오프라인 | 모두 Figma 스크린샷과 일치 |
| 콘솔 오류 | 없음 |
| `npm run build` / `npm run lint` | 통과 |

## Figma와 다른 점 / 임시 처리

- 차트는 Figma 벡터 대신 Recharts로 데이터 기반 렌더링 → 픽셀 단위로 1~3px 차이 가능.
- 월별 수치는 막대 높이에서 역산해 합계 48,200·평균 4,382·최대 6,100(10월)이 되도록 설정.
- 아코디언의 나머지 3개 그래프 인사이트 문구는 시안에 없어 데이터에 맞춰 작성.
- 일부 아이콘(file-text, trending-up, shield-check, book-open 등)은 Figma에 disabled 색 변형이 없어 opacity 0.6으로 근사.
- 다크 모드는 토글 상태만 바뀌고 색은 그대로(범위 제외).
- 개발 모드 우하단 `DEV` 패널: 그래프 배치 3안 전환, 엔진 연결 끊김, 검색 실패(500) 시뮬레이션. 프로덕션 빌드에는 포함되지 않음.

## 남은 일 (후속 결정 필요)

- 실제 API 연동 (분석 엔진, 검색, 엔진 상태 체크)
- 다크 모드 토큰 값
- 태블릿/모바일 디자인
- 가이드·채팅 목록 화면, 답변 스트리밍 상태 디자인
