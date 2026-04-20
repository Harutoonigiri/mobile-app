import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const uid = () => Math.random().toString(36).slice(2, 10);

export default function Week() {
  const [tasks, setTasks] = useLocalStorage('cd.week', []);
  const [text, setText] = useState('');

  const add = (e) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTasks([{ id: uid(), text: t, done: false }, ...tasks]);
    setText('');
  };

  const toggle = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div className="tab week">
      <section className="card">
        <h2 className="section-title">
          <span className="title-en">This Week</span>
          <span className="title-jp">今週のタスク</span>
        </h2>
        <p className="meta">
          残り <strong>{remaining}</strong> / {tasks.length}
        </p>

        <form className="add-row" onSubmit={add}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="新しいタスクを追加..."
          />
          <button className="btn primary" type="submit">追加</button>
        </form>

        {tasks.length === 0 ? (
          <p className="empty">今週のタスクはまだありません。</p>
        ) : (
          <ul className="task-list">
            {tasks.map((t) => (
              <li key={t.id} className={`task-row ${t.done ? 'is-done' : ''}`}>
                <button
                  className={`check ${t.done ? 'is-checked' : ''}`}
                  onClick={() => toggle(t.id)}
                  aria-label={t.done ? '未完了に戻す' : '完了にする'}
                >
                  {t.done ? '✓' : ''}
                </button>
                <span className="task-text">{t.text}</span>
                <button
                  className="icon-btn"
                  onClick={() => remove(t.id)}
                  aria-label="削除"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
