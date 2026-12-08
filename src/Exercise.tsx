import { useState } from 'react';
import type { Exercise as Task } from './assessment';

export function Exercise({ task, answer, locked, submit }: {
  task: Task; answer?: string; locked: boolean; submit: (value: string) => void;
}) {
  const [text, setText] = useState(answer ?? '');
  const [order, setOrder] = useState(() => answer?.split('|') ?? (task.type === 'order' ? task.items.slice() : []));
  const [pairs, setPairs] = useState(() => answer?.split('|') ?? []);
  return <form className="experiment" onSubmit={event => {
    event.preventDefault();
    const result = task.type === 'order' ? order.join('|') : task.type === 'match' ? pairs.join('|') : text.trim();
    if (result) submit(result);
  }}>
    {task.type === 'order' ? <ol className="ordered-answer">{order.map((item, index) => <li key={item}>
      <span>{item}</span>
      <button type="button" className="secondary" disabled={locked || index === 0} aria-label={item + ' yukarı'}
        onClick={() => setOrder(move(order, index, -1))}>Yukarı</button>
      <button type="button" className="secondary" disabled={locked || index === order.length - 1} aria-label={item + ' aşağı'}
        onClick={() => setOrder(move(order, index, 1))}>Aşağı</button>
    </li>)}</ol> : task.type === 'match' ? <div className="input-grid">
      {task.items.map((item, index) => <label className="field" key={item}>{item}
        <select required disabled={locked} value={pairs[index] ?? ''} onChange={event => {
          const next = pairs.slice(); next[index] = event.target.value; setPairs(next);
        }}>
          <option value="">Eşini seç</option>
          {task.expected.slice().sort((a, b) => a.localeCompare(b, 'tr')).map(option =>
            <option key={option} value={option}>{option}</option>)}
        </select>
      </label>)}
    </div> : <label className="field">Yanıtın
      <input required maxLength={200} disabled={locked} inputMode={task.type === 'number' ? 'decimal' : 'text'}
        value={text} onChange={event => setText(event.target.value)} />
    </label>}
    {!locked && <button type="submit" className="primary">Yanıtı kaydet</button>}
  </form>;
}

function move(items: string[], index: number, delta: number) {
  const next = items.slice();
  [next[index], next[index + delta]] = [next[index + delta], next[index]];
  return next;
}
