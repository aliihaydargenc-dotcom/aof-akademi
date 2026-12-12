'use client';
import React, { useMemo, useState } from 'react';
import { SimControls } from './SimControls';

export type SortFrame = {
  values: number[];
  active: number[];
  comparisons: number;
  swaps: number;
  text: string;
};

export function generateSortFrames(kind: 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick'): SortFrame[] {
  const a = [6, 3, 5, 1, 4];
  let comparisons = 0;
  let swaps = 0;
  const frames: SortFrame[] = [{ values: [...a], active: [], comparisons: 0, swaps: 0, text: 'Başlangıç dizisi: [6, 3, 5, 1, 4].' }];
  const save = (active: number[], text: string) =>
    frames.push({ values: [...a], active, comparisons, swaps, text });

  if (kind === 'bubble') {
    for (let end = a.length - 1; end > 0; end--) {
      for (let j = 0; j < end; j++) {
        comparisons++;
        save([j, j + 1], `${a[j]} ile ${a[j + 1]} karşılaştırılıyor.`);
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swaps++;
          save([j, j + 1], `Büyük değer sağa taşındı (${a[j]} ↔ ${a[j + 1]}).`);
        }
      }
    }
  } else if (kind === 'selection') {
    for (let i = 0; i < a.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        comparisons++;
        save([min, j], `En küçük aday ${a[min]} ile ${a[j]} karşılaştırılıyor.`);
        if (a[j] < a[min]) min = j;
      }
      if (min !== i) {
        [a[i], a[min]] = [a[min], a[i]];
        swaps++;
        save([i, min], `En küçük değer ${a[i]} kesin yerine (${i}. indeks) yerleştirildi.`);
      }
    }
  } else if (kind === 'insertion') {
    for (let i = 1; i < a.length; i++) {
      let j = i;
      save([i], `${a[i]} sıralı sol bölüme yerleştirilecek.`);
      while (j > 0) {
        comparisons++;
        if (a[j - 1] > a[j]) {
          [a[j - 1], a[j]] = [a[j], a[j - 1]];
          swaps++;
          save([j - 1, j], `${a[j - 1]} sola kaydırıldı.`);
          j--;
        } else break;
      }
    }
  } else if (kind === 'merge') {
    const mergeSort = (l: number, r: number) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2);
      mergeSort(l, m);
      mergeSort(m + 1, r);
      const left = a.slice(l, m + 1);
      const right = a.slice(m + 1, r + 1);
      let i = 0, j = 0, k = l;
      while (i < left.length && j < right.length) {
        comparisons++;
        if (left[i] <= right[j]) {
          a[k++] = left[i++];
        } else {
          a[k++] = right[j++];
          swaps++;
        }
        save([k - 1], `Birleştirme (Merge): [${l}..${r}] aralığı sıralanıyor.`);
      }
      while (i < left.length) { a[k++] = left[i++]; }
      while (j < right.length) { a[k++] = right[j++]; }
      save(Array.from({ length: r - l + 1 }, (_, idx) => l + idx), `[${l}..${r}] alt dizisi birleştirildi.`);
    };
    mergeSort(0, a.length - 1);
  } else {
    const quick = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const pivot = a[hi];
      save([hi], `Pivot seçildi: ${pivot}`);
      let p = lo;
      for (let j = lo; j < hi; j++) {
        comparisons++;
        save([j, hi], `${a[j]} pivot (${pivot}) ile karşılaştırılıyor.`);
        if (a[j] < pivot) {
          [a[p], a[j]] = [a[j], a[p]];
          swaps++;
          save([p, j], `${a[p]} pivotun soluna alındı.`);
          p++;
        }
      }
      [a[p], a[hi]] = [a[hi], a[p]];
      swaps++;
      save([p], `Pivot ${pivot} kesin konumuna (${p}) yerleşti.`);
      quick(lo, p - 1);
      quick(p + 1, hi);
    };
    quick(0, a.length - 1);
  }
  save([], `Sıralama bitti! Toplam ${comparisons} karşılaştırma, ${swaps} yer değiştirme.`);
  return frames;
}

export function AlgoSortVisual() {
  const [kind, setKind] = useState<'bubble' | 'selection' | 'insertion' | 'merge' | 'quick'>('bubble');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const frames = useMemo(() => generateSortFrames(kind), [kind]);
  const k = Math.min(step, frames.length - 1);
  const frame = frames[k];

  const selectKind = (next: typeof kind) => {
    setPlaying(false);
    setKind(next);
    setStep(0);
  };

  return (
    <section className="guide-visual-card" aria-label="Sıralama algoritmaları simülasyonu">
      <div className="guide-visual-head">
        <h2>Sıralama Simülatörü (Karşılaştırma &amp; Takas Sayaçlı)</h2>
        <div className="visual-choices">
          {([
            ['bubble', 'Bubble'],
            ['selection', 'Selection'],
            ['insertion', 'Insertion'],
            ['merge', 'Merge'],
            ['quick', 'Quick'],
          ] as const).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={kind === id} onClick={() => selectKind(id)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="sim-param-bar">
        <span className="sim-pill">Karşılaştırma: <strong>{frame.comparisons}</strong></span>
        <span className="sim-pill">Yer değiştirme: <strong>{frame.swaps}</strong></span>
      </div>

      <div className="sort-values" aria-label="Dizi elemanları">
        {frame.values.map((v, idx) => (
          <div key={idx} className={frame.active.includes(idx) ? 'highlight' : ''}>
            {v}
          </div>
        ))}
      </div>

      <p className="visual-explanation" aria-live="polite">{frame.text}</p>
      <SimControls
        step={k}
        total={frames.length}
        playing={playing}
        speedIdx={speedIdx}
        onStep={setStep}
        onTogglePlay={() => setPlaying(p => !p)}
        onReset={() => { setPlaying(false); setStep(0); }}
        onSpeedChange={setSpeedIdx}
      />
    </section>
  );
}

export function AlgoSearchVisual() {
  const arr = [2, 5, 8, 11, 14, 19, 23];
  const [mode, setMode] = useState<'binary' | 'linear'>('binary');
  const [target, setTarget] = useState(14);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const frames = useMemo(() => {
    const list: { lo: number; hi: number; mid: number; found?: boolean; text: string }[] = [];
    if (mode === 'binary') {
      let lo = 0, hi = arr.length - 1;
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (arr[mid] === target) {
          list.push({ lo, hi, mid, found: true, text: `Orta indeks ${mid} (değer ${arr[mid]}): Hedef ${target} bulundu!` });
          break;
        } else if (arr[mid] < target) {
          list.push({ lo, hi, mid, text: `Orta değer ${arr[mid]} < ${target}. Sol yarı elenir, yeni aralık [${mid + 1}..${hi}].` });
          lo = mid + 1;
        } else {
          list.push({ lo, hi, mid, text: `Orta değer ${arr[mid]} > ${target}. Sağ yarı elenir, yeni aralık [${lo}..${mid - 1}].` });
          hi = mid - 1;
        }
      }
    } else {
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
          list.push({ lo: i, hi: arr.length - 1, mid: i, found: true, text: `İndeks ${i} kontrol edildi: ${arr[i]} == ${target}. Hedef bulundu!` });
          break;
        }
        list.push({ lo: i, hi: arr.length - 1, mid: i, text: `İndeks ${i}: ${arr[i]} ≠ ${target}, sıradaki elemana geçilir.` });
      }
    }
    return list;
  }, [mode, target]);

  const k = Math.min(step, frames.length - 1);
  const cur = frames[k];

  return (
    <section className="guide-visual-card" aria-label="Doğrusal ve ikili arama simülasyonu">
      <div className="guide-visual-head">
        <h2>Arama Simülatörü: {mode === 'binary' ? 'İkili Arama O(log n)' : 'Doğrusal Arama O(n)'}</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={mode === 'binary'} onClick={() => { setPlaying(false); setMode('binary'); setStep(0); }}>İkili Arama</button>
          <button type="button" aria-pressed={mode === 'linear'} onClick={() => { setPlaying(false); setMode('linear'); setStep(0); }}>Doğrusal Arama</button>
        </div>
      </div>
      <div className="sim-param-bar">
        <span>Hedef seç:</span>
        {[5, 14, 23].map(v => (
          <button key={v} type="button" className="secondary sim-btn" aria-pressed={target === v} onClick={() => { setPlaying(false); setTarget(v); setStep(0); }}>
            {v}
          </button>
        ))}
      </div>
      <div className="concept-cells">
        {arr.map((v, i) => {
          const inRange = i >= cur.lo && i <= cur.hi;
          const isMid = i === cur.mid;
          return (
            <div
              key={v}
              className={isMid ? 'highlight' : ''}
              style={{ opacity: inRange ? 1 : 0.32, borderColor: isMid && cur.found ? 'var(--good)' : undefined }}
            >
              <small style={{ display: 'block', fontSize: 10, color: 'var(--muted)' }}>[{i}]</small>
              <strong>{v}</strong>
            </div>
          );
        })}
      </div>
      <p className="visual-explanation" aria-live="polite">{cur.text}</p>
      <SimControls
        step={k}
        total={frames.length}
        playing={playing}
        speedIdx={speedIdx}
        onStep={setStep}
        onTogglePlay={() => setPlaying(p => !p)}
        onReset={() => { setPlaying(false); setStep(0); }}
        onSpeedChange={setSpeedIdx}
      />
    </section>
  );
}

export function AlgoBigOVisual() {
  const [n, setN] = useState(100);
  const ops = [
    { label: 'O(1)', val: 1, color: 'var(--good)' },
    { label: 'O(log n)', val: Math.max(1, Math.round(Math.log2(n))), color: 'var(--accent)' },
    { label: 'O(n)', val: n, color: '#d97706' },
    { label: 'O(n log n)', val: Math.round(n * Math.log2(n)), color: '#9333ea' },
    { label: 'O(n²)', val: n * n, color: 'var(--bad)' },
  ];

  return (
    <section className="guide-visual-card" aria-label="Big-O karmaşıklık karşılaştırması">
      <div className="guide-visual-head">
        <h2>Etkileşimli Big-O Büyüme Karşılaştırması</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Veri boyutu (n = <strong>{n}</strong>)
          <input type="range" min={10} max={500} step={10} value={n} onChange={e => setN(Number(e.target.value))} />
        </label>
      </div>
      <svg viewBox="0 0 640 170" className="guide-svg" role="img" aria-label="Big-O büyüme eğrileri">
        <line x1="50" y1="142" x2="290" y2="142" stroke="var(--muted)" strokeWidth="1.5" />
        <line x1="50" y1="142" x2="50" y2="18" stroke="var(--muted)" strokeWidth="1.5" />
        <line x1="50" y1="130" x2="275" y2="130" stroke="var(--good)" strokeWidth="2.5" />
        <path d="M 50 142 Q 150 112 275 106" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
        <line x1="50" y1="142" x2="275" y2="66" stroke="#d97706" strokeWidth="2.5" />
        <path d="M 50 142 Q 170 115 245 20" fill="none" stroke="var(--bad)" strokeWidth="2.5" />
        <text x="280" y="134" fontSize="11" fontWeight="700" fill="var(--good)">O(1)</text>
        <text x="280" y="109" fontSize="11" fontWeight="700" fill="var(--accent)">O(log n)</text>
        <text x="280" y="69" fontSize="11" fontWeight="700" fill="#d97706">O(n)</text>
        <text x="250" y="25" fontSize="11" fontWeight="700" fill="var(--bad)">O(n²)</text>

        <text x="345" y="34" fontSize="13.5" fontWeight="700" fill="var(--ink)">n = {n} için yaklaşık işlem sayısı:</text>
        {ops.map((item, idx) => (
          <text key={item.label} x="345" y={62 + idx * 22} fontSize="13" fontWeight="600" fill={item.color}>
            • {item.label}: {item.val.toLocaleString('tr-TR')} adım
          </text>
        ))}
      </svg>
    </section>
  );
}

export function AlgoFlowchartVisual() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const steps = [
    { active: 0, text: 'Başla (Elips): Algoritmanın giriş noktası.' },
    { active: 1, text: 'Girdi (Paralelkenar): Kullanıcıdan x sayısı okunur (ör. x = 8).' },
    { active: 2, text: 'Karar (Eşkenar Dörtgen): x % 2 == 0 koşulu sınanır → Doğru (Evet).' },
    { active: 3, text: 'İşlem / Çıktı: Koşul doğru olduğundan "Çift" yazdırılır ve algoritma biter.' },
  ];
  const k = Math.min(step, steps.length - 1);

  return (
    <section className="guide-visual-card" aria-label="Algoritma akış şeması">
      <div className="guide-visual-head">
        <h2>Etkileşimli Akış Şeması Sembolleri</h2>
      </div>
      <svg viewBox="0 0 640 130" className="guide-svg" role="img" aria-label="Akış şeması sembolleri">
        <rect x="18" y="42" width="102" height="44" rx="22" fill={k === 0 ? 'var(--wash)' : 'var(--surface)'} stroke={k === 0 ? 'var(--accent)' : 'var(--line)'} strokeWidth={k === 0 ? 2.4 : 1.5} />
        <text x="69" y="69" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">Başla</text>
        <line x1="120" y1="64" x2="156" y2="64" stroke="var(--muted)" strokeWidth="2" />

        <polygon points="168,42 292,42 278,86 154,86" fill={k === 1 ? 'var(--wash)' : 'var(--surface)'} stroke={k === 1 ? 'var(--accent)' : 'var(--line)'} strokeWidth={k === 1 ? 2.4 : 1.5} />
        <text x="223" y="69" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">Oku: x = 8</text>
        <line x1="286" y1="64" x2="324" y2="64" stroke="var(--muted)" strokeWidth="2" />

        <polygon points="392,24 460,64 392,104 324,64" fill={k === 2 ? 'var(--wash)' : 'var(--surface)'} stroke={k === 2 ? 'var(--accent)' : 'var(--line)'} strokeWidth={k === 2 ? 2.4 : 1.5} />
        <text x="392" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">x % 2 == 0?</text>
        <line x1="460" y1="64" x2="496" y2="64" stroke="var(--good)" strokeWidth="2" />

        <rect x="498" y="42" width="124" height="44" rx="8" fill={k === 3 ? 'color-mix(in srgb,var(--good) 14%,var(--paper))' : 'var(--surface)'} stroke={k === 3 ? 'var(--good)' : 'var(--line)'} strokeWidth={k === 3 ? 2.4 : 1.5} />
        <text x="560" y="69" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">Yaz: "Çift"</text>
      </svg>
      <p className="visual-explanation" aria-live="polite">{steps[k].text}</p>
      <SimControls
        step={k}
        total={steps.length}
        playing={playing}
        speedIdx={speedIdx}
        onStep={setStep}
        onTogglePlay={() => setPlaying(p => !p)}
        onReset={() => { setPlaying(false); setStep(0); }}
        onSpeedChange={setSpeedIdx}
      />
    </section>
  );
}

export function StructLinearVisual() {
  const [tab, setTab] = useState<'stack' | 'queue' | 'linked'>('stack');
  const [stack, setStack] = useState<number[]>([10, 20, 30]);
  const [queue, setQueue] = useState<string[]>(['A', 'B', 'C']);
  const [linked, setLinked] = useState<number[]>([12, 25, 40]);
  const [msg, setMsg] = useState('İşlem butonlarıyla yapının nasıl değiştiğini gözlemle.');

  return (
    <section className="guide-visual-card" aria-label="Doğrusal veri yapıları etkileşimli simülatörü">
      <div className="guide-visual-head">
        <h2>Etkileşimli Veri Yapıları: Yığın, Kuyruk ve Bağlı Liste</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={tab === 'stack'} onClick={() => { setTab('stack'); setMsg('Yığın (LIFO): Son giren eleman ilk çıkar.'); }}>Yığın (Stack)</button>
          <button type="button" aria-pressed={tab === 'queue'} onClick={() => { setTab('queue'); setMsg('Kuyruk (FIFO): İlk giren eleman ilk çıkar.'); }}>Kuyruk (Queue)</button>
          <button type="button" aria-pressed={tab === 'linked'} onClick={() => { setTab('linked'); setMsg('Bağlı Liste: Her düğüm bir sonraki düğümün adresini (next) tutar.'); }}>Bağlı Liste</button>
        </div>
      </div>

      {tab === 'stack' && (
        <>
          <div className="sim-param-bar">
            <button type="button" className="primary sim-btn" disabled={stack.length >= 6} onClick={() => {
              const next = (stack[stack.length - 1] ?? 0) + 10;
              setStack([...stack, next]);
              setMsg(`push(${next}): Yeni eleman yığının en üstüne (top) eklendi.`);
            }}>push(+10)</button>
            <button type="button" className="secondary sim-btn" disabled={stack.length === 0} onClick={() => {
              const popped = stack[stack.length - 1];
              setStack(stack.slice(0, -1));
              setMsg(`pop() → ${popped}: En üstteki (son eklenen) eleman çıkarıldı.`);
            }}>pop()</button>
          </div>
          <div className="sim-linear-row">
            {stack.length === 0 ? <span className="source-note">Yığın boş (Underflow riski)</span> : stack.map((v, i) => (
              <div key={`${v}-${i}`} className={`sim-node-box ${i === stack.length - 1 ? 'active' : ''}`}>
                <small>{i === stack.length - 1 ? 'TOP' : `#${i}`}</small>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'queue' && (
        <>
          <div className="sim-param-bar">
            <button type="button" className="primary sim-btn" disabled={queue.length >= 6} onClick={() => {
              const next = String.fromCharCode(65 + (queue.length % 26));
              const label = `${next}${queue.length + 1}`;
              setQueue([...queue, label]);
              setMsg(`enqueue("${label}"): Kuyruğun arkasına (rear) eklendi.`);
            }}>enqueue()</button>
            <button type="button" className="secondary sim-btn" disabled={queue.length === 0} onClick={() => {
              const first = queue[0];
              setQueue(queue.slice(1));
              setMsg(`dequeue() → "${first}": Kuyruğun önündeki (front) ilk eleman çıktı.`);
            }}>dequeue()</button>
          </div>
          <div className="sim-linear-row">
            {queue.length === 0 ? <span className="source-note">Kuyruk boş</span> : queue.map((v, i) => (
              <div key={`${v}-${i}`} className={`sim-node-box ${i === 0 ? 'active' : ''}`}>
                <small>{i === 0 ? 'FRONT' : i === queue.length - 1 ? 'REAR' : '·'}</small>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'linked' && (
        <>
          <div className="sim-param-bar">
            <button type="button" className="primary sim-btn" disabled={linked.length >= 5} onClick={() => {
              const val = (linked[linked.length - 1] ?? 10) + 15;
              setLinked([...linked, val]);
              setMsg(`Sona düğüm (${val}) eklendi: önceki düğümün next işaretçisi güncellendi.`);
            }}>Düğüm Ekle</button>
            <button type="button" className="secondary sim-btn" disabled={linked.length <= 1} onClick={() => {
              const removed = linked[1];
              setLinked([linked[0], ...linked.slice(2)]);
              setMsg(`Aradaki ${removed} düğümü silindi: head.next doğrudan sonraki düğüme bağlandı.`);
            }}>2. Düğümü Sil</button>
          </div>
          <svg viewBox="0 0 640 110" className="guide-svg" role="img" aria-label="Tek yönlü bağlı liste">
            {linked.map((v, idx) => {
              const x = 18 + idx * 120;
              return (
                <g key={`${v}-${idx}`}>
                  <rect x={x} y="30" width="54" height="44" rx="6" fill={idx === 0 ? 'var(--wash)' : 'var(--surface)'} stroke="var(--accent)" strokeWidth="2" />
                  <rect x={x + 54} y="30" width="32" height="44" rx="6" fill="var(--code)" stroke="var(--line)" strokeWidth="1.5" />
                  <text x={x + 27} y="57" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">{v}</text>
                  <text x={x + 70} y="56" textAnchor="middle" fontSize="10" fill="var(--muted)">{idx === linked.length - 1 ? 'null' : 'next'}</text>
                  {idx === 0 && <text x={x + 27} y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">HEAD</text>}
                  {idx < linked.length - 1 && (
                    <>
                      <line x1={x + 86} y1="52" x2={x + 112} y2="52" stroke="var(--accent)" strokeWidth="2" />
                      <polygon points={`${x + 112},47 ${x + 120},52 ${x + 112},57`} fill="var(--accent)" />
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </>
      )}
      <p className="visual-explanation" aria-live="polite">{msg}</p>
    </section>
  );
}

export function StructHashVisual() {
  const [keys, setKeys] = useState<number[]>([15, 22, 10]);
  const [inputVal, setInputVal] = useState(29);
  const size = 7;

  const buckets: number[][] = Array.from({ length: size }, () => []);
  for (const k of keys) buckets[k % size].push(k);
  const lastKey = keys[keys.length - 1];
  const lastBucket = lastKey !== undefined ? lastKey % size : -1;

  return (
    <section className="guide-visual-card" aria-label="Hash tablosu ve çakışma görseli">
      <div className="guide-visual-head">
        <h2>Hash Table &amp; Çakışma (Collision) Simülatörü (mod 7)</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Anahtar: <strong>{inputVal}</strong> ({inputVal} % 7 = <strong>{inputVal % size}</strong>)
          <input type="range" min={1} max={50} value={inputVal} onChange={e => setInputVal(Number(e.target.value))} />
        </label>
        <button type="button" className="primary sim-btn" onClick={() => {
          if (!keys.includes(inputVal) && keys.length < 10) setKeys([...keys, inputVal]);
        }}>Ekle</button>
        <button type="button" className="text-action sim-btn" onClick={() => setKeys([15, 22, 10])}>Sıfırla</button>
      </div>
      <div className="sim-hash-grid">
        {buckets.map((chain, idx) => (
          <div key={idx} className={`sim-hash-bucket ${idx === lastBucket ? 'active' : ''} ${chain.length > 1 ? 'collision' : ''}`}>
            <span className="sim-hash-idx">[{idx}]</span>
            <div className="sim-hash-chain">
              {chain.length === 0 ? <span className="muted">boş</span> : chain.join(' → ')}
            </div>
          </div>
        ))}
      </div>
      <p className="visual-mobile-summary">
        <strong>Çakışma (Collision):</strong> 15 % 7 = 1 ve 22 % 7 = 1 aynı kovaya düştüğü için zincirleme (chaining) ile bağlanır.
      </p>
    </section>
  );
}
