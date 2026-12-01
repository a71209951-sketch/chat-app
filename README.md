# 분석 어시스턴트 채팅 앱

**🔗 데모: https://a71209951-sketch.github.io/chat-app/**

Figma 시안을 바탕으로 만든 제조·현장 데이터 분석 어시스턴트의 프론트엔드입니다.
질문을 입력하면 분석 답변과 그래프 제안을 보여주고, 만들어 둔 그래프를 검색할 수 있습니다.

> 백엔드 없이 목업 데이터로 동작합니다. 실제 API는 `src/api/mockApi.ts`만 교체하면 연결됩니다.

![메인 화면](docs/verification/web-pc-main.jpg)

## 화면

| 화면 | 내용 |
|---|---|
| 메인 | 인사말, 추천 질문 카드 4개, 추천 질문 새로고침, 질문 입력창 |
| 채팅 | 질문 → 답변 생성 중 → 크레딧 보고서 답변. 그래프 제안 3가지 배치(그리드·캐러셀·아코디언), 데이터 표 보기, 다시 답변 받기 |
| 그래프 검색 | 기본(인기 키워드·최근 그래프), 도메인·기간 필터, 로딩, 결과(정렬), 결과 없음, 오류, 분석 엔진 연결 끊김 |

| 채팅 (그리드) | 그래프 검색 |
|---|---|
| ![채팅](docs/verification/web-pc-chat-grid.jpg) | ![검색](docs/verification/web-pc-search-default.jpg) |

## 기술 스택

- React 19 + TypeScript + Vite 6
- CSS Modules + CSS 변수 (Figma Variables를 [`src/styles/tokens.css`](src/styles/tokens.css)로 이관)
- Recharts 2 (막대·꺾은선·파이·가로 막대)
- 폰트: Asta Sans (Google Fonts)

## 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 타입 검사 + 프로덕션 빌드 (dist/)
npm run lint
```

URL로 시작 화면을 고를 수 있습니다: `?view=home|chat|search`, `?layout=grid|carousel|accordion`

배포: `main` 브랜치에 push하면 GitHub Actions([deploy-pages.yml](.github/workflows/deploy-pages.yml))가 린트·빌드 후 GitHub Pages에 자동 배포합니다. 데모 주소에서도 `?view=search` 같은 파라미터를 쓸 수 있습니다.

개발 모드에서는 화면 오른쪽 아래 `DEV` 패널로 그래프 배치 전환, 분석 엔진 연결 끊김, 검색 오류(500)를 시뮬레이션할 수 있습니다. 프로덕션 빌드에는 포함되지 않습니다.

## 폴더 구조

```
src/
  api/            목업 API
  assets/figma/   Figma에서 내보낸 SVG 아이콘·로고
  components/     공통 UI (Figma 컴포넌트와 1:1 대응)
  context/        전역 상태 (엔진 연결, 테마)
  data/           목업 데이터
  features/       화면 (home, chat, search, dev)
  hooks/
  styles/         디자인 토큰, 텍스트 스타일
docs/             조사·구현·검증 기록
```

## 반응형·범위

- 1440px 데스크톱 기준, 콘텐츠 폭 756px 가운데 정렬
- 720px 이하에서는 카드 2열, 그래프 1열, 캐러셀 1장씩 표시하며 가로 잘림이 없도록 처리
- 다크 모드는 Figma에 색상 값이 없어 토글 UI만 있고 색은 바뀌지 않습니다

## 문서

| 문서 | 내용 |
|---|---|
| [CLAUDE.md](CLAUDE.md) | 코딩 규칙(토큰·아이콘·컴포넌트·인터랙션·접근성)과 승인된 결정 |
| [docs/research-01-figma-analysis.md](docs/research-01-figma-analysis.md) | Figma 디자인 조사 결과와 결정 사항 |
| [docs/implementation-01.md](docs/implementation-01.md) | 1차 구현 범위와 임시 처리 내역 |
| [docs/verification-01.md](docs/verification-01.md) | Figma 대비 검증 결과 (Pass / Fail / Warning / Not tested / N/A) |
