import { useState } from 'react';
import Starfield from './components/Starfield.jsx';
import BottomNav from './components/BottomNav.jsx';
import Today from './tabs/Today.jsx';
import Vision from './tabs/Vision.jsx';
import Week from './tabs/Week.jsx';
import Month from './tabs/Month.jsx';
import History from './tabs/History.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';

const TAB_TITLES = {
  today: 'TODAY',
  vision: 'VISION',
  week: 'WEEK',
  month: 'MONTH',
  history: 'HISTORY'
};

const TAB_SUBS = {
  today: '今日に全集中',
  vision: '人生の航路',
  week: '今週のタスク',
  month: '今月の絶対',
  history: '過ぎた日々の軌跡'
};

export default function App() {
  const [tab, setTab] = useLocalStorage('cd.activeTab', 'today');

  return (
    <div className="app">
      <Starfield />
      <header className="app-header">
        <div className="brand">
          <span className="brand-dot" />
          <span className="brand-name">Cosmos Diary</span>
        </div>
        <div className="tab-title">
          <h1>{TAB_TITLES[tab]}</h1>
          <p>{TAB_SUBS[tab]}</p>
        </div>
      </header>

      <main className="app-main">
        {tab === 'today' && <Today />}
        {tab === 'vision' && <Vision />}
        {tab === 'week' && <Week />}
        {tab === 'month' && <Month />}
        {tab === 'history' && <History />}
      </main>

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
