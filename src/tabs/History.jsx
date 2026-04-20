import { useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { formatJP } from '../utils/date.js';

export default function History() {
  const [entries] = useLocalStorage('cd.entries', {});
  const [openKey, setOpenKey] = useState(null);

  const days = useMemo(() => {
    return Object.keys(entries)
      .filter((k) => {
        const e = entries[k];
        if (!e) return false;
        const hasDiary = (e.diary || '').trim().length > 0;
        const hasMust = (e.musts || []).some((m) => (m.text || '').trim().length > 0);
        return hasDiary || hasMust;
      })
      .sort((a, b) => (a < b ? 1 : -1));
  }, [entries]);

  if (days.length === 0) {
    return (
      <div className="tab history">
        <section className="card">
          <h2 className="section-title">
            <span className="title-en">History</span>
            <span className="title-jp">記録</span>
          </h2>
          <p className="empty">まだ記録された日はありません。<br />TODAYで今日を綴じ、星に記そう。</p>
        </section>
      </div>
    );
  }

  return (
    <div className="tab history">
      <ul className="history-list">
        {days.map((k) => {
          const e = entries[k];
          const isOpen = openKey === k;
          const doneCount = (e.musts || []).filter((m) => m.done && (m.text || '').trim()).length;
          const mustCount = (e.musts || []).filter((m) => (m.text || '').trim()).length;
          return (
            <li key={k} className={`history-item ${isOpen ? 'is-open' : ''}`}>
              <button
                className="history-head"
                onClick={() => setOpenKey(isOpen ? null : k)}
                aria-expanded={isOpen}
              >
                <span className="history-date">{formatJP(k)}</span>
                <span className="history-meta">
                  MUST {doneCount}/{mustCount}
                  <span className="chev">{isOpen ? '▾' : '▸'}</span>
                </span>
              </button>
              {isOpen && (
                <div className="history-body">
                  {mustCount > 0 && (
                    <ul className="must-list readonly">
                      {e.musts
                        .filter((m) => (m.text || '').trim())
                        .map((m, i) => (
                          <li key={i} className={`must-item ${m.done ? 'is-done' : ''}`}>
                            <span className={`check ${m.done ? 'is-checked' : ''}`}>
                              {m.done ? '✓' : ''}
                            </span>
                            <span className="must-input readonly">{m.text}</span>
                          </li>
                        ))}
                    </ul>
                  )}
                  {(e.diary || '').trim() && (
                    <div className="diary-readonly">{e.diary}</div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
