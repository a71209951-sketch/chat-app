import type { ReactNode } from 'react';
import { Sidebar, type NavKey } from '../Sidebar/Sidebar';
import { StatusEngine } from '../StatusEngine/StatusEngine';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { useApp } from '../../context/AppContext';
import styles from './AppLayout.module.css';

type AppLayoutProps = {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
  children: ReactNode;
};

/** 공통 프레임: Sidebar(76) + System Controls(우상단) + 콘텐츠 영역 */
export function AppLayout({ active, onNavigate, children }: AppLayoutProps) {
  const { engineStatus, theme, setTheme } = useApp();
  return (
    <div className={styles.frame}>
      <Sidebar active={active} onNavigate={onNavigate} disabledKeys={['guide']} />
      <div className={styles.main}>
        <div className={styles.systemControls}>
          <StatusEngine status={engineStatus} />
          <ThemeToggle mode={theme} onChange={setTheme} />
        </div>
        {children}
      </div>
    </div>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p className={['text-label-small', styles.disclaimer, className ?? ''].join(' ')}>
      AI가 부정확한 정보를 제공할 수 있습니다.
    </p>
  );
}
