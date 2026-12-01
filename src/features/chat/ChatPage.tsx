import { useEffect, useRef, useState } from 'react';
import { Button } from '../../components/Button/Button';
import { Composer } from '../../components/Composer/Composer';
import { Disclaimer } from '../../components/AppLayout/AppLayout';
import { ChartSuggestions, type ChartLayout } from '../../components/charts/ChartSuggestions';
import { useApp } from '../../context/AppContext';
import { CREDIT_BY_FEATURE, CREDIT_BY_TEAM, CREDIT_MONTHLY, CREDIT_REPORT } from '../../data/mockData';
import dotConnected from '../../assets/figma/dot-connected.svg';
import dotDisconnected from '../../assets/figma/dot-disconnected.svg';
import type { AssistantTurn, ChatTurn } from './types';
import styles from './ChatPage.module.css';

type ChatPageProps = {
  turns: ChatTurn[];
  busy: boolean;
  layout: ChartLayout;
  onAsk: (question: string, opts?: { kind?: AssistantTurn['kind']; text?: string }) => void;
  onRegenerate: (aiId: string) => void;
};

/** Figma `light/Chat-CreditReport` (1012:973) + Carousel(1013:1051) / Accordion(1013:1292) */
export function ChatPage({ turns, busy, layout, onAsk, onRegenerate }: ChatPageProps) {
  const { engineStatus } = useApp();
  const offline = engineStatus === 'disconnected';
  const listRef = useRef<HTMLDivElement>(null);

  // 스크롤용 빈 요소를 두면 flex gap(25)이 하나 더 생겨 Figma 위치와 어긋나므로 scrollTop으로 처리
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns]);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div ref={listRef} className={styles.conversation} aria-live="polite">
          {turns.length === 0 && (
            <p className={['text-body-medium', styles.empty].join(' ')}>아직 대화가 없어요. 아래에 질문을 입력해 보세요.</p>
          )}
          {turns.map((t) =>
            t.role === 'user' ? (
              <div key={t.id} className={styles.userTurn}>
                <p className={['text-body-medium', styles.bubble].join(' ')}>{t.text}</p>
              </div>
            ) : (
              <AssistantMessage
                key={t.id}
                turn={t}
                layout={layout}
                onRegenerate={() => onRegenerate(t.id)}
                onCreateReport={(title) =>
                  onAsk(`'${title}' 그래프로 보고서 만들어줘`, {
                    kind: 'text',
                    text: `'${title}' 그래프를 넣은 보고서 초안을 준비했어요. 제목과 요약 문구를 확인한 뒤 내려받을 수 있어요.`,
                  })
                }
              />
            ),
          )}
        </div>
        <Composer disabled={offline} busy={busy} onSubmit={(text) => onAsk(text)} />
      </div>
      <Disclaimer className={styles.disclaimer} />
    </main>
  );
}

function AssistantMessage({
  turn,
  layout,
  onRegenerate,
  onCreateReport,
}: {
  turn: AssistantTurn;
  layout: ChartLayout;
  onRegenerate: () => void;
  onCreateReport: (title: string) => void;
}) {
  const [showTable, setShowTable] = useState(false);
  const thinking = turn.status === 'thinking';

  return (
    <article className={styles.aiTurn} aria-busy={thinking}>
      <header className={styles.aiHeader}>
        <p className={['text-body-small', styles.aiName].join(' ')}>분석 어시스턴트</p>
        <p className={['text-label-small', styles.aiMeta].join(' ')}>{thinking ? '답변 작성 중' : `답변 완료 · ${turn.time}`}</p>
      </header>

      <div className={styles.step}>
        <img src={thinking ? dotDisconnected : dotConnected} alt="" width={7} height={7} className={thinking ? styles.pulse : ''} />
        <p className="text-label-small">
          {thinking
            ? '데이터를 분석하고 있어요…'
            : turn.kind === 'report'
              ? CREDIT_REPORT.step.replace('6초', `${turn.durationSec ?? 6}초`)
              : `답변 완료 · ${turn.durationSec ?? 0}초`}
        </p>
      </div>

      {!thinking && turn.kind === 'text' && <p className={['text-body-medium', styles.summary].join(' ')}>{turn.text}</p>}

      {!thinking && turn.kind === 'report' && (
        <>
          <p className={['text-body-medium', styles.summary].join(' ')}>
            {CREDIT_REPORT.summary[0]}
            <br />
            {CREDIT_REPORT.summary[1]}
          </p>
          <ChartSuggestions
            title={CREDIT_REPORT.suggestionsTitle}
            charts={CREDIT_REPORT.charts}
            layout={layout}
            onCreateReport={(c) => onCreateReport(c.title)}
          />
          {showTable && <DataTables />}
          <div className={styles.actions}>
            <Button variant="ghost" size="small" iconLeft="refresh-cw" onClick={onRegenerate}>
              다시 답변 받기
            </Button>
            <Button variant="ghost" size="small" iconLeft="file-text" aria-pressed={showTable} onClick={() => setShowTable((v) => !v)}>
              {showTable ? '데이터 표 닫기' : '데이터 표로 보기'}
            </Button>
          </div>
        </>
      )}

      {!thinking && turn.kind === 'text' && (
        <div className={styles.actions}>
          <Button variant="ghost" size="small" iconLeft="refresh-cw" onClick={onRegenerate}>
            다시 답변 받기
          </Button>
        </div>
      )}
    </article>
  );
}

/** "데이터 표로 보기" — Figma 미설계, 토큰만 사용한 기본 표 */
function DataTables() {
  return (
    <div className={styles.tables}>
      <table className={['text-label-small', styles.table].join(' ')}>
        <caption className="text-body-small">월별 크레딧 사용량</caption>
        <thead>
          <tr>
            <th scope="col">월</th>
            {CREDIT_MONTHLY.map((d) => (
              <th key={d.month} scope="col">
                {d.month}월
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">크레딧</th>
            {CREDIT_MONTHLY.map((d) => (
              <td key={d.month}>{d.value.toLocaleString('ko-KR')}</td>
            ))}
          </tr>
        </tbody>
      </table>
      <div className={styles.tableRow}>
        <table className={['text-label-small', styles.table].join(' ')}>
          <caption className="text-body-small">기능별 비중 (%)</caption>
          <tbody>
            {CREDIT_BY_FEATURE.map((d) => (
              <tr key={d.name}>
                <th scope="row">{d.name}</th>
                <td>{d.value}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className={['text-label-small', styles.table].join(' ')}>
          <caption className="text-body-small">팀별 사용량</caption>
          <tbody>
            {CREDIT_BY_TEAM.map((d) => (
              <tr key={d.name}>
                <th scope="row">{d.name}</th>
                <td>{d.value.toLocaleString('ko-KR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
