import { useCallback, useRef, useState } from 'react';
import { askAssistant } from '../../api/mockApi';
import type { AssistantTurn, ChatTurn } from './types';

let seq = 0;
const nextId = () => `t${++seq}`;

const formatTime = (d: Date) =>
  new Intl.DateTimeFormat('ko-KR', { hour: 'numeric', minute: '2-digit', hour12: true }).format(d);

/** 대화 상태 + 목업 답변 생성 */
export function useChat() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const pending = useRef(0);
  const [busy, setBusy] = useState(false);

  const runAssistant = useCallback(async (id: string, question: string, kind: AssistantTurn['kind'], text?: string) => {
    pending.current += 1;
    setBusy(true);
    try {
      const { durationSec } = await askAssistant(question);
      setTurns((prev) =>
        prev.map((t) =>
          t.id === id && t.role === 'assistant'
            ? { ...t, status: 'done', kind, text, time: formatTime(new Date()), durationSec }
            : t,
        ),
      );
    } finally {
      pending.current -= 1;
      if (pending.current === 0) setBusy(false);
    }
  }, []);

  const ask = useCallback(
    (question: string, opts?: { kind?: AssistantTurn['kind']; text?: string }) => {
      const aiId = nextId();
      const kind = opts?.kind ?? 'report';
      setTurns((prev) => [
        ...prev,
        { id: nextId(), role: 'user', text: question },
        { id: aiId, role: 'assistant', status: 'thinking', kind },
      ]);
      void runAssistant(aiId, question, kind, opts?.text);
    },
    [runAssistant],
  );

  /** "다시 답변 받기" */
  const regenerate = useCallback(
    (aiId: string) => {
      const idx = turns.findIndex((t) => t.id === aiId);
      const current = turns[idx];
      const user = turns[idx - 1];
      if (current?.role !== 'assistant' || user?.role !== 'user') return;
      setTurns((prev) => prev.map((x) => (x.id === aiId && x.role === 'assistant' ? { ...x, status: 'thinking' } : x)));
      void runAssistant(aiId, user.text, current.kind, current.text);
    },
    [turns, runAssistant],
  );

  return { turns, busy, ask, regenerate };
}
