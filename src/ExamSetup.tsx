'use client';

import { useState } from 'react';
import { Clock, Eraser, Flag, Shuffle, Check, AlertCircle } from 'lucide-react';
import type { ExamProfile, ExamSettings } from './exams';
import type { Course, Exam } from './types';
import { FinalTargetCalculator } from './components/FinalTargetCalculator';
import { Badge } from './components/ui/badge';

export function ExamSetup({
  course,
  exam,
  start,
  resume,
  startInterleaved,
}: {
  course: Course;
  exam: Exam | null;
  start: (settings: ExamSettings) => string | void;
  resume: () => void;
  startInterleaved?: (units: number[], count: number) => void;
}) {
  const [profile, setProfile] = useState<ExamProfile>('final');
  const [scope, setScope] = useState<number[]>([]);
  const [count, setCount] = useState(20);
  const [minutes, setMinutes] = useState(30);
  const [penalty, setPenalty] = useState(0.25);
  const [difficulty, setDifficulty] = useState<ExamSettings['difficulty']>('all');
  const [format, setFormat] = useState<ExamSettings['format']>('balanced');
  const [emphasis, setEmphasis] = useState(0);
  const [error, setError] = useState('');

  const defaults = (course.units ?? []).map(unit => unit.n);
  const midtermDefaults = course.midtermUnits ?? defaults.filter(n => n <= 4);
  const finalDefaults = course.finalUnits ?? defaults;

  const selected = scope.length
    ? scope
    : profile === 'midterm'
      ? midtermDefaults
      : profile === 'unit'
        ? defaults.slice(0, 1)
        : finalDefaults;

  function applyScopePreset(preset: 'midterm' | 'final' | 'custom') {
    if (preset === 'midterm') {
      setProfile('midterm');
      setScope(midtermDefaults);
    } else if (preset === 'final') {
      setProfile('final');
      setScope(finalDefaults);
    } else {
      setProfile('mixed');
    }
  }

  return (
    <>
      <p className="eyebrow">
        {course.code ? `${course.code} · ` : ''}
        {course.title}
      </p>
      <h1>Deneme akademisi</h1>
      <p className="reading">
        AÖF standartlarına uygun 20 soru / 30 dakika ve 4 yanlış 1 doğru (−0,25 net) kuralıyla deneme çözebilir, kapsamı Vize (1–4), Final (1–8) veya özel ünite olarak yapılandırabilirsin.
      </p>
      <p className="source-note">
        AÖF sınavlarında ders başına 20 soru ve 30 dakika uygulanır. Beş seçenekli testlerde dört yanlış bir doğruyu eksiltir.{' '}
        <a href="https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/sinavlar" target="_blank" rel="noreferrer">
          Anadolu Üniversitesi sınav bilgileri
        </a>
      </p>

      {exam && !exam.finished && (
        <div className="unit-actions">
          <button className="primary" onClick={resume}>
            Denemeye devam et
          </button>
        </div>
      )}

      <div className="my-4 flex flex-wrap gap-2" role="group" aria-label="Hızlı kapsam seçici">
        <button
          type="button"
          className={profile === 'midterm' ? 'primary' : 'secondary'}
          onClick={() => applyScopePreset('midterm')}
        >
          Vize Kapsamı (Ünite 1–4)
        </button>
        <button
          type="button"
          className={profile === 'final' ? 'primary' : 'secondary'}
          onClick={() => applyScopePreset('final')}
        >
          Final Kapsamı (Ünite 1–8)
        </button>
        <button
          type="button"
          className={profile === 'mixed' ? 'primary' : 'secondary'}
          onClick={() => applyScopePreset('custom')}
        >
          Özel Ünite Seçimi
        </button>
        {startInterleaved && (
          <button
            type="button"
            className="secondary"
            onClick={() => startInterleaved(selected, Math.min(count, 20))}
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            Karma Çalışma (Interleaved)
          </button>
        )}
      </div>

      <form
        onSubmit={event => {
          event.preventDefault();
          const failure = start({ profile, units: selected, count, minutes, penalty, difficulty, format, emphasis });
          setError(failure ?? '');
        }}
      >
        <label className="field">
          Deneme türü
          <select
            value={profile}
            onChange={event => {
              setProfile(event.target.value as ExamProfile);
              setScope([]);
            }}
          >
            <option value="midterm">Vize alıştırması (1–4)</option>
            <option value="final">Final alıştırması (1–8)</option>
            <option value="mixed">Karma alıştırma (Özel ünite)</option>
            <option value="unit">Tek ünite</option>
            <option value="wrong">Yalnız yanlışlar</option>
          </select>
        </label>

        <fieldset className="experiment">
          <legend>Ünite kapsamı</legend>
          <div className="check-grid">
            {course.units
              ?.filter(item => profile !== 'midterm' || item.n <= 4)
              .map(item => (
                <label key={item.n}>
                  <input
                    type={profile === 'unit' ? 'radio' : 'checkbox'}
                    name={profile === 'unit' ? 'exam-unit' : undefined}
                    checked={selected.includes(item.n)}
                    onChange={() => {
                      if (profile === 'unit') setScope([item.n]);
                      else if (selected.includes(item.n))
                        setScope(selected.length === 1 ? selected : selected.filter(n => n !== item.n));
                      else setScope([...selected, item.n]);
                    }}
                  />{' '}
                  Ünite {item.n}
                </label>
              ))}
          </div>
        </fieldset>

        <div className="input-grid">
          <label className="field">
            Soru sayısı
            <input
              required
              type="number"
              min="1"
              max="100"
              value={count}
              onChange={event => setCount(Number(event.target.value))}
            />
          </label>
          <label className="field">
            Süre (dk, 0 = süresiz)
            <input
              required
              type="number"
              min="0"
              max="240"
              value={minutes}
              onChange={event => setMinutes(Number(event.target.value))}
            />
          </label>
          <label className="field">
            Yanlışın net etkisi
            <select value={penalty} onChange={event => setPenalty(Number(event.target.value))}>
              <option value={0.25}>−0,25 (AÖF 4 yanlış 1 doğru)</option>
              <option value={0}>Yok</option>
              <option value={0.333333}>−0,33</option>
            </select>
          </label>
        </div>

        <details className="reveal">
          <summary>İleri deneme ayarları</summary>
          <div className="explanation input-grid">
            <label className="field">
              Soru dağılımı
              <select
                value={format}
                onChange={event => setFormat(event.target.value as ExamSettings['format'])}
              >
                <option value="balanced">Karma</option>
                <option value="choice">Çoktan seçmeli</option>
                <option value="interactive">Yeni alıştırmalar</option>
              </select>
            </label>
            <label className="field">
              Zorluk
              <select
                value={difficulty}
                onChange={event => setDifficulty(event.target.value as ExamSettings['difficulty'])}
              >
                <option value="all">Tümü</option>
                <option value="foundation">Temel</option>
                <option value="applied">Uygulama</option>
              </select>
            </label>
            <label className="field">
              Ağırlıklı ünite
              <select
                value={selected.includes(emphasis) ? emphasis : 0}
                onChange={event => setEmphasis(Number(event.target.value))}
              >
                <option value={0}>Eşit ağırlık</option>
                {selected.map(unit => (
                  <option key={unit} value={unit}>
                    Ünite {unit} · iki kat ağırlık
                  </option>
                ))}
              </select>
            </label>
          </div>
        </details>

        {error && (
          <p className="feedback bad" role="alert">
            {error}
          </p>
        )}

        <div className="unit-actions">
          <button className={exam && !exam.finished ? 'secondary' : 'primary'} type="submit">
            Yeni deneme başlat ({count} soru · {minutes ? `${minutes} dk` : 'Süresiz'})
          </button>
        </div>
      </form>

      <FinalTargetCalculator />
    </>
  );
}

export function ExamPalette({
  exam,
  index,
  choose,
  mark,
  clearAnswer,
  finish,
  seconds,
}: {
  exam: Exam;
  index: number;
  choose: (index: number) => void;
  mark: () => void;
  clearAnswer?: () => void;
  finish: () => void;
  seconds?: number;
}) {
  const current = exam.ids[index];
  const hasAnswer = exam.answers[current] !== undefined && exam.answers[current] !== '';
  const hasPenalty = (exam.config?.penalty ?? 0) > 0;

  return (
    <section className="exam-palette" aria-label="Deneme araçları">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        {seconds !== undefined && (
          <Badge variant={seconds < 300 ? 'danger' : 'default'}>
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Kalan süre: {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
          </Badge>
        )}
        {!exam.finished && hasPenalty && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--amber)]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            4 yanlış 1 doğruyu götürür — emin değilsen boş bırak.
          </span>
        )}
      </div>

      {!exam.finished && (
        <div className="unit-actions mb-3 mt-0">
          {clearAnswer && (
            <button
              type="button"
              className="secondary min-h-[44px] min-w-[44px]"
              disabled={!hasAnswer}
              onClick={clearAnswer}
            >
              <Eraser className="h-4 w-4" aria-hidden="true" />
              Boş Bırak
            </button>
          )}
          <button
            type="button"
            className="secondary min-h-[44px] min-w-[44px]"
            aria-pressed={!!exam.marked?.[current]}
            onClick={mark}
          >
            <Flag className="h-4 w-4" aria-hidden="true" />
            {exam.marked?.[current] ? 'İşareti kaldır' : 'Soruyu işaretle'}
          </button>
          <button type="button" className="text-action min-h-[44px]" onClick={finish}>
            Denemeyi sonlandır
          </button>
        </div>
      )}

      <details>
        <summary>Soru paleti</summary>
        <div className="check-grid mt-2">
          {exam.ids.map((id, i) => {
            const answered = exam.answers[id] !== undefined && exam.answers[id] !== '';
            const status = answered ? 'Yanıtlandı' : 'Boş';
            return (
              <button
                key={id}
                type="button"
                className="secondary min-h-[44px] min-w-[44px]"
                aria-current={i === index ? 'step' : undefined}
                aria-label={'Soru ' + (i + 1) + ' · ' + status + (exam.marked?.[id] ? ' · İşaretli' : '')}
                onClick={() => choose(i)}
              >
                <span>{i + 1}</span>
                {exam.marked?.[id] ? (
                  <Flag className="h-3.5 w-3.5 text-[var(--amber)]" aria-hidden="true" />
                ) : answered ? (
                  <Check className="h-3.5 w-3.5 text-[var(--good)]" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      </details>
    </section>
  );
}
