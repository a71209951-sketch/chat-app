import { Icon, type IconName } from '../Icon/Icon';
import styles from './Card.module.css';

type CardProps = {
  lines: [string, string];
  icon: IconName;
  /** 지정하면 버튼으로 렌더링 */
  onClick?: () => void;
  disabled?: boolean;
  /** 로딩 플레이스홀더처럼 흐린 텍스트 */
  muted?: boolean;
  className?: string;
};

/**
 * Figma `Card/Prompt` (1003:277) — State Default / Disabled.
 * 추천 질문 카드, 그래프 검색 결과 카드, 로딩 카드에 공통 사용.
 */
export function Card({ lines, icon, onClick, disabled, muted, className }: CardProps) {
  const cls = [
    styles.card,
    onClick ? styles.interactive : '',
    disabled ? styles.disabled : '',
    muted ? styles.muted : '',
    className ?? '',
  ].join(' ');
  const content = (
    <>
      <span className={['text-label-small', styles.text].join(' ')}>
        {lines[0]}
        <br />
        {lines[1]}
      </span>
      <Icon name={icon} tone={disabled ? 'disabled' : 'default'} />
    </>
  );

  if (onClick) {
    return (
      <button type="button" className={cls} onClick={onClick} disabled={disabled} aria-label={lines.join(' ')}>
        {content}
      </button>
    );
  }
  return <div className={cls}>{content}</div>;
}
