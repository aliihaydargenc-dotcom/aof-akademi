'use client';
import { useState } from 'react';
import { questionFormats, type Exercise as Task } from './assessment';

const taskHints: Record<Task['type'], string> = {
  order: 'Adımları yukarıdan aşağıya doğru işlem sırasına diz (↑ / ↓):',
  match: 'Her kavramı doğru karşılığıyla eşleştir:',
  output: 'Kodun ekrana yazdıracağı çıktıyı adım adım izleyip tam olarak yaz:',
  debug: 'Hatalı satırı veya eksik döngü/koşul ifadesini düzeltilmiş hâliyle yaz:',
  graph: 'Grafik, tablo veya veri yapısına bakarak doğru sonucu yaz:',
  number: 'Hesapladığın sayısal sonucu yaz (ondalık için nokta veya virgül kullanabilirsin):',
  short: 'Kısa ve net yanıtını yaz:',
};

export function Exercise({
  task,
  answer,
  locked,
  submit,
}: {
  task: Task;
  answer?: string;
  locked: boolean;
  submit: (value: string) => void;
}) {
  const [text, setText] = useState(answer ?? '');
  const [order, setOrder] = useState(() => answer?.split('|') ?? (task.type === 'order' ? task.items.slice() : []));
  const [pairs, setPairs] = useState(() => answer?.split('|') ?? []);

  return (
    <form
      className="experiment"
      onSubmit={event => {
        event.preventDefault();
        const result =
          task.type === 'order'
            ? order.join('|')
            : task.type === 'match'
              ? pairs.join('|')
              : text.trim();
        if (result) submit(result);
      }}
    >
      <div className="exercise-type-row">
        <span className="chapter-badge">{questionFormats[task.type]}</span>
      </div>
      <p className="visual-hint" style={{ marginTop: 4 }}>{taskHints[task.type]}</p>

      {task.type === 'order' ? (
        <ol className="ordered-answer">
          {order.map((item, index) => (
            <li key={item} className="order-card">
              <span className="order-badge">{index + 1}</span>
              <span className="order-text">{item}</span>
              <div className="order-actions">
                <button
                  type="button"
                  className="secondary order-btn"
                  disabled={locked || index === 0}
                  aria-label={item + ' yukarı'}
                  onClick={() => setOrder(move(order, index, -1))}
                >
                  ↑ Yukarı
                </button>
                <button
                  type="button"
                  className="secondary order-btn"
                  disabled={locked || index === order.length - 1}
                  aria-label={item + ' aşağı'}
                  onClick={() => setOrder(move(order, index, 1))}
                >
                  ↓ Aşağı
                </button>
              </div>
            </li>
          ))}
        </ol>
      ) : task.type === 'match' ? (
        <div className="input-grid">
          {task.items.map((item, index) => (
            <label className="field" key={item}>
              {item}
              <select
                required
                disabled={locked}
                value={pairs[index] ?? ''}
                onChange={event => {
                  const next = pairs.slice();
                  next[index] = event.target.value;
                  setPairs(next);
                }}
              >
                <option value="">Eşini seç</option>
                {task.expected.slice().sort((a, b) => a.localeCompare(b, 'tr')).map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      ) : (
        <label className="field">
          Yanıtın
          <input
            required
            maxLength={200}
            disabled={locked}
            inputMode={task.type === 'number' ? 'decimal' : 'text'}
            placeholder={task.type === 'output' ? 'Örn: 6' : task.type === 'number' ? 'Örn: 2.5' : 'Yanıtını buraya yaz'}
            value={text}
            onChange={event => setText(event.target.value)}
          />
        </label>
      )}
      {!locked && <button type="submit" className="primary">Yanıtı kaydet</button>}
    </form>
  );
}

function move(items: string[], index: number, delta: number) {
  const next = items.slice();
  [next[index], next[index + delta]] = [next[index + delta], next[index]];
  return next;
}
