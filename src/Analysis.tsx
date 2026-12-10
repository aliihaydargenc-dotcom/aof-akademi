'use client';
import { useState } from 'react';
import { questionFormats } from './assessment';
import { masteryByFormat, MASTERY } from './review';
import { summarize } from './progress';
import { finalReadiness, moduleWeaknesses, weakMiniExamIds } from './readiness';
import type { Course, StudyState } from './types';

export function Analysis({
  course,
  state,
  openConcept,
  startWeakQuiz,
}: {
  course: Course;
  state: StudyState;
  openConcept?: (module: string) => void;
  startWeakQuiz?: (ids: string[]) => void;
}) {
  const [period, setPeriod] = useState(0);
  const start = period ? Date.now() - period * 86_400_000 : 0;
  const events = (state.events ?? []).filter(event => event.at >= start);
  const metrics = summarize(events);
  const readiness = finalReadiness(course, state);
  const weakList = moduleWeaknesses(course, state);
  const weakIds = weakMiniExamIds(course, state, 10);

  const days = new Map<string, typeof events>();
  const difficulty = { foundation: 0, applied: 0, unknown: 0 };
  for (const event of events) {
    difficulty[event.difficulty ?? 'unknown']++;
    const date = new Date(event.at).toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul' });
    const prior = days.get(date) ?? [];
    prior.push(event);
    days.set(date, prior);
  }
  const ratio = (data: { correct: number; total: number }) =>
    data.total
      ? Math.round((100 * data.correct) / data.total) + '% (' + data.correct + '/' + data.total + ')'
      : 'Henüz yeterli veri yok';

  return (
    <>
      <p className="eyebrow">{course.title}</p>
      <h1>Çalışma analizi</h1>

      <section className="guide-visual-card" aria-label="Final sınavına hazırlık göstergesi">
        <div className="guide-visual-head">
          <h2>Final Sınavına Hazırlık Göstergesi</h2>
          <span className={`chapter-badge readiness-${readiness.status}`}>
            {readiness.score !== null ? `%${readiness.score} · ${readiness.label}` : readiness.label}
          </span>
        </div>
        {readiness.score !== null && (
          <div className="hero-progress-track" style={{ marginBottom: 12 }}>
            <div className="hero-progress-fill" style={{ width: `${readiness.score}%` }} />
          </div>
        )}
        <p className="reading" style={{ fontSize: '0.96rem' }}>{readiness.reason}</p>
        <p className="source-note">Bu gösterge uygulamadaki çalışma verilerini özetler; sınav notunu veya geçme olasılığını tahmin etmez.</p>
        <p className="source-note" style={{ marginBottom: 0 }}>
          Kapsam: {readiness.coveredModules}/{readiness.totalModules} konu · {readiness.uniqueQuestions} benzersiz soru · {readiness.completedExams} tamamlanmış deneme
        </p>
      </section>

      {weakList.length > 0 && (
        <section className="guide-visual-card" aria-label="Zayıf konular ve tekrarlanan yanlışlar">
          <div className="guide-visual-head">
            <h2>Zayıf Konular &amp; Görsel Tekrar Önerileri</h2>
            {startWeakQuiz && weakIds.length > 0 && (
              <button type="button" className="primary sim-btn" onClick={() => startWeakQuiz(weakIds)}>
                Zayıf konulardan mini deneme ({weakIds.length} soru)
              </button>
            )}
          </div>
          <ul className="weak-list">
            {weakList.slice(0, 6).map(item => (
              <li key={item.moduleId} className="weak-item">
                <div>
                  <strong>{item.moduleId} · {item.title}</strong>
                  <small>
                    Başarı: %{Math.round(item.accuracy * 100)} ({item.correct}/{item.total})
                    {item.repeatedWrong ? ' · Tekrarlanan yanlış tespit edildi' : ''}
                  </small>
                </div>
                {openConcept && (
                  <button type="button" className="secondary sim-btn" onClick={() => openConcept(item.moduleId)}>
                    Görsel tekrarı aç
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <label className="field">
        Tarih aralığı
        <select value={period} onChange={event => setPeriod(Number(event.target.value))}>
          <option value={0}>Tüm zamanlar</option>
          <option value={7}>Son 7 gün</option>
          <option value={30}>Son 30 gün</option>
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
      <p className="source-note">
        Öğrenildi düzeyi için en az {MASTERY.unique} farklı soruda, {MASTERY.sessions} oturumda ipucusuz doğru ilk yanıt ve %{MASTERY.firstRate * 100} ilk girişim başarısı gerekir.
      </p>
      <dl className="metrics">
        {masteryByFormat(course, events, Date.now()).map(({ format, status, correct, total, sessions }) => (
          <div key={format}>
            <dt>{questionFormats[format]}</dt>
            <dd>{status}</dd>
            <dd className="source-note">
              {total ? <>{ratio({ correct, total })} ipucusuz ilk başarı · {sessions} başarılı oturum</> : 'İlk girişim verisi yok'}
            </dd>
          </div>
        ))}
      </dl>

      {metrics.total > 0 && (
        <>
          <h2 className="section-heading">Zorluk dağılımı</h2>
          <dl className="metrics">
            <div><dt>Temel</dt><dd>{difficulty.foundation}</dd></div>
            <div><dt>Uygulama</dt><dd>{difficulty.applied}</dd></div>
            <div><dt>Zorluk etiketi olmayan</dt><dd>{difficulty.unknown}</dd></div>
          </dl>
          <h2 className="section-heading">Son çalışma günleri</h2>
          <ul>
            {[...days].slice(-7).reverse().map(([date, entries]) => (
              <li key={date}>
                {date} · {ratio({ correct: entries.filter(entry => entry.correct).length, total: entries.length })}
              </li>
            ))}
          </ul>
        </>
      )}
      <h2 className="section-heading">Deneme geçmişi</h2>
      <p className="reading">{state.examHistory?.filter(exam => !period || (exam.startedAt ?? 0) >= start).length ?? 0} tamamlanmış deneme</p>
      <p className="source-note">Önceki kayıtların korunur. İlk girişim zamanı bilinmeyen yanıtlar ilk girişim yüzdesine katılmaz.</p>
    </>
  );
}
