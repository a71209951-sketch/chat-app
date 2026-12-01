import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './StateBox.module.css';

type StateBoxProps = {
  /** 상단 아이콘 배지 또는 커스텀 요소(예: 엔진 상태) */
  icon?: IconName;
  top?: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
};

/** 검색 결과 없음 / 오류 / 오프라인 안내 박스 (Figma Search-06/07/08) */
export function StateBox({ icon, top, title, description, actionLabel, onAction, actionDisabled }: StateBoxProps) {
  return (
    <div className={styles.box} role="status">
      {icon && (
        <span className={styles.badge}>
          <Icon name={icon} />
        </span>
      )}
      {top}
      <div className={styles.message}>
        <p className={['text-body-medium', styles.title].join(' ')}>{title}</p>
        <p className={['text-label-small', styles.description].join(' ')}>{description}</p>
      </div>
      {actionLabel && (
        <Button variant="outlined" size="small" iconLeft="refresh-cw" onClick={onAction} disabled={actionDisabled}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
