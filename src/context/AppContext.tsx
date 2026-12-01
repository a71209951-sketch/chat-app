import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { EngineStatus } from '../components/StatusEngine/StatusEngine';
import type { ThemeMode } from '../components/ThemeToggle/ThemeToggle';
import { reconnectEngine } from '../api/mockApi';

type AppState = {
  engineStatus: EngineStatus;
  setEngineStatus: (s: EngineStatus) => void;
  reconnecting: boolean;
  reconnect: () => Promise<void>;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [engineStatus, setEngineStatus] = useState<EngineStatus>('connected');
  const [reconnecting, setReconnecting] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const reconnect = useCallback(async () => {
    setReconnecting(true);
    try {
      setEngineStatus(await reconnectEngine());
    } finally {
      setReconnecting(false);
    }
  }, []);

  const value = useMemo(
    () => ({ engineStatus, setEngineStatus, reconnecting, reconnect, theme, setTheme }),
    [engineStatus, reconnecting, reconnect, theme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
