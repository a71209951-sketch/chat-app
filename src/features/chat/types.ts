export type UserTurn = { id: string; role: 'user'; text: string };

export type AssistantTurn = {
  id: string;
  role: 'assistant';
  status: 'thinking' | 'done';
  /** report: 크레딧 보고서(그래프 제안) · text: 일반 텍스트 답변 */
  kind: 'report' | 'text';
  text?: string;
  /** 답변 완료 시각 (예: "오후 3:42") */
  time?: string;
  durationSec?: number;
};

export type ChatTurn = UserTurn | AssistantTurn;
