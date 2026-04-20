import { useLocalStorage } from '../hooks/useLocalStorage.js';

const uid = () => Math.random().toString(36).slice(2, 10);

const defaults = {
  mission: '',
  longTerm: [],
  oneYear: []
};

function EditableList({ items, onChange, placeholder }) {
  const add = () => onChange([...items, { id: uid(), text: '' }]);
  const update = (id, text) =>
    onChange(items.map((i) => (i.id === id ? { ...i, text } : i)));
  const remove = (id) => onChange(items.filter((i) => i.id !== id));

  return (
    <div className="editable-list">
      {items.length === 0 && <p className="empty">まだ何も書かれていません。</p>}
      <ul>
        {items.map((i, idx) => (
          <li key={i.id} className="editable-row">
            <span className="row-num">{String(idx + 1).padStart(2, '0')}</span>
            <input
              className="row-input"
              value={i.text}
              onChange={(e) => update(i.id, e.target.value)}
              placeholder={placeholder}
            />
            <button
              className="icon-btn"
              onClick={() => remove(i.id)}
              aria-label="削除"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <button className="btn ghost full" onClick={add}>
        + 追加する
      </button>
    </div>
  );
}

export default function Vision() {
  const [vision, setVision] = useLocalStorage('cd.vision', defaults);

  return (
    <div className="tab vision">
      <section className="card">
        <h2 className="section-title">
          <span className="title-en">Mission</span>
          <span className="title-jp">人生のミッション</span>
        </h2>
        <textarea
          className="mission"
          value={vision.mission}
          onChange={(e) => setVision({ ...vision, mission: e.target.value })}
          placeholder="あなたの北極星は何？"
          rows={5}
        />
      </section>

      <section className="card">
        <h2 className="section-title">
          <span className="title-en">Long-term Goals</span>
          <span className="title-jp">長期目標</span>
        </h2>
        <EditableList
          items={vision.longTerm || []}
          onChange={(longTerm) => setVision({ ...vision, longTerm })}
          placeholder="5〜10年で達成したいこと"
        />
      </section>

      <section className="card">
        <h2 className="section-title">
          <span className="title-en">One-year Goals</span>
          <span className="title-jp">1年目標</span>
        </h2>
        <EditableList
          items={vision.oneYear || []}
          onChange={(oneYear) => setVision({ ...vision, oneYear })}
          placeholder="今年のうちに掴むこと"
        />
      </section>
    </div>
  );
}
