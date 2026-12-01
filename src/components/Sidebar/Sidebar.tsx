import logoMark from '../../assets/figma/logo-mark.svg';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './Sidebar.module.css';

export type NavKey = 'home' | 'guide' | 'chat' | 'search';

const NAV: { key: Exclude<NavKey, 'home'>; label: string; icon: IconName }[] = [
  { key: 'guide', label: '가이드', icon: 'book-open' },
  { key: 'chat', label: '채팅 목록', icon: 'message-square' },
  { key: 'search', label: '검색', icon: 'search' },
];

type SidebarProps = {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
  /** 화면이 없는 메뉴(가이드 등) */
  disabledKeys?: NavKey[];
};

/** Figma `Sidebar` (1003:323) + `Logo` (1003:314) */
export function Sidebar({ active, onNavigate, disabledKeys = [] }: SidebarProps) {
  return (
    <nav className={styles.sidebar} aria-label="주 메뉴">
      <button type="button" className={styles.logo} aria-label="홈" onClick={() => onNavigate('home')}>
        <img src={logoMark} alt="" width={12.8479} height={16.8304} className={styles.logoMark} />
      </button>
      <ul className={styles.nav}>
        {NAV.map((item) => {
          const disabled = disabledKeys.includes(item.key);
          return (
            <li key={item.key}>
              <button
                type="button"
                className={[styles.navItem, active === item.key ? styles.active : ''].join(' ')}
                aria-label={disabled ? `${item.label} (준비 중)` : item.label}
                title={disabled ? `${item.label} (준비 중)` : item.label}
                aria-current={active === item.key ? 'page' : undefined}
                aria-disabled={disabled || undefined}
                onClick={() => !disabled && onNavigate(item.key)}
              >
                <Icon name={item.icon} />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
