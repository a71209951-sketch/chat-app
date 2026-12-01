import { useState } from 'react';
import { AppLayout } from './components/AppLayout/AppLayout';
import type { NavKey } from './components/Sidebar/Sidebar';
import type { ChartLayout } from './components/charts/ChartSuggestions';
import { AppProvider } from './context/AppContext';
import { ChatPage } from './features/chat/ChatPage';
import { useChat } from './features/chat/useChat';
import { DevPanel } from './features/dev/DevPanel';
import { HomePage } from './features/home/HomePage';
import { SearchPage } from './features/search/SearchPage';

type View = 'home' | 'chat' | 'search';

/** ?view=chat|search, ?layout=grid|carousel|accordion 로 초기 상태 지정 가능 */
const params = new URLSearchParams(window.location.search);
const initialView = (['home', 'chat', 'search'] as const).find((v) => v === params.get('view')) ?? 'home';
const initialLayout = (['grid', 'carousel', 'accordion'] as const).find((v) => v === params.get('layout')) ?? 'grid';

function Shell() {
  const [view, setView] = useState<View>(initialView);
  const [layout, setLayout] = useState<ChartLayout>(initialLayout);
  const chat = useChat();

  const navigate = (key: NavKey) => {
    if (key === 'home' || key === 'chat' || key === 'search') setView(key);
  };

  const ask: typeof chat.ask = (question, opts) => {
    chat.ask(question, opts);
    setView('chat');
  };

  return (
    <AppLayout active={view} onNavigate={navigate}>
      {view === 'home' && <HomePage onAsk={ask} />}
      {view === 'chat' && (
        <ChatPage turns={chat.turns} busy={chat.busy} layout={layout} onAsk={ask} onRegenerate={chat.regenerate} />
      )}
      {view === 'search' && <SearchPage />}
      {import.meta.env.DEV && <DevPanel layout={layout} onLayoutChange={setLayout} />}
    </AppLayout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
