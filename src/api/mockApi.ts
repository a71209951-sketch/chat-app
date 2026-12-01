/**
 * 목업 API. 실제 백엔드가 정해지면 같은 시그니처로 교체한다.
 * 개발용 패널(DevPanel)에서 실패를 강제로 일으킬 수 있다.
 */
import type { EngineStatus } from '../components/StatusEngine/StatusEngine';
import { GRAPHS, MOCK_TODAY, type Domain, type GraphItem, type Period } from '../data/mockData';

export const mockFlags = {
  /** true인 동안 searchGraphs 호출이 500 오류로 실패 */
  failSearch: false,
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class ApiError extends Error {
  readonly code: number;
  constructor(code: number, message: string) {
    super(message);
    this.code = code;
  }
}

export type SearchParams = { query: string; domain: Domain; period: Period };

const daysBetween = (a: string, b: string) => (new Date(b).getTime() - new Date(a).getTime()) / 86_400_000;

export async function searchGraphs({ query, domain, period }: SearchParams): Promise<GraphItem[]> {
  await wait(900);
  if (mockFlags.failSearch) {
    throw new ApiError(500, '일시적인 오류가 발생했어요');
  }
  const q = query.trim();
  return GRAPHS.filter((g) => {
    if (domain !== 'all' && g.domain !== domain) return false;
    if (period !== 'all') {
      const limit = period === '7d' ? 7 : 30;
      if (daysBetween(g.createdAt, MOCK_TODAY) > limit) return false;
    }
    return q === '' || g.title.includes(q);
  });
}

/** 어시스턴트 답변 생성(목업). 어떤 질문이든 크레딧 보고서 답변을 돌려준다 */
export async function askAssistant(question: string): Promise<{ durationSec: number }> {
  // 질문 길이에 따라 약간의 지연 차이를 둔다 (목업)
  await wait(1200 + Math.min(question.length, 100) * 4);
  return { durationSec: 6 };
}

export async function reconnectEngine(): Promise<EngineStatus> {
  await wait(800);
  return 'connected';
}
