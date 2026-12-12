'use client';

import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { analyzeExamDiagnostics, questionFormats } from './assessment';
import { masteryByFormat, MASTERY } from './review';
import { summarize } from './progress';
import { finalReadiness, moduleWeaknesses, weakMiniExamIds } from './readiness';
import type { Course, StudyState } from './types';
import { FinalTargetCalculator } from './components/FinalTargetCalculator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';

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

  const allQuestions = useMemo(
    () => [...(course.units ?? []).flatMap(u => u.bank), ...(course.examPractice ?? [])],
    [course],
  );

  // Ünite bazlı hakimiyet verisi (Recharts BarChart)
  const unitMasteryData = useMemo(() => {
    return (course.units ?? []).map(u => {
      const unitEvents = events.filter(e => e.unit === u.n);
      const correct = unitEvents.filter(e => e.correct).length;
      const total = unitEvents.length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const readPct = u.modules.length
        ? Math.round((u.modules.filter(m => state.read[m.n]).length / u.modules.length) * 100)
        : 0;
      return {
        name: `Ü${u.n}`,
        Basari: accuracy,
        Okuma: readPct,
      };
    });
  }, [course.units, events, state.read]);

  // Deneme geçmişinden Bilgi Eksiği (Boş) vs Yanlış Tahmin vs Doğru analizi
  const examDiagnostics = useMemo(() => {
    const exams = (state.examHistory ?? []).filter(ex => !period || (ex.startedAt ?? 0) >= start);
    let correct = 0;
    let wrongGuess = 0;
    let knowledgeGap = 0;
    let totalPenaltyLoss = 0;
    for (const ex of exams) {
      const diag = analyzeExamDiagnostics(ex, allQuestions);
      correct += diag.correct;
      wrongGuess += diag.wrongGuessCount;
      knowledgeGap += diag.knowledgeGapCount;
      totalPenaltyLoss += diag.penaltyLoss;
    }
    return {
      examCount: exams.length,
      correct,
      wrongGuess,
      knowledgeGap,
      totalPenaltyLoss: Number(totalPenaltyLoss.toFixed(2)),
      pieData: [
        { name: 'Doğru', value: correct, color: '#15803D' },
        { name: 'Bilgi Eksiği (Boş)', value: knowledgeGap, color: '#B45309' },
        { name: 'Yanlış Tahmin', value: wrongGuess, color: '#DC2626' },
      ].filter(d => d.value > 0),
    };
  }, [state.examHistory, period, start, allQuestions]);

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
      <p className="eyebrow">
        {course.code ? `${course.code} · ` : ''}
        {course.title}
      </p>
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
        <p className="reading" style={{ fontSize: '0.96rem' }}>
          {readiness.reason}
        </p>
        <p className="source-note">
          Bu gösterge uygulamadaki çalışma verilerini özetler; sınav notunu veya geçme olasılığını tahmin etmez.
        </p>
        <p className="source-note" style={{ marginBottom: 0 }}>
          Kapsam: {readiness.coveredModules}/{readiness.totalModules} konu · {readiness.uniqueQuestions} benzersiz soru · {readiness.completedExams} tamamlanmış deneme
        </p>
      </section>

      <div className="my-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <CardTitle>Ünite Bazlı Hâkimiyet (%)</CardTitle>
            </div>
            <CardDescription>Her ünitedeki konu okuma oranı ve soru başarı yüzdesi</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={unitMasteryData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
                  <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Basari" name="Soru Başarısı %" fill="#0F766E" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Okuma" name="Konu Okuma %" fill="#B45309" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PieChartIcon className="h-5 w-5 text-[var(--amber)]" aria-hidden="true" />
                <CardTitle>Bilgi Eksiği vs. Yanlış Tahmin</CardTitle>
              </div>
              <Badge variant="danger">Net kaybı: −{examDiagnostics.totalPenaltyLoss}</Badge>
            </div>
            <CardDescription>
              Tamamlanan denemelerdeki doğru, bilinçli boş (bilgi eksiği) ve net götüren yanlış tahmin dağılımı
            </CardDescription>
          </CardHeader>
          <CardContent>
            {examDiagnostics.pieData.length > 0 ? (
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={examDiagnostics.pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={82}
                      paddingAngle={3}
                    >
                      {examDiagnostics.pieData.map(entry => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="rounded-lg border border-dashed border-[var(--line)] p-5 text-sm text-[var(--muted)]">
                Henüz tamamlanmış deneme yok. Bir deneme tamamladığında boş (bilgi eksiği) ve yanlış tahmin ayrımı burada grafikle görünecek.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <FinalTargetCalculator />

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
                  <strong>
                    {item.moduleId} · {item.title}
                  </strong>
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

      {metrics.total === 0 && (
        <p className="reading">Henüz yeterli veri yok. Yeni yanıtların burada görünür.</p>
      )}
      <dl className="metrics">
        <div>
          <dt>Benzersiz soru</dt>
          <dd>{metrics.unique}</dd>
        </div>
        <div>
          <dt>Toplam yanıt</dt>
          <dd>{metrics.total}</dd>
        </div>
        <div>
          <dt>İlk girişim başarısı</dt>
          <dd>{ratio(metrics.first)}</dd>
        </div>
        <div>
          <dt>Son yanıtlara göre başarı</dt>
          <dd>{ratio(metrics.latest)}</dd>
        </div>
        <div>
          <dt>Tekrar başarısı</dt>
          <dd>{ratio(metrics.repeat)}</dd>
        </div>
        <div>
          <dt>Yanıtlanan kavram</dt>
          <dd>
            {metrics.concepts} / {course.units?.flatMap(unit => unit.modules).length ?? 0}
          </dd>
        </div>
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
              {total ? (
                <>
                  {ratio({ correct, total })} ipucusuz ilk başarı · {sessions} başarılı oturum
                </>
              ) : (
                'İlk girişim verisi yok'
              )}
            </dd>
          </div>
        ))}
      </dl>

      {metrics.total > 0 && (
        <>
          <h2 className="section-heading">Zorluk dağılımı</h2>
          <dl className="metrics">
            <div>
              <dt>Temel</dt>
              <dd>{difficulty.foundation}</dd>
            </div>
            <div>
              <dt>Uygulama</dt>
              <dd>{difficulty.applied}</dd>
            </div>
            <div>
              <dt>Zorluk etiketi olmayan</dt>
              <dd>{difficulty.unknown}</dd>
            </div>
          </dl>
          <h2 className="section-heading">Son çalışma günleri</h2>
          <ul>
            {[...days]
              .slice(-7)
              .reverse()
              .map(([date, entries]) => (
                <li key={date}>
                  {date} · {ratio({ correct: entries.filter(entry => entry.correct).length, total: entries.length })}
                </li>
              ))}
          </ul>
        </>
      )}

      <h2 className="section-heading">Deneme geçmişi</h2>
      <p className="reading">{examDiagnostics.examCount} tamamlanmış deneme</p>
      <p className="source-note">
        Önceki kayıtların korunur. İlk girişim zamanı bilinmeyen yanıtlar ilk girişim yüzdesine katılmaz.
      </p>
    </>
  );
}
