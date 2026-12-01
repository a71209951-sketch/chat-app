# 프롬프트 02 — 구현 결과 검증 요청

- 일시: 2026-12-01
- 대상: [implementation-01.md](implementation-01.md) 구현 결과 (커밋 `ae95f57`)
- 결과 문서: [verification-01.md](verification-01.md)

## 원문

```
승인된 요구사항과 실제 웹 구현결과를 비교 검증해줘.

1. 피그마 원본과 브라우저 스크린샷을 비교해서 검증해줘.
2. 위치, 크기, 간격, 폰트, 컬러, 이미지, 컴포넌트들을 확인해줘.
3. PC, 모바일에서 잘림, 링크, 입력, 상태를 테스트해줘.
4. Pass/Fall/Waringin/Note tested/N/A 근거를 기록해줘.
5. 오류 수정 후 재검증하고 결정 변경은 승인을 받아.

프롬프트와 검증 결과를 로컬 MD에 저장해. 미검증 항목은 Pass 처리하지마.
```

## 해석

- 판정 값: **Pass / Fail / Warning / Not tested / N/A** (원문의 Fall·Waringin·Note tested는 각각 Fail·Warning·Not tested로 해석)
- 근거 없는 항목은 Pass로 기록하지 않는다.
- 승인된 결정(스택, Recharts, 다크 모드 제외, 채팅 3안, 데스크톱 우선 반응형)을 바꿔야 하는 수정은 사용자 승인 후 진행한다.
