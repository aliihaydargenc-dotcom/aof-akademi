'use client';
import React, { useMemo, useState } from 'react';
import { SimControls } from './SimControls';

export type TraceFrame = {
  line: number;
  condition?: { expr: string; result: boolean };
  vars: Record<string, string>;
  prevVars?: Record<string, string>;
  total: number;
  count: number;
  text: string;
};

export function buildPythonLoopTrace(mode: 'while' | 'for', limit: number): {
  code: string[];
  frames: TraceFrame[];
} {
  if (mode === 'while') {
    const code = [
      'sayac = 1',
      'toplam = 0',
      `while sayac <= ${limit}:`,
      '    toplam += sayac',
      '    sayac += 1',
      'print(toplam)',
    ];
    const frames: TraceFrame[] = [
      {
        line: 0,
        vars: { sayac: '1', toplam: '—' },
        total: 0,
        count: 1,
        text: 'sayac değişkeni 1 olarak başlatılır.',
      },
      {
        line: 1,
        vars: { sayac: '1', toplam: '0' },
        prevVars: { sayac: '1', toplam: '—' },
        total: 0,
        count: 1,
        text: 'Birikimli toplam başlangıçta 0 yapılır.',
      },
    ];
    let sayac = 1;
    let toplam = 0;
    while (sayac <= limit) {
      frames.push({
        line: 2,
        condition: { expr: `${sayac} <= ${limit}`, result: true },
        vars: { sayac: String(sayac), toplam: String(toplam) },
        total: toplam,
        count: sayac,
        text: `Koşul (${sayac} <= ${limit}) Doğru (True) olduğu için döngü gövdesine girilir.`,
      });
      const prevToplam = toplam;
      toplam += sayac;
      frames.push({
        line: 3,
        vars: { sayac: String(sayac), toplam: String(toplam) },
        prevVars: { sayac: String(sayac), toplam: String(prevToplam) },
        total: toplam,
        count: sayac,
        text: `toplam güncellendi: ${prevToplam} + ${sayac} = ${toplam}.`,
      });
      const prevSayac = sayac;
      sayac += 1;
      frames.push({
        line: 4,
        vars: { sayac: String(sayac), toplam: String(toplam) },
        prevVars: { sayac: String(prevSayac), toplam: String(toplam) },
        total: toplam,
        count: sayac,
        text: `Sayaç 1 artırıldı: ${prevSayac} → ${sayac}. Sonsuz döngüyü önleyen kritik adım budur.`,
      });
    }
    frames.push({
      line: 2,
      condition: { expr: `${sayac} <= ${limit}`, result: false },
      vars: { sayac: String(sayac), toplam: String(toplam) },
      total: toplam,
      count: sayac,
      text: `Koşul (${sayac} <= ${limit}) Yanlış (False) oldu! Döngü burada sona erer.`,
    });
    frames.push({
      line: 5,
      vars: { sayac: String(sayac), toplam: String(toplam), cikti: String(toplam) },
      total: toplam,
      count: sayac,
      text: `Döngü bittikten sonra ekrana ${toplam} yazdırılır.`,
    });
    return { code, frames };
  }

  const code = [
    'toplam = 0',
    `for i in range(1, ${limit + 1}):`,
    '    toplam += i',
    'print(toplam)',
  ];
  const frames: TraceFrame[] = [
    {
      line: 0,
      vars: { i: '—', toplam: '0' },
      total: 0,
      count: 0,
      text: 'Birikimli toplam 0 ile başlatılır.',
    },
  ];
  let toplam = 0;
  for (let i = 1; i <= limit; i++) {
    frames.push({
      line: 1,
      condition: { expr: `i = ${i} ∈ range(1, ${limit + 1})`, result: true },
      vars: { i: String(i), toplam: String(toplam) },
      total: toplam,
      count: i,
      text: `range(1, ${limit + 1}) sıradaki değer olan ${i} sayısını üretir (${limit + 1} dahil değildir).`,
    });
    const prev = toplam;
    toplam += i;
    frames.push({
      line: 2,
      vars: { i: String(i), toplam: String(toplam) },
      prevVars: { i: String(i), toplam: String(prev) },
      total: toplam,
      count: i,
      text: `toplam güncellendi: ${prev} + ${i} = ${toplam}.`,
    });
  }
  frames.push({
    line: 1,
    condition: { expr: `range(1, ${limit + 1}) tükendi`, result: false },
    vars: { i: String(limit), toplam: String(toplam) },
    total: toplam,
    count: limit,
    text: `range aralığındaki tüm elemanlar gezildiği için for döngüsü tamamlandı.`,
  });
  frames.push({
    line: 3,
    vars: { i: String(limit), toplam: String(toplam), cikti: String(toplam) },
    total: toplam,
    count: limit,
    text: `Ekrana son toplam değeri (${toplam}) yazdırılır.`,
  });
  return { code, frames };
}

export function PythonLoopVisual() {
  const [mode, setMode] = useState<'while' | 'for'>('while');
  const [limit, setLimit] = useState(4);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const { code, frames } = useMemo(() => buildPythonLoopTrace(mode, limit), [mode, limit]);
  const k = Math.min(step, frames.length - 1);
  const frame = frames[k];
  const maxSum = (limit * (limit + 1)) / 2;

  const reset = (nextMode = mode, nextLimit = limit) => {
    setPlaying(false);
    setMode(nextMode);
    setLimit(nextLimit);
    setStep(0);
  };

  return (
    <section className="guide-visual-card" aria-label="Python döngü yürütme simülatörü">
      <div className="guide-visual-head">
        <h2>Etkileşimli Kod Yürütücü: {mode === 'while' ? 'while Döngüsü' : 'for Döngüsü'}</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={mode === 'while'} onClick={() => reset('while', limit)}>while</button>
          <button type="button" aria-pressed={mode === 'for'} onClick={() => reset('for', limit)}>for + range</button>
        </div>
      </div>

      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Üst sınır (n = <strong>{limit}</strong>)
          <input
            type="range"
            min={2}
            max={6}
            value={limit}
            onChange={e => reset(mode, Number(e.target.value))}
          />
        </label>
        <span className="sim-pill">Beklenen toplam: {maxSum}</span>
      </div>

      <div className="sim-split">
        <div className="sim-code-box" role="region" aria-label="Çalışan Python kodu">
          {code.map((ln, idx) => (
            <div key={idx} className={`sim-code-line ${frame.line === idx ? 'active' : ''}`}>
              <span className="sim-line-no">{idx + 1}</span>
              <code>{ln}</code>
            </div>
          ))}
        </div>

        <div className="sim-state-panel">
          {frame.condition && (
            <div className={`sim-cond-badge ${frame.condition.result ? 'good' : 'bad'}`}>
              Koşul: <code>{frame.condition.expr}</code> →{' '}
              <strong>{frame.condition.result ? 'True (Devam)' : 'False (Çıkış)'}</strong>
            </div>
          )}

          <div className="sim-vars-grid">
            {Object.entries(frame.vars).map(([name, val]) => {
              const prev = frame.prevVars?.[name];
              const changed = prev !== undefined && prev !== val;
              return (
                <div key={name} className={`sim-var-box ${changed ? 'changed' : ''}`}>
                  <span className="sim-var-name">{name}</span>
                  <strong className="sim-var-val">
                    {changed ? `${prev} → ${val}` : val}
                  </strong>
                </div>
              );
            })}
          </div>

          <div className="sim-bar-wrap" aria-label="Birikimli toplam çubuğu">
            <div className="sim-bar-head">
              <span>Birikimli toplam</span>
              <strong>{frame.total} / {maxSum}</strong>
            </div>
            <div className="sim-bar-track">
              <div
                className="sim-bar-fill"
                style={{ width: `${maxSum ? Math.round((frame.total / maxSum) * 100) : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <p className="visual-explanation" aria-live="polite">{frame.text}</p>
      <SimControls
        step={k}
        total={frames.length}
        playing={playing}
        speedIdx={speedIdx}
        onStep={setStep}
        onTogglePlay={() => setPlaying(p => !p)}
        onReset={() => reset(mode, limit)}
        onSpeedChange={setSpeedIdx}
      />
    </section>
  );
}

export function PythonIoFlowVisual() {
  const [age, setAge] = useState(19);
  const price = age < 18 ? 40 : age >= 65 ? 30 : 80;
  const category = age < 18 ? 'Öğrenci/Genç' : age >= 65 ? '65+ İndirimli' : 'Tam Bilet';

  return (
    <section className="guide-visual-card" aria-label="Girdi işlem çıktı akışı">
      <div className="guide-visual-head">
        <h2>Etkileşimli Akış: Girdi → İşlem → Çıktı</h2>
      </div>
      <div className="sim-param-bar">
        <label className="sim-slider-label">
          Kullanıcı yaşı (<code>input()</code> = <strong>{age}</strong>)
          <input type="range" min={8} max={75} value={age} onChange={e => setAge(Number(e.target.value))} />
        </label>
      </div>
      <svg viewBox="0 0 640 150" className="guide-svg" role="img" aria-label="Girdi işlem çıktı diyagramı">
        <rect x="20" y="28" width="165" height="92" rx="10" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
        <text x="102" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">1. GİRDİ (input)</text>
        <text x="102" y="79" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">yas = {age}</text>
        <text x="102" y="102" textAnchor="middle" fontSize="11.5" fill="var(--muted)">int(input("Yaş: "))</text>

        <line x1="185" y1="74" x2="225" y2="74" stroke="var(--accent)" strokeWidth="2.5" />
        <polygon points="225,69 235,74 225,79" fill="var(--accent)" />

        <rect x="237" y="28" width="166" height="92" rx="10" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
        <text x="320" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">2. İŞLEM (if/elif)</text>
        <text x="320" y="79" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">{category}</text>
        <text x="320" y="102" textAnchor="middle" fontSize="11.5" fill="var(--muted)">Kural değerlendirildi</text>

        <line x1="403" y1="74" x2="443" y2="74" stroke="var(--good)" strokeWidth="2.5" />
        <polygon points="443,69 453,74 443,79" fill="var(--good)" />

        <rect x="455" y="28" width="165" height="92" rx="10" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
        <text x="537" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--good)">3. ÇIKTI (print)</text>
        <text x="537" y="79" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">{price} TL</text>
        <text x="537" y="102" textAnchor="middle" fontSize="11.5" fill="var(--muted)">print(f"{'{ucret}'} TL")</text>
      </svg>
      <p className="visual-mobile-summary">
        <strong>Canlı Sonuç:</strong> Yaş <code>{age}</code> girildiğinde <strong>{category}</strong> kuralı seçilir ve ekrana <strong>{price} TL</strong> yazılır.
      </p>
    </section>
  );
}

export function PythonDataVisual() {
  const [tab, setTab] = useState<'list' | 'dict' | 'set'>('list');
  const [start, setStart] = useState(1);
  const [stop, setStop] = useState(4);
  const [lookupKey, setLookupKey] = useState<'elma' | 'muz' | 'cilek'>('elma');
  const [setOp, setSetOp] = useState<'union' | 'inter' | 'diff'>('union');

  const items = ['A', 'B', 'C', 'D', 'E'];
  const dict: Record<string, number> = { elma: 12, muz: 8 };
  const setA = [1, 2, 3];
  const setB = [3, 4, 5];
  const setRes = setOp === 'union' ? [1, 2, 3, 4, 5] : setOp === 'inter' ? [3] : [1, 2];

  return (
    <section className="guide-visual-card" aria-label="Python veri yapıları etkileşimli görsel">
      <div className="guide-visual-head">
        <h2>Etkileşimli Python Veri Yapıları</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={tab === 'list'} onClick={() => setTab('list')}>Liste &amp; Dilimleme</button>
          <button type="button" aria-pressed={tab === 'dict'} onClick={() => setTab('dict')}>Sözlük (dict)</button>
          <button type="button" aria-pressed={tab === 'set'} onClick={() => setTab('set')}>Küme (set)</button>
        </div>
      </div>

      {tab === 'list' && (
        <>
          <div className="sim-param-bar">
            <label className="sim-slider-label">
              Başlangıç: <strong>{start}</strong>
              <input type="range" min={0} max={4} value={start} onChange={e => setStart(Number(e.target.value))} />
            </label>
            <label className="sim-slider-label">
              Bitiş (hariç): <strong>{stop}</strong>
              <input type="range" min={1} max={5} value={stop} onChange={e => setStop(Number(e.target.value))} />
            </label>
          </div>
          <svg viewBox="0 0 640 140" className="guide-svg" role="img" aria-label="Liste indeksleme ve dilimleme">
            {items.map((ch, idx) => {
              const active = idx >= start && idx < stop;
              const x = 60 + idx * 108;
              return (
                <g key={ch}>
                  <text x={x + 42} y="24" textAnchor="middle" fontSize="12" fill="var(--muted)">indeks {idx}</text>
                  <rect
                    x={x}
                    y="32"
                    width="84"
                    height="56"
                    rx="8"
                    fill={active ? 'var(--wash)' : 'var(--surface)'}
                    stroke={active ? 'var(--accent)' : 'var(--line)'}
                    strokeWidth={active ? 2.5 : 1.5}
                  />
                  <text x={x + 42} y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill={active ? 'var(--accent)' : 'var(--ink)'}>'{ch}'</text>
                  <text x={x + 42} y="108" textAnchor="middle" fontSize="12" fill="var(--muted)">{idx - items.length}</text>
                </g>
              );
            })}
            <text x="320" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">
              liste[{start}:{stop}] → [{items.slice(start, stop).map(c => `'${c}'`).join(', ')}]
            </text>
          </svg>
        </>
      )}

      {tab === 'dict' && (
        <>
          <div className="visual-choices" style={{ marginBottom: 12 }}>
            {(['elma', 'muz', 'cilek'] as const).map(k => (
              <button key={k} type="button" aria-pressed={lookupKey === k} onClick={() => setLookupKey(k)}>
                stok.get("{k}", 0)
              </button>
            ))}
          </div>
          <svg viewBox="0 0 640 140" className="guide-svg" role="img" aria-label="Sözlük anahtar değer ilişkisi">
            {(['elma', 'muz'] as const).map((k, i) => {
              const hit = lookupKey === k;
              const y = 24 + i * 52;
              return (
                <g key={k}>
                  <rect x="40" y={y} width="120" height="38" rx="7" fill={hit ? 'var(--wash)' : 'var(--surface)'} stroke={hit ? 'var(--accent)' : 'var(--line)'} strokeWidth={hit ? 2.2 : 1.5} />
                  <text x="100" y={y + 24} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">"{k}"</text>
                  <line x1="160" y1={y + 19} x2="218" y2={y + 19} stroke={hit ? 'var(--accent)' : 'var(--line)'} strokeWidth="2" />
                  <polygon points={`218,${y + 14} 228,${y + 19} 218,${y + 24}`} fill={hit ? 'var(--accent)' : 'var(--line)'} />
                  <rect x="230" y={y} width="84" height="38" rx="7" fill={hit ? 'color-mix(in srgb,var(--good) 14%,var(--paper))' : 'var(--surface)'} stroke={hit ? 'var(--good)' : 'var(--line)'} strokeWidth={hit ? 2.2 : 1.5} />
                  <text x="272" y={y + 24} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">{dict[k]}</text>
                </g>
              );
            })}
            <rect x="355" y="24" width="250" height="90" rx="10" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
            <text x="480" y="54" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">
              stok.get("{lookupKey}", 0) → {dict[lookupKey] ?? 0}
            </text>
            <text x="480" y="82" textAnchor="middle" fontSize="12.5" fill={lookupKey in dict ? 'var(--good)' : 'var(--bad)'}>
              {lookupKey in dict
                ? 'Anahtar bulundu; değer O(1) sürede döndü.'
                : 'Anahtar yok! [ ] KeyError verirdi; .get() 0 döndürdü.'}
            </text>
          </svg>
        </>
      )}

      {tab === 'set' && (
        <>
          <div className="visual-choices" style={{ marginBottom: 12 }}>
            <button type="button" aria-pressed={setOp === 'union'} onClick={() => setSetOp('union')}>Birleşim (A | B)</button>
            <button type="button" aria-pressed={setOp === 'inter'} onClick={() => setSetOp('inter')}>Kesişim (A &amp; B)</button>
            <button type="button" aria-pressed={setOp === 'diff'} onClick={() => setSetOp('diff')}>Fark (A - B)</button>
          </div>
          <svg viewBox="0 0 640 150" className="guide-svg" role="img" aria-label="Küme işlemleri Venn diyagramı">
            <circle cx="170" cy="76" r="54" fill={setOp !== 'inter' ? 'color-mix(in srgb,var(--accent) 18%,var(--paper))' : 'transparent'} stroke="var(--accent)" strokeWidth="2" />
            <circle cx="242" cy="76" r="54" fill={setOp === 'union' ? 'color-mix(in srgb,var(--good) 18%,var(--paper))' : 'transparent'} stroke="var(--good)" strokeWidth="2" />
            {setOp === 'inter' && <ellipse cx="206" cy="76" rx="18" ry="40" fill="color-mix(in srgb,var(--accent) 28%,var(--paper))" />}
            <text x="142" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">1, 2</text>
            <text x="206" y="80" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--accent)">3</text>
            <text x="270" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">4, 5</text>
            <text x="345" y="54" fontSize="13.5" fontWeight="700" fill="var(--ink)">A = {`{${setA.join(', ')}}`} · B = {`{${setB.join(', ')}}`}</text>
            <text x="345" y="86" fontSize="15" fontWeight="700" fill="var(--good)">Sonuç: {`{${setRes.join(', ')}}`}</text>
            <text x="345" y="114" fontSize="12.5" fill="var(--muted)">Kümelerde tekrar eden elemanlar tek kez tutulur.</text>
          </svg>
        </>
      )}
    </section>
  );
}

export function PythonCopyVisual() {
  const [mode, setMode] = useState<'shallow' | 'deep'>('shallow');
  const [mutated, setMutated] = useState(true);

  return (
    <section className="guide-visual-card" aria-label="Sığ ve derin kopya bellek diyagramı">
      <div className="guide-visual-head">
        <h2>Bellek Diyagramı: Sığ (copy) vs Derin (deepcopy)</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={mode === 'shallow'} onClick={() => setMode('shallow')}>Sığ Kopya (a.copy())</button>
          <button type="button" aria-pressed={mode === 'deep'} onClick={() => setMode('deep')}>Derin Kopya (deepcopy)</button>
        </div>
      </div>
      <div className="sim-param-bar">
        <button type="button" className="secondary sim-btn" onClick={() => setMutated(m => !m)}>
          {mutated ? 'Değişikliği geri al' : 'b[0].append(9) çalıştır'}
        </button>
        <span className="sim-pill">
          a = {mutated && mode === 'shallow' ? '[[1, 9]]' : '[[1]]'} · b = {mutated ? '[[1, 9]]' : '[[1]]'}
        </span>
      </div>
      <svg viewBox="0 0 640 155" className="guide-svg" role="img" aria-label="Sığ ve derin kopya bellek referansları">
        <rect x="28" y="24" width="90" height="38" rx="7" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
        <text x="73" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">a (dış liste)</text>
        <rect x="28" y="96" width="90" height="38" rx="7" fill="var(--wash)" stroke="var(--good)" strokeWidth="2" />
        <text x="73" y="120" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--good)">b (dış liste)</text>

        {mode === 'shallow' ? (
          <>
            <line x1="118" y1="43" x2="245" y2="75" stroke="var(--accent)" strokeWidth="2.2" />
            <line x1="118" y1="115" x2="245" y2="85" stroke="var(--good)" strokeWidth="2.2" />
            <rect x="250" y="54" width="150" height="52" rx="9" fill={mutated ? 'color-mix(in srgb,var(--bad) 12%,var(--paper))' : 'var(--surface)'} stroke={mutated ? 'var(--bad)' : 'var(--accent)'} strokeWidth="2.2" />
            <text x="325" y="77" textAnchor="middle" fontSize="12" fill="var(--muted)">ORTAK iç liste</text>
            <text x="325" y="96" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">{mutated ? '[1, 9]' : '[1]'}</text>
            <text x="425" y="72" fontSize="13" fontWeight="700" fill="var(--bad)">İki değişken aynı iç nesneye</text>
            <text x="425" y="94" fontSize="13" fill="var(--muted)">işaret eder; b değişince a da değişir.</text>
          </>
        ) : (
          <>
            <line x1="118" y1="43" x2="245" y2="43" stroke="var(--accent)" strokeWidth="2.2" />
            <line x1="118" y1="115" x2="245" y2="115" stroke="var(--good)" strokeWidth="2.2" />
            <rect x="250" y="22" width="135" height="42" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
            <text x="317" y="48" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)">[1]</text>
            <rect x="250" y="94" width="135" height="42" rx="8" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
            <text x="317" y="120" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--good)">{mutated ? '[1, 9]' : '[1]'}</text>
            <text x="410" y="72" fontSize="13" fontWeight="700" fill="var(--good)">İç listeler tamamen ayrıldı!</text>
            <text x="410" y="94" fontSize="13" fill="var(--muted)">b[0] değişse de a etkilenmez.</text>
          </>
        )}
      </svg>
    </section>
  );
}

export function PythonFlowVisual() {
  const [hasError, setHasError] = useState(true);
  const path = hasError
    ? ['try (Hata oluştu!)', 'except ValueError', 'finally (Her zaman)']
    : ['try (Sorunsuz)', 'else (Hata yok)', 'finally (Her zaman)'];

  return (
    <section className="guide-visual-card" aria-label="Python hata yönetimi akış diyagramı">
      <div className="guide-visual-head">
        <h2>Etkileşimli Akış: try / except / else / finally</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={hasError} onClick={() => setHasError(true)}>Girdi: "abc" (ValueError)</button>
          <button type="button" aria-pressed={!hasError} onClick={() => setHasError(false)}>Girdi: "42" (Sorunsuz)</button>
        </div>
      </div>
      <svg viewBox="0 0 640 165" className="guide-svg" role="img" aria-label="try except else finally akış şeması">
        <rect x="20" y="55" width="118" height="50" rx="8" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2.2" />
        <text x="79" y="85" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">try: int(x)</text>

        <line x1="138" y1="70" x2="218" y2="42" stroke={hasError ? 'var(--bad)' : 'var(--line)'} strokeWidth={hasError ? 2.5 : 1.5} />
        <line x1="138" y1="90" x2="218" y2="118" stroke={!hasError ? 'var(--good)' : 'var(--line)'} strokeWidth={!hasError ? 2.5 : 1.5} />

        <rect x="220" y="16" width="170" height="50" rx="8" fill={hasError ? 'color-mix(in srgb,var(--bad) 12%,var(--paper))' : 'var(--surface)'} stroke={hasError ? 'var(--bad)' : 'var(--line)'} strokeWidth={hasError ? 2.2 : 1.2} />
        <text x="305" y="46" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={hasError ? 'var(--bad)' : 'var(--muted)'}>except ValueError:</text>

        <rect x="220" y="96" width="170" height="50" rx="8" fill={!hasError ? 'color-mix(in srgb,var(--good) 12%,var(--paper))' : 'var(--surface)'} stroke={!hasError ? 'var(--good)' : 'var(--line)'} strokeWidth={!hasError ? 2.2 : 1.2} />
        <text x="305" y="126" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={!hasError ? 'var(--good)' : 'var(--muted)'}>else: (hatasız)</text>

        <line x1="390" y1="42" x2="462" y2="70" stroke={hasError ? 'var(--bad)' : 'var(--line)'} strokeWidth={hasError ? 2.5 : 1.5} />
        <line x1="390" y1="118" x2="462" y2="90" stroke={!hasError ? 'var(--good)' : 'var(--line)'} strokeWidth={!hasError ? 2.5 : 1.5} />

        <rect x="464" y="55" width="154" height="50" rx="8" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2.2" />
        <text x="541" y="77" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">finally:</text>
        <text x="541" y="96" textAnchor="middle" fontSize="11.5" fill="var(--muted)">Her koşulda çalışır</text>
      </svg>
      <p className="visual-mobile-summary">
        <strong>İzlenen yol:</strong> {path.join(' → ')}
      </p>
    </section>
  );
}

export function PythonOopVisual() {
  const [sub, setSub] = useState<'kart' | 'havale'>('kart');
  return (
    <section className="guide-visual-card" aria-label="OOP sınıf ve kalıtım diyagramı">
      <div className="guide-visual-head">
        <h2>Sınıf, Kalıtım ve super() Diyagramı</h2>
        <div className="visual-choices">
          <button type="button" aria-pressed={sub === 'kart'} onClick={() => setSub('kart')}>KrediKarti(Odeme)</button>
          <button type="button" aria-pressed={sub === 'havale'} onClick={() => setSub('havale')}>Havale(Odeme)</button>
        </div>
      </div>
      <svg viewBox="0 0 640 170" className="guide-svg" role="img" aria-label="OOP kalıtım şeması">
        <rect x="40" y="16" width="230" height="62" rx="9" fill="var(--wash)" stroke="var(--accent)" strokeWidth="2" />
        <text x="155" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">Üst Sınıf: Odeme</text>
        <text x="155" y="62" textAnchor="middle" fontSize="12" fill="var(--ink)">__init__(self, tutar) · ozet()</text>

        <line x1="155" y1="78" x2="155" y2="104" stroke="var(--accent)" strokeWidth="2" />
        <polygon points="150,86 155,78 160,86" fill="var(--accent)" />

        <rect x="40" y="106" width="230" height="52" rx="9" fill="color-mix(in srgb,var(--good) 12%,var(--paper))" stroke="var(--good)" strokeWidth="2" />
        <text x="155" y="128" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--good)">
          Alt Sınıf: {sub === 'kart' ? 'KrediKarti' : 'Havale'}
        </text>
        <text x="155" y="148" textAnchor="middle" fontSize="11.5" fill="var(--ink)">
          super().__init__(tutar) + {sub === 'kart' ? 'taksit' : 'iban'}
        </text>

        <line x1="270" y1="132" x2="345" y2="100" stroke="var(--good)" strokeWidth="2" strokeDasharray="5,4" />
        <rect x="350" y="54" width="258" height="84" rx="10" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
        <text x="479" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">Üretilen Nesne (Instance)</text>
        <text x="479" y="104" textAnchor="middle" fontSize="12.5" fill="var(--accent)">
          {sub === 'kart' ? 'k = KrediKarti(500, taksit=3)' : 'h = Havale(500, iban="TR12...")'}
        </text>
        <text x="479" y="125" textAnchor="middle" fontSize="11.5" fill="var(--muted)">
          isinstance(nesne, Odeme) → True
        </text>
      </svg>
    </section>
  );
}

export function PythonCallStackVisual() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const frames = [
    { stack: ['main() → f(3)'], text: 'Ana program faktöriyel f(3) fonksiyonunu çağırır.' },
    { stack: ['main()', 'f(3) → 3 * f(2)'], text: 'f(3) yığına eklenir; sonucu bulmak için f(2) çağrılır.' },
    { stack: ['main()', 'f(3)', 'f(2) → 2 * f(1)'], text: 'f(2) yığına eklenir ve f(1) çağrılır.' },
    { stack: ['main()', 'f(3)', 'f(2)', 'f(1) → 1 (Taban)'], text: 'Taban durum (n == 1) yakalandı! f(1) = 1 döner ve yığından çıkar.' },
    { stack: ['main()', 'f(3)', 'f(2) → 2 * 1 = 2'], text: 'f(2) değerini hesaplar (2) ve üst çerçeveye döndürür.' },
    { stack: ['main()', 'f(3) → 3 * 2 = 6'], text: 'f(3) = 6 hesaplanır ve ana programa döner. Çağrı yığını boşalır.' },
  ];
  const k = Math.min(step, frames.length - 1);
  const cur = frames[k];

  return (
    <section className="guide-visual-card" aria-label="Fonksiyon çağrı yığını simülatörü">
      <div className="guide-visual-head">
        <h2>Fonksiyon Çağrı Yığını (Call Stack · LIFO)</h2>
      </div>
      <div className="sim-stack-frames">
        {cur.stack.slice().reverse().map((item, idx) => (
          <div key={item} className={`sim-stack-frame ${idx === 0 ? 'top' : ''}`}>
            <span>{idx === 0 ? 'AKTİF ÇERÇEVE' : 'BEKLEYEN'}</span>
            <code>{item}</code>
          </div>
        ))}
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
