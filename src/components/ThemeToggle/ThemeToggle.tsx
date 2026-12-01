import toggleLight from '../../assets/figma/toggle-light.svg';
import toggleDark from '../../assets/figma/toggle-dark.svg';
import toggleLightDisabled from '../../assets/figma/toggle-light-disabled.svg';
import toggleDarkDisabled from '../../assets/figma/toggle-dark-disabled.svg';
import styles from './ThemeToggle.module.css';

export type ThemeMode = 'light' | 'dark';

type ThemeToggleProps = {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  disabled?: boolean;
};

/**
 * Figma `Toggle` (1003:343) — Mode Light / Dark × State Default / Disabled.
 * Figma에서 내보낸 SVG를 상태별로 교체한다.
 * 다크 테마 토큰은 1차 범위 제외 → 토글은 data-theme 속성만 바꾼다.
 */
export function ThemeToggle({ mode, onChange, disabled }: ThemeToggleProps) {
  const src =
    mode === 'light'
      ? disabled
        ? toggleLightDisabled
        : toggleLight
      : disabled
        ? toggleDarkDisabled
        : toggleDark;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={mode === 'dark'}
      aria-label="다크 모드"
      className={styles.toggle}
      disabled={disabled}
      onClick={() => onChange(mode === 'light' ? 'dark' : 'light')}
    >
      <img src={src} alt="" width={60} height={disabled ? 28 : 29} className={styles.image} />
    </button>
  );
}
