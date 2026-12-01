import { useMemo, useRef, useState } from 'react';
import { Button } from '../../components/Button/Button';
import { Card } from '../../components/Card/Card';
import { Disclaimer } from '../../components/AppLayout/AppLayout';
import { Icon } from '../../components/Icon/Icon';
import { Select } from '../../components/Select/Select';
import { StateBox } from '../../components/StateBox/StateBox';
import { StatusEngine } from '../../components/StatusEngine/StatusEngine';
import { ApiError, searchGraphs } from '../../api/mockApi';
import { useApp } from '../../context/AppContext';
import {
  DOMAIN_OPTIONS,
  GRAPHS,
  KEYWORDS_UPDATED_AT,
  PERIOD_OPTIONS,
  POPULAR_KEYWORDS,
  RECENT_GRAPH_IDS,
  type Domain,
  type GraphItem,
  type Period,
} from '../../data/mockData';
import styles from './SearchPage.module.css';

type Status = 'idle' | 'loading' | 'results' | 'empty' | 'error';
type Sort = 'recent' | 'oldest';

const SORT_OPTIONS = [
  { value: 'recent' as const, label: '최신순' },
  { value: 'oldest' as const, label: '오래된순' },
];

const KIND_LABEL: Record<GraphItem['kind'], string> = { line: '선 그래프', bar: '막대 그래프' };

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getMonth() + 1}월 ${String(d.getDate()).padStart(2, '0')}일`;
};

const graphLines = (g: GraphItem): [string, string] => [g.title, `${formatDate(g.createdAt)} · ${KIND_LABEL[g.kind]}`];

/** Figma `light/Search-01 ~ 08` (1009:292, 1010:387 ~ 1010:1381) */
export function SearchPage() {
  const { engineStatus, reconnect, reconnecting } = useApp();
  const offline = engineStatus === 'disconnected';

  const [domain, setDomain] = useState<Domain>('all');
  const [period, setPeriod] = useState<Period>('all');
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [results, setResults] = useState<GraphItem[]>([]);
  const [errorCode, setErrorCode] = useState<number | null>(null);
  const [sort, setSort] = useState<Sort>('recent');
  const requestId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const run = async (q: string, d = domain, p = period) => {
    const id = ++requestId.current;
    setSubmittedQuery(q);
    setStatus('loading');
    try {
      const items = await searchGraphs({ query: q, domain: d, period: p });
      if (id !== requestId.current) return;
      setResults(items);
      setStatus(items.length ? 'results' : 'empty');
    } catch (e) {
      if (id !== requestId.current) return;
      setErrorCode(e instanceof ApiError ? e.code : null);
      setStatus('error');
    }
  };

  const reset = () => {
    requestId.current++;
    setDomain('all');
    setPeriod('all');
    setQuery('');
    setSubmittedQuery('');
    setStatus('idle');
    inputRef.current?.focus();
  };

  const sorted = useMemo(
    () =>
      [...results].sort((a, b) =>
        sort === 'recent' ? b.createdAt.localeCompare(a.createdAt) : a.createdAt.localeCompare(b.createdAt),
      ),
    [results, sort],
  );

  const recent = RECENT_GRAPH_IDS.map((id) => GRAPHS.find((g) => g.id === id)!);
  const label = submittedQuery ? `'${submittedQuery}'` : '전체 그래프';

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.heading}>
          <h1 className="text-heading-h1">그래프 검색</h1>
          <p className={['text-body-medium', styles.subtitle].join(' ')}>만들어 둔 그래프를 키워드, 카테고리, 기간으로 찾아보세요</p>
        </div>

        <form
          role="search"
          className={[styles.searchBar, query ? styles.filled : ''].join(' ')}
          onSubmit={(e) => {
            e.preventDefault();
            if (!offline) void run(query.trim());
          }}
        >
          <Icon name="search" />
          <Select label="도메인" icon="layers" options={DOMAIN_OPTIONS} value={domain} onChange={setDomain} disabled={offline} />
          <Select label="기간" options={PERIOD_OPTIONS} value={period} onChange={setPeriod} disabled={offline} />
          <label htmlFor="graph-search" className="sr-only">
            그래프 검색어
          </label>
          <input
            ref={inputRef}
            id="graph-search"
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            className={['text-body-medium', styles.field].join(' ')}
            placeholder="그래프 이름이나 키워드를 입력해 보세요"
            value={query}
            disabled={offline}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button type="submit" variant="main" size="medium" iconLeft="search" disabled={offline}>
            검색
          </Button>
        </form>

        <div className={styles.results}>
          {offline ? (
            <StateBox
              top={<StatusEngine status="disconnected" />}
              title="분석 엔진과 연결이 끊겨 검색할 수 없어요"
              description="네트워크 연결을 확인한 뒤 다시 연결해 주세요. 연결되면 검색 버튼이 다시 활성화돼요"
              actionLabel={reconnecting ? '연결 중…' : '다시 연결'}
              actionDisabled={reconnecting}
              onAction={() => void reconnect()}
            />
          ) : status === 'idle' ? (
            <>
              <KeywordSection title="인기 키워드" onPick={(k) => { setQuery(k); void run(k); }} />
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2 className={['text-body-small', styles.sectionTitle].join(' ')}>최근에 만든 그래프</h2>
                  <Button variant="ghost" size="small" iconRight="arrow-right" onClick={() => { setQuery(''); void run(''); }}>
                    전체 보기
                  </Button>
                </div>
                <div className={styles.grid}>
                  {recent.map((g) => (
                    <Card key={g.id} lines={graphLines(g)} icon="trending-up" />
                  ))}
                </div>
              </section>
            </>
          ) : status === 'loading' ? (
            <section className={styles.section} aria-busy="true">
              <div className={styles.sectionHeader}>
                <h2 className={['text-body-small', styles.sectionTitle].join(' ')}>{label} 검색 중…</h2>
              </div>
              <div className={styles.grid}>
                {Array.from({ length: 8 }, (_, i) => (
                  <Card key={i} lines={['그래프를', '불러오는 중…']} icon="trending-up" muted />
                ))}
              </div>
            </section>
          ) : status === 'results' ? (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={['text-body-small', styles.sectionTitle].join(' ')} aria-live="polite">
                  {label} 검색 결과 {results.length}건
                </h2>
                <Select label="정렬" shape="ghost" size="small" alignMenu="right" options={SORT_OPTIONS} value={sort} onChange={setSort} />
              </div>
              <div className={styles.grid}>
                {sorted.map((g) => (
                  <Card key={g.id} lines={graphLines(g)} icon="trending-up" />
                ))}
              </div>
            </section>
          ) : status === 'empty' ? (
            <>
              <StateBox
                icon="search"
                title={`${label}에 대한 검색 결과가 없어요`}
                description="검색어의 철자를 확인하거나 카테고리·기간 조건을 바꿔 다시 검색해 보세요"
                actionLabel="검색 조건 초기화"
                onAction={reset}
              />
              <KeywordSection title="이런 키워드는 어떠세요?" onPick={(k) => { setQuery(k); void run(k); }} />
            </>
          ) : (
            <StateBox
              icon="activity"
              title="검색 결과를 불러오지 못했어요"
              description={`일시적인 오류가 발생했어요. 잠시 후 다시 시도해 주세요${errorCode ? ` (오류 코드 ${errorCode})` : ''}`}
              actionLabel="다시 시도"
              onAction={() => void run(submittedQuery)}
            />
          )}
        </div>
      </div>
      <Disclaimer className={styles.disclaimer} />
    </main>
  );
}

function KeywordSection({ title, onPick }: { title: string; onPick: (keyword: string) => void }) {
  return (
    <section className={styles.keywordSection}>
      <div className={styles.sectionHeader}>
        <h2 className={['text-body-small', styles.sectionTitle].join(' ')}>{title}</h2>
        <p className={['text-label-small', styles.updatedAt].join(' ')}>{KEYWORDS_UPDATED_AT}</p>
      </div>
      <ol className={styles.chips}>
        {POPULAR_KEYWORDS.map((k, i) => (
          <li key={k}>
            <Button variant="outlined" size="small" className={styles.chip} onClick={() => onPick(k)}>
              <span>{i + 1}</span>
              <span>{k}</span>
            </Button>
          </li>
        ))}
      </ol>
    </section>
  );
}
