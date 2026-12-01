import { useId, useState } from 'react';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import type { ChartSuggestion } from '../../data/mockData';
import { ChartByType } from './Charts';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import styles from './ChartSuggestions.module.css';

export type ChartLayout = 'grid' | 'carousel' | 'accordion';

type Props = {
  title: string;
  charts: ChartSuggestion[];
  layout: ChartLayout;
  onCreateReport?: (chart: ChartSuggestion) => void;
};

/**
 * 그래프 제안 영역 — Figma 3안
 * - grid: Chat-CreditReport (2×2)
 * - carousel: Chat-CreditReport-02-Carousel
 * - accordion: Chat-CreditReport-03-Accordion
 */
export function ChartSuggestions({ title, charts, layout, onCreateReport }: Props) {
  if (layout === 'carousel') return <ChartCarousel title={title} charts={charts} />;
  return (
    <>
      <p className={['text-body-small', styles.sectionTitle].join(' ')}>{title}</p>
      {layout === 'grid' ? (
        <div className={styles.grid}>
          {charts.map((c) => (
            <ChartCard key={c.id} chart={c} />
          ))}
        </div>
      ) : (
        <ChartAccordion charts={charts} onCreateReport={onCreateReport} />
      )}
    </>
  );
}

/** Chart / Bar · Line · Pie · Horizontal Bar 카드 */
export function ChartCard({ chart }: { chart: ChartSuggestion }) {
  return (
    <article className={styles.card} aria-label={`${chart.title} ${chart.typeLabel}`}>
      <header className={styles.cardHeader}>
        <div className={styles.titleGroup}>
          <h3 className={['text-body-medium', styles.cardTitle].join(' ')}>{chart.title}</h3>
          <p className={['text-label-small', styles.meta].join(' ')}>{chart.meta}</p>
        </div>
        <p className={['text-label-small', styles.typeLabel].join(' ')}>{chart.typeLabel}</p>
      </header>
      <div className={styles.chartArea}>
        <ChartByType type={chart.type} />
      </div>
    </article>
  );
}

/* ───────── Carousel ───────── */
function ChartCarousel({ title, charts }: { title: string; charts: ChartSuggestion[] }) {
  const [index, setIndex] = useState(0);
  const last = charts.length - 1;
  const regionId = useId();
  const perView = useMediaQuery('(max-width: 720px)') ? 1 : 2;

  return (
    <section className={styles.carousel} aria-roledescription="carousel" aria-labelledby={`${regionId}-title`}>
      <div className={styles.carouselHeader}>
        <p id={`${regionId}-title`} className={['text-body-small', styles.sectionTitle].join(' ')}>
          {title}
        </p>
        <div className={styles.carouselNav}>
          <span className={['text-label-small', styles.counter].join(' ')} aria-live="polite">
            {index + 1} / {charts.length}
          </span>
          <Button
            variant="outlined"
            size="small"
            iconOnly="arrow-right"
            iconClassName={styles.flip}
            aria-label="이전 그래프"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          />
          <Button
            variant="outlined"
            size="small"
            iconOnly="arrow-right"
            aria-label="다음 그래프"
            disabled={index === last}
            onClick={() => setIndex((i) => Math.min(last, i + 1))}
          />
        </div>
      </div>
      <div className={styles.viewport}>
        <div className={styles.track} style={{ transform: `translateX(calc(${-index} * var(--slide-step)))` }}>
          {charts.map((c, i) => (
            <div
              key={c.id}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${charts.length}`}
              aria-hidden={i < index || i > index + perView - 1}
            >
              <ChartCard chart={c} />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.pagination}>
        {charts.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className={[styles.dot, i === index ? styles.dotActive : ''].join(' ')}
            aria-label={`${i + 1}번째 그래프로 이동`}
            aria-current={i === index || undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

/* ───────── Accordion ───────── */
function ChartAccordion({
  charts,
  onCreateReport,
}: {
  charts: ChartSuggestion[];
  onCreateReport?: (chart: ChartSuggestion) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(charts[0]?.id ?? null);
  const baseId = useId();

  return (
    <div className={styles.accordion}>
      {charts.map((c) => {
        const open = openId === c.id;
        return (
          <div key={c.id} className={styles.accItem}>
            <h3 className={styles.accHeading}>
              <button
                type="button"
                className={styles.accHeader}
                aria-expanded={open}
                aria-controls={`${baseId}-${c.id}`}
                onClick={() => setOpenId(open ? null : c.id)}
              >
                <span className={styles.accTitleGroup}>
                  <span className={['text-body-medium', styles.cardTitle].join(' ')}>{c.title}</span>
                  <span className={['text-label-small', styles.meta].join(' ')}>{c.typeLabel}</span>
                </span>
                <Icon name="chevron-down" className={open ? styles.flipVertical : ''} />
              </button>
            </h3>
            {open && (
              <div id={`${baseId}-${c.id}`} className={styles.accBody}>
                <div className={styles.accChart}>
                  <ChartByType type={c.type} />
                </div>
                <div className={styles.insight}>
                  <p className={['text-label-small', styles.meta].join(' ')}>{c.meta}</p>
                  <p className={['text-body-medium', styles.cardTitle].join(' ')}>{c.insight}</p>
                  <p className={['text-label-small', styles.typeLabel].join(' ')}>{c.insightDetail}</p>
                  <Button variant="outlined" size="small" iconRight="arrow-right" onClick={() => onCreateReport?.(c)}>
                    이 그래프로 보고서 만들기
                  </Button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
