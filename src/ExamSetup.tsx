import { useState } from 'react';
import type { ExamProfile, ExamSettings } from './exams';
import type { Course, Exam } from './types';

export function ExamSetup({ course, exam, start, resume }: {
  course: Course; exam: Exam | null; start: (settings: ExamSettings) => string | void; resume: () => void;
}) {
  const [profile, setProfile] = useState<ExamProfile>('mixed');
  const [scope, setScope] = useState<number[]>([]);
  const [count, setCount] = useState(20);
  const [minutes, setMinutes] = useState(0);
  const [penalty, setPenalty] = useState(0);
  const [difficulty, setDifficulty] = useState<ExamSettings['difficulty']>('all');
  const [format, setFormat] = useState<ExamSettings['format']>('balanced');
  const [emphasis, setEmphasis] = useState(0);
  const [error, setError] = useState('');
  const defaults = (course.units ?? []).filter(unit => course.id !== 'math' || unit.n <= 4).map(unit => unit.n);
  const selected = scope.length ? scope : profile === 'midterm' ? defaults.filter(n => n <= 4) : profile === 'unit' ? defaults.slice(0, 1) : defaults;
  return <>
    <p className="eyebrow">{course.title}</p><h1>Deneme akademisi</h1>
    <p className="reading">Çözümler deneme sonunda açılır. Kapsam, süre ve puanlama kişisel çalışma ayarlarıdır.</p>
    <p className="source-note">AÖF sınavlarında ders başına 20 soru ve 30 dakika uygulanır. Beş seçenekli testlerde dört yanlış bir doğruyu eksiltir. <a href="https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/sinavlar">Anadolu Üniversitesi sınav bilgileri</a></p>
    {course.id === 'math' && <p className="source-note">5–8. üniteler doğrulanmamış ek çalışmadır ve varsayılan kapsam dışındadır.</p>}
    {exam && !exam.finished && <div className="unit-actions"><button className="primary" onClick={resume}>Denemeye devam et</button></div>}
    <form onSubmit={event => {
      event.preventDefault();
      const failure = start({ profile, units: selected, count, minutes, penalty, difficulty, format, emphasis });
      setError(failure ?? '');
    }}>
      <label className="field">Deneme türü<select value={profile} onChange={event => {
        setProfile(event.target.value as ExamProfile); setScope([]);
      }}>
        <option value="midterm">Vize alıştırması (1–4)</option><option value="final">Final alıştırması</option>
        <option value="mixed">Karma alıştırma</option><option value="unit">Özel ünite</option><option value="wrong">Yalnız yanlışlar</option>
      </select></label>
      <fieldset className="experiment">
        <legend>Ünite kapsamı</legend>
        <div className="check-grid">{course.units?.filter(item => profile !== 'midterm' || item.n <= 4).map(item =>
          <label key={item.n}><input type={profile === 'unit' ? 'radio' : 'checkbox'} name={profile === 'unit' ? 'exam-unit' : undefined}
            checked={selected.includes(item.n)} onChange={() => {
              if (profile === 'unit') setScope([item.n]);
              else if (selected.includes(item.n)) setScope(selected.length === 1 ? selected : selected.filter(n => n !== item.n));
              else setScope([...selected, item.n]);
            }} /> Ünite {item.n}</label>)}</div>
      </fieldset>
      <div className="input-grid">
        <label className="field">Soru sayısı<input required type="number" min="1" max="100" value={count}
          onChange={event => setCount(Number(event.target.value))} /></label>
        <label className="field">Süre (dk, 0 = süresiz)<input required type="number" min="0" max="240" value={minutes}
          onChange={event => setMinutes(Number(event.target.value))} /></label>
        <label className="field">Yanlışın net etkisi<select value={penalty} onChange={event => setPenalty(Number(event.target.value))}>
          <option value={0}>Yok</option><option value={0.25}>−0,25</option><option value={0.333333}>−0,33</option>
        </select></label>
      </div>
      <details className="reveal"><summary>İleri deneme ayarları</summary>
        <div className="explanation input-grid">
          <label className="field">Soru dağılımı<select value={format}
            onChange={event => setFormat(event.target.value as ExamSettings['format'])}>
            <option value="balanced">Karma</option><option value="choice">Çoktan seçmeli</option><option value="interactive">Yeni alıştırmalar</option>
          </select></label>
          <label className="field">Zorluk<select value={difficulty}
            onChange={event => setDifficulty(event.target.value as ExamSettings['difficulty'])}>
            <option value="all">Tümü</option><option value="foundation">Temel</option><option value="applied">Uygulama</option>
          </select></label>
          <label className="field">Ağırlıklı ünite<select value={selected.includes(emphasis) ? emphasis : 0}
            onChange={event => setEmphasis(Number(event.target.value))}>
            <option value={0}>Eşit ağırlık</option>
            {selected.map(unit => <option key={unit} value={unit}>Ünite {unit} · iki kat ağırlık</option>)}
          </select></label>
        </div>
      </details>
      {error && <p className="feedback bad" role="alert">{error}</p>}
      <div className="unit-actions"><button className={exam && !exam.finished ? 'secondary' : 'primary'} type="submit">Yeni deneme</button></div>
    </form>
  </>;
}

export function ExamPalette({ exam, index, choose, mark, finish, seconds }: {
  exam: Exam; index: number; choose: (index: number) => void; mark: () => void; finish: () => void; seconds?: number;
}) {
  const current = exam.ids[index];
  return <section className="exam-palette" aria-label="Deneme araçları">
    {seconds !== undefined && <p className="source-note">Kalan süre: {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</p>}
    <details><summary>Soru paleti</summary>
      <div className="check-grid">{exam.ids.map((id, i) => {
        const status = exam.answers[id] === undefined ? 'Boş' : 'Yanıtlandı';
        return <button key={id} className="secondary" aria-current={i === index ? 'step' : undefined}
          aria-label={'Soru ' + (i + 1) + ' · ' + status + (exam.marked?.[id] ? ' · İşaretli' : '')}
          onClick={() => choose(i)}>{i + 1} {exam.marked?.[id] ? '⚑' : status === 'Yanıtlandı' ? '✓' : ''}</button>;
      })}</div>
    </details>
    {!exam.finished && <div className="unit-actions">
      <button className="secondary" aria-pressed={!!exam.marked?.[current]} onClick={mark}>Soruyu işaretle</button>
      <button className="text-action" onClick={finish}>Denemeyi sonlandır</button>
    </div>}
  </section>;
}
