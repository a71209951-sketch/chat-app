import { useMemo } from 'react';

/**
 * Recharts는 SVG 속성(fill/stroke)에 색을 넣으므로 CSS 변수를 런타임에 읽어 hex로 넘긴다.
 * 색의 단일 출처는 src/styles/tokens.css.
 */
const TOKENS = {
  brand: '--surface-brand-primary',
  strongInverse: '--surface-neutral-strong-inverse',
  strong: '--surface-neutral-strong',
  borderStrong: '--border-neutral-strong',
  borderSecondary: '--border-neutral-secondary',
  fgPrimary: '--foreground-neutral-primary',
  fgSecondary: '--foreground-neutral-secondary',
  fgTertiary: '--foreground-neutral-tertiary',
  surface: '--surface-neutral-secondary',
} as const;

export type TokenColors = Record<keyof typeof TOKENS, string>;

export function useTokenColors(): TokenColors {
  return useMemo(() => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(
      Object.entries(TOKENS).map(([k, v]) => [k, style.getPropertyValue(v).trim()]),
    ) as TokenColors;
  }, []);
}

export const CHART_FONT = { fontSize: 12, fontWeight: 500 } as const;
export const formatNumber = (n: number) => n.toLocaleString('ko-KR');
