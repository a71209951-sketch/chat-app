import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';
import { CREDIT_BY_FEATURE, CREDIT_BY_TEAM, CREDIT_MONTHLY, type ChartSuggestionType } from '../../data/mockData';
import { CHART_FONT, formatNumber, useTokenColors } from './useTokenColors';
import styles from './Charts.module.css';

/** Figma Chart Area: 343 × 100 (막대 최대 높이 78 + 축 라벨) */
const HEIGHT = 100;

type LabelProps = { x?: number | string; y?: number | string; width?: number | string; value?: number | string; index?: number };

/* ───────── 월별 막대 그래프 ───────── */
export function MonthlyBarChart() {
  const c = useTokenColors();
  const max = Math.max(...CREDIT_MONTHLY.map((d) => d.value));
  const data = CREDIT_MONTHLY.map((d) => ({ ...d, label: `${d.month}월` }));

  return (
    <ResponsiveContainer width="100%" height={HEIGHT} className={styles.overflowVisible}>
      <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} barCategoryGap={0}>
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          interval={0}
          height={22}
          tickMargin={4}
          tick={{ ...CHART_FONT, fill: c.fgTertiary }}
        />
        <YAxis hide domain={[0, max]} />
        <Bar dataKey="value" barSize={20} radius={10} isAnimationActive={false}>
          {data.map((d) => (
            <Cell key={d.month} fill={d.value === max ? c.brand : c.borderStrong} />
          ))}
          <LabelList
            dataKey="value"
            content={(p: LabelProps) =>
              Number(p.value) === max ? (
                <text
                  x={Number(p.x) + Number(p.width) / 2}
                  y={Number(p.y) - 6}
                  textAnchor="middle"
                  fill={c.fgPrimary}
                  {...CHART_FONT}
                >
                  {formatNumber(Number(p.value))}
                </text>
              ) : null
            }
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/* ───────── 누적 꺾은선 그래프 ───────── */
export function CumulativeLineChart() {
  const c = useTokenColors();
  let sum = 0;
  const cumulative = CREDIT_MONTHLY.map((d) => ({ month: d.month, value: (sum += d.value) }));
  // Figma: 2개월 간격 점 6개 (1·3·5·7·9·11월)
  const data = cumulative.filter((d) => d.month % 2 === 1);
  const last = data[data.length - 1];

  return (
    <ResponsiveContainer width="100%" height={HEIGHT} className={styles.overflowVisible}>
      <LineChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke={c.borderSecondary} />
        <XAxis
          dataKey="month"
          type="number"
          domain={[1, 11]}
          ticks={[1, 6, 11]}
          interval={0}
          tickFormatter={(m: number) => `${m}월`}
          padding={{ left: 8, right: 8 }}
          axisLine={false}
          tickLine={false}
          height={22}
          tickMargin={4}
          tick={{ ...CHART_FONT, fill: c.fgTertiary }}
        />
        <YAxis hide domain={[0, 50000]} ticks={[0, 25000, 50000]} />
        <Line
          dataKey="value"
          stroke={c.brand}
          strokeWidth={1}
          dot={{ r: 3.5, fill: c.brand, stroke: 'none' }}
          activeDot={false}
          isAnimationActive={false}
        >
          <LabelList
            dataKey="value"
            content={(p: LabelProps) =>
              p.index === data.length - 1 ? (
                <text x={Number(p.x) + 7} y={Number(p.y) + 20} textAnchor="end" fill={c.fgPrimary} {...CHART_FONT}>
                  {formatNumber(last.value)}
                </text>
              ) : null
            }
          />
        </Line>
      </LineChart>
    </ResponsiveContainer>
  );
}

/* ───────── 기능별 파이 그래프 ───────── */
export function FeaturePieChart() {
  const c = useTokenColors();
  const colors = [c.brand, c.strongInverse, c.strong, c.borderStrong];
  return (
    <div className={styles.pieArea}>
      <PieChart width={100} height={100} className={styles.pie}>
        <Pie
          data={CREDIT_BY_FEATURE}
          dataKey="value"
          nameKey="name"
          cx={50}
          cy={50}
          outerRadius={50}
          startAngle={90}
          endAngle={-270}
          stroke={c.surface}
          strokeWidth={2}
          isAnimationActive={false}
        >
          {CREDIT_BY_FEATURE.map((d, i) => (
            <Cell key={d.name} fill={colors[i]} />
          ))}
        </Pie>
      </PieChart>
      <ul className={styles.legend}>
        {CREDIT_BY_FEATURE.map((d, i) => (
          <li key={d.name} className={['text-label-small', styles.legendItem].join(' ')}>
            <span className={styles.legendDot} style={{ background: colors[i] }} />
            <span className={styles.legendName}>{d.name}</span>
            <span className={styles.legendValue}>{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────── 팀별 가로 막대 그래프 ───────── */
export function TeamHorizontalBarChart() {
  const c = useTokenColors();
  const max = Math.max(...CREDIT_BY_TEAM.map((d) => d.value));
  return (
    <ResponsiveContainer width="100%" height={HEIGHT}>
      <BarChart
        data={CREDIT_BY_TEAM}
        layout="vertical"
        margin={{ top: 4, right: 20, bottom: 0, left: 0 }}
        barCategoryGap={0}
      >
        <XAxis type="number" hide domain={[0, max * 1.25]} />
        <YAxis
          type="category"
          dataKey="name"
          width={50}
          axisLine={false}
          tickLine={false}
          tick={(p: { y: number; payload: { value: string } }) => (
            <text x={0} y={p.y} dy={4} textAnchor="start" fill={c.fgSecondary} {...CHART_FONT}>
              {p.payload.value}
            </text>
          )}
        />
        <Bar dataKey="value" barSize={10} radius={5} isAnimationActive={false}>
          {CREDIT_BY_TEAM.map((d) => (
            <Cell key={d.name} fill={d.value === max ? c.brand : c.borderStrong} />
          ))}
          <LabelList
            dataKey="value"
            position="right"
            offset={10}
            formatter={(v: number) => formatNumber(v)}
            style={{ ...CHART_FONT, fill: c.fgPrimary }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ChartByType({ type }: { type: ChartSuggestionType }) {
  switch (type) {
    case 'bar':
      return <MonthlyBarChart />;
    case 'line':
      return <CumulativeLineChart />;
    case 'pie':
      return <FeaturePieChart />;
    case 'horizontal-bar':
      return <TeamHorizontalBarChart />;
  }
}
