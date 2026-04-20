const TABS = [
  { key: 'today', label: 'TODAY', icon: '☀' },
  { key: 'vision', label: 'VISION', icon: '✦' },
  { key: 'week', label: 'WEEK', icon: '◐' },
  { key: 'month', label: 'MONTH', icon: '☾' },
  { key: 'history', label: 'HISTORY', icon: '⟲' }
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="メインナビゲーション">
      {TABS.map((t) => (
        <button
          key={t.key}
          className={`nav-item ${active === t.key ? 'is-active' : ''}`}
          onClick={() => onChange(t.key)}
          aria-current={active === t.key ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true">{t.icon}</span>
          <span className="nav-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
