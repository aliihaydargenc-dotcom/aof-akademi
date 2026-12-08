import { useEffect, useState } from 'react';
import { labs, simulate } from './labs';

export function Labs({ course, module, openLesson }: { course: string; module?: string; openLesson: (module: string, test: boolean) => void }) {
  const available = labs.filter(item => item.course === course);
  const [selected, setSelected] = useState(available.find(item => item.module === module)?.id ?? available[0].id);
  const lab = available.find(item => item.id === selected) ?? available[0];
  return <>
    <h1>Laboratuvarlar</h1>
    <label className="field">Deney
      <select value={lab.id} onChange={event => setSelected(event.target.value)}>
        {available.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
    </label>
    <Experiment key={lab.id} lab={lab} />
    <div className="unit-actions">
      <button className="text-action" onClick={() => openLesson(lab.module, false)}>İlgili örnek</button>
      <button className="text-action" onClick={() => openLesson(lab.module, true)}>İlgili soru</button>
    </div>
    {course === 'python' && <p className="source-note">Bu deneyler belirli girdilerle çalışır. Serbest Python kodu çalıştırma kapalı.</p>}
  </>;
}

function Experiment({ lab }: { lab: typeof labs[number] }) {
  const defaults = () => lab.inputs.map(input => String(input[1]));
  const [values, setValues] = useState(defaults);
  const [steps, setSteps] = useState(() => simulate(lab, defaults()));
  const [plotValues, setPlotValues] = useState(defaults);
  const [shown, setShown] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    if (!playing || shown >= steps.length) return;
    const timer = window.setTimeout(() => setShown(shown + 1), 600);
    return () => window.clearTimeout(timer);
  }, [playing, shown, steps.length]);
  return <>
    <h2 className="section-heading">{lab.title}</h2>
    <p className="reading">{lab.scenario}</p>
    <form onSubmit={event => {
      event.preventDefault();
      try {
        const result = simulate(lab, values);
        setSteps(result);
        setPlotValues(values);
        setShown(result.length);
        setPlaying(false);
        setError('');
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : 'Girdiler geçersiz.');
      }
    }}>
      <div className="input-grid">{lab.inputs.map(([label], index) =>
        <label className="field" key={label}>{label}
          <input value={values[index]} inputMode="decimal" onChange={event =>
            setValues(previous => previous.map((value, i) => i === index ? event.target.value : value))} />
        </label>)}</div>
      <button className="primary" type="submit">Hesapla</button>
      {error && <p className="feedback bad" role="alert">{error}</p>}
    </form>
    <section className="experiment" aria-label="İşlem adımları">
      <div className="unit-actions">
        <button className="secondary" disabled={shown <= 1} onClick={() => { setPlaying(false); setShown(shown - 1); }}>Önceki adım</button>
        <button className="secondary" disabled={shown >= steps.length} onClick={() => { setPlaying(false); setShown(shown + 1); }}>Sonraki adım</button>
        <button className="secondary" onClick={() => {
          if (playing && shown < steps.length) { setPlaying(false); return; }
          if (shown >= steps.length) setShown(1);
          setPlaying(true);
        }}>{playing && shown < steps.length ? 'Duraklat' : 'Başlat'}</button>
        <button className="text-action" onClick={() => {
          setValues(defaults()); setPlotValues(defaults()); setSteps(simulate(lab, defaults())); setShown(1); setPlaying(false); setError('');
          setAnswer(''); setFeedback('');
        }}>Sıfırla</button>
      </div>
      <p className="source-note">{shown} / {steps.length} adım</p>
      {lab.id === 'math:3.3' && <FunctionPlot values={plotValues} />}
      <ol className="experiment-steps">{steps.slice(0, shown).map((step, index) => <li key={index}>{step}</li>)}</ol>
    </section>
    <form onSubmit={event => {
      event.preventDefault();
      const normalize = (input: string) => input.trim().normalize('NFC').toLocaleLowerCase('tr');
      setFeedback(normalize(answer) === normalize(lab.expected) ? 'Doğru.' : 'Tekrar dene. İşlem adımlarına bakabilirsin.');
    }}>
      <label className="field">{lab.task}<input required value={answer} onChange={event => setAnswer(event.target.value)} /></label>
      <button className="secondary" type="submit">Yanıtı kontrol et</button>
      {feedback && <p role="status" className="feedback">{feedback}</p>}
    </form>
  </>;
}

function FunctionPlot({ values }: { values: string[] }) {
  const [slope, offset] = values.map(value => Number(value.replace(',', '.')));
  const samples = [-2, -1, 0, 1, 2, 3].map(value => ({ x: value, y: slope * value + offset }));
  const lower = Math.min(0, ...samples.map(point => point.y)) - 1;
  const upper = Math.max(0, ...samples.map(point => point.y)) + 1;
  const x = (value: number) => 24 + (value + 2) * 54;
  const y = (value: number) => 14 + (upper - value) * 114 / (upper - lower);
  return <figure className="function-plot">
    <svg viewBox="0 0 320 160" aria-hidden="true">
      <path d={'M 16 ' + y(0) + ' H 310 M ' + x(0) + ' 10 V 135'} fill="none" className="plot-axis" />
      <polyline points={samples.map(point => x(point.x) + ',' + y(point.y)).join(' ')}
        fill="none" stroke="currentColor" strokeWidth="2.5" />
      {samples.map(point => <g key={point.x}>
        <circle cx={x(point.x)} cy={y(point.y)} r="3.5" fill="currentColor" />
        <text x={x(point.x)} y="154" textAnchor="middle" fill="currentColor">{point.x}</text>
      </g>)}
    </svg>
    <figcaption>Doğrusal grafik · Nokta değerleri işlem adımlarında.</figcaption>
  </figure>;
}
