'use client';
import React, { useMemo, useState } from 'react';
import type { Course, Question, Unit } from './types';
import { evaluate, type Answer } from './assessment';
import { Exercise } from './Exercise';
import { getLessonGuide } from './data/lesson-guides';
import { GuideVisual } from './GuideVisuals';

interface DuoStats {
  xp: number;
  streak: number;
  lastDay: string;
}

const STORAGE_KEY = 'aof-duo-stats-v1';

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadStats(): DuoStats {
  if (typeof window === 'undefined') return { xp: 0, streak: 1, lastDay: todayKey() };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { xp: 0, streak: 1, lastDay: todayKey() };
    const parsed = JSON.parse(raw) as Partial<DuoStats>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      streak: typeof parsed.streak === 'number' && parsed.streak > 0 ? parsed.streak : 1,
      lastDay: typeof parsed.lastDay === 'string' ? parsed.lastDay : todayKey(),
    };
  } catch {
    return { xp: 0, streak: 1, lastDay: todayKey() };
  }
}

function saveStats(stats: DuoStats) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

function pickRound(course: Course, unitFilter: number, seed: number): Question[] {
  const units = course.units ?? [];
  const scopedUnits: Unit[] = unitFilter > 0 ? units.filter(u => u.n === unitFilter) : units;
  const bankQuestions = scopedUnits.flatMap(u => u.bank);
  const examQuestions = (course.examPractice ?? []).filter(
    q => unitFilter === 0 || q.module.split('.')[0] === String(unitFilter),
  );
  const interactive = bankQuestions.filter(q => Boolean(q.exercise));
  const pool = [...interactive, ...examQuestions, ...bankQuestions.filter(q => !q.exercise)];
  const seen = new Set<string>();
  const unique = pool.filter(q => {
    if (seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });
  if (unique.length <= 5) return unique;
  const picked: Question[] = [];
  let idx = seed % unique.length;
  while (picked.length < 5 && picked.length < unique.length) {
    picked.push(unique[idx % unique.length]);
    idx += Math.max(1, Math.floor(unique.length / 5));
  }
  return picked;
}

export function DuoPractice({
  course,
  unitNumber,
  onExit,
  onOpenLesson,
}: {
  course: Course;
  unitNumber: number;
  onExit: () => void;
  onOpenLesson: (moduleId: string) => void;
}) {
  const [selectedUnit, setSelectedUnit] = useState(unitNumber);
  const [roundSeed, setRoundSeed] = useState(0);
  const [step, setStep] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [combo, setCombo] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answered, setAnswered] = useState<Answer | undefined>(undefined);
  const [showVisualHint, setShowVisualHint] = useState(false);
  const [stats, setStats] = useState<DuoStats>(() => loadStats());

  const round = useMemo(() => pickRound(course, selectedUnit, roundSeed), [course, selectedUnit, roundSeed]);
  const finished = step >= round.length || hearts <= 0;
  const current = round[step];
  const guide = current ? getLessonGuide(course.id, current.module) : undefined;

  function submit(answer: Answer) {
    if (!current || answered !== undefined) return;
    setAnswered(answer);
    const isCorrect = evaluate(current, answer);
    if (isCorrect) {
      const nextCombo = combo + 1;
      const gain = 15 + (nextCombo >= 2 ? 5 : 0);
      setCombo(nextCombo);
      setEarnedXp(x => x + gain);
      setCorrectCount(c => c + 1);
      const today = todayKey();
      const nextStreak = stats.lastDay === today ? stats.streak : stats.streak + 1;
      const nextStats = { xp: stats.xp + gain, streak: nextStreak, lastDay: today };
      setStats(nextStats);
      saveStats(nextStats);
    } else {
      setCombo(0);
      setHearts(h => Math.max(0, h - 1));
    }
  }

  function nextStep() {
    setAnswered(undefined);
    setShowVisualHint(false);
    setStep(s => s + 1);
  }

  function restart(nextUnit = selectedUnit) {
    setSelectedUnit(nextUnit);
    setRoundSeed(s => s + 1);
    setStep(0);
    setHearts(3);
    setCombo(0);
    setEarnedXp(0);
    setCorrectCount(0);
    setAnswered(undefined);
    setShowVisualHint(false);
  }

  const isCorrect = current && answered !== undefined ? evaluate(current, answered) : false;

  return (
    <div className="duo-shell">
      <div className="duo-hud" aria-label="Öğrenme pratiği durumu">
        <div className="pill-row">
          {combo >= 2 && <span className="pill streak">⚡ {combo}x Kombo!</span>}
          <span className="pill hearts" aria-label={`${hearts} can kaldı`}>
            {'❤️'.repeat(hearts) || '💔'}
          </span>
          <span className="pill xp">⚡ {stats.xp} XP</span>
          <span className="pill streak">🔥 {stats.streak} Gün Seri</span>
        </div>
        {course.units && (
          <label className="duo-unit-select">
            <span className="sr-only">Ünite seç</span>
            <select
              value={selectedUnit}
              onChange={e => restart(Number(e.target.value))}
              aria-label="Pratik ünitesi seç"
            >
              <option value={0}>Tüm Üniteler (Karma)</option>
              {course.units.map(u => (
                <option key={u.n} value={u.n}>
                  Ünite {u.n}: {u.title}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {!finished && current ? (
        <>
          <div className="duo-progress-wrap">
            <span className="duo-step-label">Adım {step + 1} / {round.length}</span>
            <div className="duo-bar" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={round.length}>
              <div className="duo-fill" style={{ width: `${((step + 1) / round.length) * 100}%` }} />
            </div>
          </div>

          <div className="practice-card">
            <div className="duo-card-meta">
              <span className="eyebrow">
                {course.title} · Konu {current.module} · {current.exercise ? 'Uygulamalı Görev' : current.kind}
              </span>
              <button type="button" className="text-action" onClick={() => setShowVisualHint(v => !v)}>
                {showVisualHint ? 'Görsel ipucunu gizle' : 'Görsel ipucu & 3 adım'}
              </button>
            </div>

            {(() => {
              const lines = current.q.split('\n');
              return (
                <>
                  <h2 className="q-prompt">{lines[0]}</h2>
                  {lines.length > 1 && <pre><code>{lines.slice(1).join('\n')}</code></pre>}
                </>
              );
            })()}

            {showVisualHint && guide && (
              <div className="duo-hint-drawer">
                <GuideVisual kind={guide.visualKind} />
                <div className="steps-card">
                  <h2>İlk Defa Görenler İçin 3 Adımlı Uygulama Rehberi</h2>
                  <div className="step-list">
                    {guide.steps.map((st, idx) => (
                      <div className="step-item" key={st.title}>
                        <span className="step-num">{idx + 1}</span>
                        <strong>{st.title}</strong>
                        <p>{st.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {current.exercise ? (
              <Exercise
                key={current.id}
                task={current.exercise}
                answer={typeof answered === 'string' ? answered : undefined}
                locked={answered !== undefined}
                submit={val => submit(val)}
              />
            ) : (
              <div className="duo-tiles" role="group" aria-label="Cevap seçenekleri">
                {current.opts.map((opt, idx) => {
                  let cls = 'duo-tile';
                  if (answered !== undefined) {
                    if (idx === current.correct) cls += ' correct';
                    else if (idx === answered) cls += ' wrong';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={cls}
                      disabled={answered !== undefined}
                      onClick={() => submit(idx)}
                    >
                      <span className="tile-key">{idx + 1}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {answered !== undefined && (
              <div className={`duo-feedback ${isCorrect ? 'good' : 'bad'}`} role="status">
                <div>
                  <strong>
                    {isCorrect
                      ? `Harika gidiyorsun! +${combo >= 2 ? 20 : 15} XP kazandın`
                      : 'Dikkat! 1 can gitti — doğrusuna bakalım'}
                  </strong>
                  <p>{current.explanation}</p>
                </div>
                <div className="duo-feedback-actions">
                  {!isCorrect && (
                    <button type="button" className="secondary" onClick={() => onOpenLesson(current.module)}>
                      Konuyu gör
                    </button>
                  )}
                  <button type="button" className={isCorrect ? 'btn-good' : 'primary'} onClick={nextStep}>
                    {step + 1 >= round.length || hearts <= 0 ? 'Sonucu gör →' : 'Sonraki Adım →'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="practice-card duo-summary">
          <span className="eyebrow">Tur Tamamlandı</span>
          <h1>{hearts > 0 ? 'Tebrikler, pratiği tamamladın!' : 'Canların tükendi, yeniden dene!'}</h1>
          <p className="reading">
            Bu turda <strong>{correctCount} / {round.length}</strong> doğru yaptın ve{' '}
            <strong>+{earnedXp} XP</strong> kazandın. Toplam puanın: <strong>{stats.xp} XP</strong>.
          </p>
          <div className="unit-actions">
            <button type="button" className="primary" onClick={() => restart(selectedUnit)}>
              Yeni Tur Başlat (+XP)
            </button>
            <button type="button" className="secondary" onClick={onExit}>
              Derse Dön
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
