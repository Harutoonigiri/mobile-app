import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const uid = () => Math.random().toString(36).slice(2, 10);

function TaskSection({ title, titleJP, tagline, items, setItems, placeholder }) {
  const [text, setText] = useState('');

  const add = (e) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    setItems([{ id: uid(), text: t, done: false }, ...items]);
    setText('');
  };

  const toggle = (id) =>
    setItems(items.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setItems(items.filter((t) => t.id !== id));

  return (
    <section className="card">
      <h2 className="section-title">
        <span className="title-en">{title}</span>
        <span className="title-jp">{titleJP}</span>
      </h2>
      {tagline && <p className="meta">{tagline}</p>}

      <form className="add-row" onSubmit={add}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
        />
        <button className="btn primary" type="submit">追加</button>
      </form>

      {items.length === 0 ? (
        <p className="empty">まだ何もありません。</p>
      ) : (
        <ul className="task-list">
          {items.map((t) => (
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
  );
}

export default function Month() {
  const [tasks, setTasks] = useLocalStorage('cd.month.tasks', []);
  const [musts, setMusts] = useLocalStorage('cd.month.musts', []);

  return (
    <div className="tab month">
      <TaskSection
        title="This Month"
        titleJP="今月のタスク"
        tagline="広く、軽やかに"
        items={tasks}
        setItems={setTasks}
        placeholder="今月やりたいこと..."
      />
      <TaskSection
        title="Absolute MUST"
        titleJP="今月の絶対やること"
        tagline="これだけは、必ず。"
        items={musts}
        setItems={setMusts}
        placeholder="何があっても成し遂げる..."
      />
    </div>
  );
}
