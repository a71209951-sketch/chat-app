import { useState } from 'react';
import { mockFlags } from '../../api/mockApi';
import type { ChartLayout } from '../../components/charts/ChartSuggestions';
import { useApp } from '../../context/AppContext';
import styles from './DevPanel.module.css';

type DevPanelProps = {
  layout: ChartLayout;
  onLayoutChange: (layout: ChartLayout) => void;
};

/**
 * 개발 모드 전용(import.meta.env.DEV) 상태 전환 패널 — Figma에 없는 UI.
 * 디자인의 여러 상태(그래프 3안, 엔진 연결 끊김, 검색 오류)를 확인하기 위한 도구.
 */
export function DevPanel({ layout, onLayoutChange }: DevPanelProps) {
  const { engineStatus, setEngineStatus } = useApp();
  const [open, setOpen] = useState(false);
  const [failSearch, setFailSearch] = useState(mockFlags.failSearch);

  return (
    <div className={styles.panel}>
      {open && (
        <div className={styles.body}>
          <fieldset>
            <legend>그래프 제안 배치</legend>
            {(['grid', 'carousel', 'accordion'] as const).map((l) => (
              <label key={l}>
                <input type="radio" name="layout" checked={layout === l} onChange={() => onLayoutChange(l)} />
                {l === 'grid' ? '그리드' : l === 'carousel' ? '캐러셀' : '아코디언'}
              </label>
            ))}
          </fieldset>
          <label>
            <input
              type="checkbox"
              checked={engineStatus === 'disconnected'}
              onChange={(e) => setEngineStatus(e.target.checked ? 'disconnected' : 'connected')}
            />
            분석 엔진 연결 끊김
          </label>
          <label>
            <input
              type="checkbox"
              checked={failSearch}
              onChange={(e) => {
                mockFlags.failSearch = e.target.checked;
                setFailSearch(e.target.checked);
              }}
            />
            검색 실패 시뮬레이션(500)
          </label>
        </div>
      )}
      <button type="button" className={styles.toggle} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        DEV
      </button>
    </div>
  );
}
