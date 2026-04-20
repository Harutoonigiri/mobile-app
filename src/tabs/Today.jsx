import { useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { todayKey, formatJP } from '../utils/date.js';

const emptyEntry = () => ({
  musts: [
    { text: '', done: false },
    { text: '', done: false },
    { text: '', done: false }
  ],
  diary: ''
});

export default function Today() {
  const key = todayKey();
  const [entries, setEntries] = useLocalStorage('cd.entries', {});
  const [draft, setDraft] = useState(() => entries[key] || emptyEntry());
  const [savedAt, setSavedAt] = useState(null);

  useEffect(() => {
    setDraft(entries[key] || emptyEntry());
  }, [key]); // eslint-disable-line

  const updateMust = (i, patch) => {
    setDraft((d) => {
      const musts = d.musts.map((m, idx) => (idx === i ? { ...m, ...patch } : m));
      return { ...d, musts };
    });
  };

  const save = () => {
    setEntries((prev) => ({ ...prev, [key]: draft }));
    setSavedAt(new Date());
  };

  return (
    <div className="tab today">
      <div className="date-chip">{formatJP(key)}</div>

      <section className="card">
        <h2 className="section-title">
          <span className="title-en">Today&apos;s MUST</span>
          <span className="title-jp">今日の絶対3つ</span>
        </h2>
        <ul className="must-list">
          {draft.musts.map((m, i) => (
            <li key={i} className={`must-item ${m.done ? 'is-done' : ''}`}>
              <button
                type="button"
                className={`check ${m.done ? 'is-checked' : ''}`}
                onClick={() => updateMust(i, { done: !m.done })}
                aria-label={m.done ? '未完了に戻す' : '完了にする'}
              >
                {m.done ? '✓' : ''}
              </button>
              <input
                className="must-input"
                value={m.text}
                onChange={(e) => updateMust(i, { text: e.target.value })}
                placeholder={`MUST ${i + 1}`}
                maxLength={80}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="section-title">
          <span className="title-en">Diary</span>
          <span className="title-jp">今日の日記</span>
        </h2>
        <textarea
          className="diary"
          value={draft.diary}
          onChange={(e) => setDraft((d) => ({ ...d, diary: e.target.value }))}
          placeholder="星に語るように、今日を書き残す。"
          rows={10}
        />
      </section>

      <div className="actions">
        <button className="btn primary" onClick={save}>
          <span>保存する</span>
          <span className="btn-sparkle">✦</span>
        </button>
        {savedAt && (
          <span className="saved-at">
            保存済 {savedAt.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
    </div>
  );
}
