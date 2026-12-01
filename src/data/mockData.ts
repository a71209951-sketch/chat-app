/**
 * 목업 데이터 — Figma 시안의 문구/수치를 그대로 옮김.
 * 실제 API가 정해지면 src/api/mockApi.ts 만 교체한다.
 */
import type { IconName } from '../components/Icon/Icon';
import type { MenuOption } from '../components/Menu/Menu';

export type Domain = 'all' | 'equipment' | 'material';
export type Period = 'all' | '7d' | '30d';

export const DOMAIN_OPTIONS: MenuOption<Domain>[] = [
  { value: 'all', label: '전체 도메인' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
];

export const PERIOD_OPTIONS: MenuOption<Period>[] = [
  { value: 'all', label: '전체 기간' },
  { value: '7d', label: '최근 7일' },
  { value: '30d', label: '최근 30일' },
];

export const USER_NAME = '이승연';

export type PromptSuggestion = { id: string; lines: [string, string]; icon: IconName };

/** 추천 질문 세트. "추천 질문 새로고침"을 누르면 다음 세트로 순환 */
export const PROMPT_SETS: PromptSuggestion[][] = [
  [
    { id: 'p1', lines: ['설비 이상 징후 원인과', '조치 이력 찾아줘'], icon: 'activity' },
    { id: 'p2', lines: ['이번 주 현장 작업일지', '요약해줘'], icon: 'file-text' },
    { id: 'p3', lines: ['자재 입출고 데이터에서', '이상 패턴 분석해줘'], icon: 'trending-up' },
    { id: 'p4', lines: ['안전 점검 체크리스트', '초안 작성해줘'], icon: 'shield-check' },
  ],
  [
    { id: 'p5', lines: ['올해 월별 크레딧 사용량', '보고서 만들어줘'], icon: 'trending-up' },
    { id: 'p6', lines: ['라인별 불량률 추이를', '비교해줘'], icon: 'activity' },
    { id: 'p7', lines: ['지난달 설비 정지 이력', '정리해줘'], icon: 'file-text' },
    { id: 'p8', lines: ['협력사 안전 교육 현황', '점검해줘'], icon: 'shield-check' },
  ],
];

export const POPULAR_KEYWORDS = ['설비 가동률', '불량률 추이', '자재 입출고', '생산량 비교', '에너지 사용량', '안전 점검 이력'];
export const KEYWORDS_UPDATED_AT = '오늘 오후 3:00 기준';

export type ChartKind = 'line' | 'bar';
export type GraphItem = {
  id: string;
  title: string;
  /** ISO 날짜 */
  createdAt: string;
  kind: ChartKind;
  domain: Exclude<Domain, 'all'>;
};

/** 기준일: 2026-11-30 (시안의 "최근에 만든 그래프" 날짜 기준) */
export const MOCK_TODAY = '2026-11-30';

export const GRAPHS: GraphItem[] = [
  { id: 'g1', title: '설비별 월간 가동률 추이', createdAt: '2026-11-28', kind: 'line', domain: 'equipment' },
  { id: 'g2', title: '라인별 불량률 비교', createdAt: '2026-11-27', kind: 'bar', domain: 'equipment' },
  { id: 'g3', title: 'A라인 주간 가동률', createdAt: '2026-11-26', kind: 'line', domain: 'equipment' },
  { id: 'g4', title: '자재 입출고 현황', createdAt: '2026-11-25', kind: 'bar', domain: 'material' },
  { id: 'g5', title: '월별 에너지 사용량', createdAt: '2026-11-21', kind: 'line', domain: 'equipment' },
  { id: 'g6', title: '설비 가동률 vs 불량률', createdAt: '2026-11-20', kind: 'line', domain: 'equipment' },
  { id: 'g7', title: '교대조별 가동률 비교', createdAt: '2026-11-18', kind: 'bar', domain: 'equipment' },
  { id: 'g8', title: '분기별 가동률 요약', createdAt: '2026-11-12', kind: 'bar', domain: 'equipment' },
  { id: 'g9', title: '설비 정지 시간과 가동률', createdAt: '2026-11-05', kind: 'line', domain: 'equipment' },
];

export const RECENT_GRAPH_IDS = ['g1', 'g2', 'g4', 'g5'];

/* ───────────── 크레딧 보고서 (Chat-CreditReport) ───────────── */

export const CREDIT_MONTHLY = [
  { month: 1, value: 3200 },
  { month: 2, value: 3500 },
  { month: 3, value: 3900 },
  { month: 4, value: 4100 },
  { month: 5, value: 3800 },
  { month: 6, value: 4400 },
  { month: 7, value: 4700 },
  { month: 8, value: 4300 },
  { month: 9, value: 5200 },
  { month: 10, value: 6100 },
  { month: 11, value: 5000 },
];

export const CREDIT_BY_FEATURE = [
  { name: '데이터 분석', value: 45 },
  { name: '보고서 생성', value: 30 },
  { name: '그래프 생성', value: 15 },
  { name: '기타', value: 10 },
];

export const CREDIT_BY_TEAM = [
  { name: '생산팀', value: 18400 },
  { name: '품질팀', value: 12300 },
  { name: '설비팀', value: 10100 },
  { name: '기획팀', value: 7400 },
];

export type ChartSuggestionType = 'bar' | 'line' | 'pie' | 'horizontal-bar';

export type ChartSuggestion = {
  id: string;
  type: ChartSuggestionType;
  title: string;
  typeLabel: string;
  meta: string;
  insight: string;
  insightDetail: string;
};

export const CREDIT_REPORT = {
  question: '올해 월별 크레딧 사용량 데이터로 보고서 만들어줘. 그래프는 여러 형태로 제안해줘',
  step: '분석 완료 · 크레딧 사용 내역 11개월 · 6초',
  summary: [
    '2026년 1월부터 11월까지 사용한 크레딧은 총 48,200이에요. 월평균 4,382를 썼고, 10월에 6,100으로 가장 많았어요.',
    '하반기로 갈수록 사용량이 늘고 있어서, 보고서에 넣기 좋은 그래프 4가지를 골라 봤어요.',
  ],
  suggestionsTitle: '이런 그래프로 보고서를 만들 수 있어요',
  charts: [
    {
      id: 'c1',
      type: 'bar',
      title: '월별 크레딧 사용량',
      typeLabel: '막대 그래프',
      meta: '2026년 1월 ~ 11월 · 단위 크레딧',
      insight: '10월에 6,100으로 가장 많이 사용했어요',
      insightDetail: '월평균 4,382 · 하반기(7~11월)가 상반기보다 10% 많아요',
    },
    {
      id: 'c2',
      type: 'line',
      title: '누적 크레딧 사용 추이',
      typeLabel: '꺾은선 그래프',
      meta: '2026년 1월 ~ 11월 · 단위 크레딧',
      insight: '11월까지 누적 48,200을 사용했어요',
      insightDetail: '9월 이후 매달 5,000 이상 늘고 있어요',
    },
    {
      id: 'c3',
      type: 'pie',
      title: '기능별 크레딧 사용 비중',
      typeLabel: '파이 그래프',
      meta: '2026년 누적 · 단위 %',
      insight: '데이터 분석이 45%로 가장 많아요',
      insightDetail: '보고서 생성 30% · 그래프 생성 15% · 기타 10%',
    },
    {
      id: 'c4',
      type: 'horizontal-bar',
      title: '팀별 크레딧 사용량',
      typeLabel: '가로 막대 그래프',
      meta: '2026년 누적 · 단위 크레딧',
      insight: '생산팀이 18,400으로 가장 많이 사용했어요',
      insightDetail: '품질팀 12,300 · 설비팀 10,100 · 기획팀 7,400',
    },
  ] satisfies ChartSuggestion[],
};
