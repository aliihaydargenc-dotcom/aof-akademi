import { useState } from 'react';
import { questionFormats } from './assessment';
import { masteryByFormat, MASTERY } from './review';
import { summarize } from './progress';
import type { Course, StudyState } from './types';

export function Analysis({ course, state }: { course: Course; state: StudyState }) {
  const [period, setPeriod] = useState(0);
  const start = period ? Date.now() - period * 86_400_000 : 0;
  const events = (state.events ?? []).filter(event => event.at >= start);
  const metrics = summarize(events);
  const days = new Map<string, typeof events>();
  const difficulty = { foundation: 0, applied: 0, unknown: 0 };
  for (const event of events) {
    difficulty[event.difficulty ?? 'unknown']++;
    const date = new Date(event.at).toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul' });
    const prior = days.get(date) ?? [];
    prior.push(event);
    days.set(date, prior);
  }
  const ratio = (data: {correct: number; total: number}) => data.total
    ? Math.round(100 * data.correct / data.total) + '% (' + data.correct + '/' + data.total + ')'
    : 'Henüz yeterli veri yok';
  return <>
    <p className="eyebrow">{course.title}</p><h1>Çalışma analizi</h1>
    <label className="field">Tarih aralığı
      <select value={period} onChange={event => setPeriod(Number(event.target.value))}>
        <option value={0}>Tüm zamanlar</option><option value={7}>Son 7 gün</option><option value={30}>Son 30 gün</option>
      </select>
    </label>
    {metrics.total === 0 && <p className="reading">Henüz yeterli veri yok. Yeni yanıtların burada görünür.</p>}
    <dl className="metrics">
      <div><dt>Benzersiz soru</dt><dd>{metrics.unique}</dd></div>
      <div><dt>Toplam yanıt</dt><dd>{metrics.total}</dd></div>
      <div><dt>İlk girişim başarısı</dt><dd>{ratio(metrics.first)}</dd></div>
      <div><dt>Son yanıtlara göre başarı</dt><dd>{ratio(metrics.latest)}</dd></div>
      <div><dt>Tekrar başarısı</dt><dd>{ratio(metrics.repeat)}</dd></div>
      <div><dt>Yanıtlanan kavram</dt><dd>{metrics.concepts} / {course.units?.flatMap(unit => unit.modules).length ?? 0}</dd></div>
    </dl>
    <h2 className="section-heading">Soru türüne göre hâkimiyet</h2>
    <p className="source-note">Öğrenildi düzeyi için en az {MASTERY.unique} farklı soruda, {MASTERY.sessions} oturumda ipucusuz doğru ilk yanıt ve %{MASTERY.firstRate * 100} ilk girişim başarısı gerekir.</p>
    <dl className="metrics">
      {masteryByFormat(course, events, Date.now()).map(({ format, status, correct, total, sessions }) =>
        <div key={format}>
          <dt>{questionFormats[format]}</dt>
          <dd>{status}</dd>
          <dd className="source-note">{total ? <>{ratio({ correct, total })} ipucusuz ilk başarı · {sessions} başarılı oturum</> : 'İlk girişim verisi yok'}</dd>
        </div>)}
    </dl>
    {metrics.total > 0 && <>
      <h2 className="section-heading">Zorluk dağılımı</h2>
      <dl className="metrics"><div><dt>Temel</dt><dd>{difficulty.foundation}</dd></div>
        <div><dt>Uygulama</dt><dd>{difficulty.applied}</dd></div>
        <div><dt>Zorluk etiketi olmayan</dt><dd>{difficulty.unknown}</dd></div>
      </dl>
      <h2 className="section-heading">Son çalışma günleri</h2>
      <ul>{[...days].slice(-7).reverse().map(([date, entries]) => <li key={date}>
        {date} · {ratio({ correct: entries.filter(entry => entry.correct).length, total: entries.length })}
      </li>)}</ul>
    </>}
    <h2 className="section-heading">Deneme geçmişi</h2>
    <p className="reading">{state.examHistory?.filter(exam => !period || (exam.startedAt ?? 0) >= start).length ?? 0} tamamlanmış deneme</p>
    <p className="source-note">Önceki kayıtların korunur. İlk girişim zamanı bilinmeyen yanıtlar ilk girişim yüzdesine katılmaz.</p>
  </>;
}
