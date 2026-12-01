import dotConnected from '../../assets/figma/dot-connected.svg';
import dotDisconnected from '../../assets/figma/dot-disconnected.svg';
import styles from './StatusEngine.module.css';

export type EngineStatus = 'connected' | 'disconnected';

const LABEL: Record<EngineStatus, string> = {
  connected: '분석 엔진 연결됨',
  disconnected: '분석 엔진 연결 끊김',
};

/** Figma `Status/Engine` (1003:284) — Connected / Disconnected */
export function StatusEngine({ status }: { status: EngineStatus }) {
  return (
    <div className={styles.status} role="status">
      <img src={status === 'connected' ? dotConnected : dotDisconnected} alt="" width={7} height={7} />
      <span className="text-label-small">{LABEL[status]}</span>
    </div>
  );
}
