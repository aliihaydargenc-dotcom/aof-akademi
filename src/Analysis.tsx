import { useState } from 'react';
import { summarize } from './progress';
import type { Course, StudyState } from './types';

export function Analysis({ course, state }: { course: Course; state: StudyState }) {
  const [period, setPeriod] = useState(0);
  const start = period ? Date.now() - period * 86_400_000 : 0;
  const metrics = summarize((state.events ?? []).filter(event => event.at >= start));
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
    <p className="source-note">Önceki kayıtların korunur. İlk girişim zamanı bilinmeyen yanıtlar ilk girişim yüzdesine katılmaz.</p>
  </>;
}
