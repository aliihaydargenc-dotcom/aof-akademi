'use client';
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { Course, Question, Unit } from './types';
import { evaluate, type Answer } from './assessment';
import { Exercise } from './Exercise';
import { choiceOrder } from './choice-order';
import { getLessonGuide } from './data/lesson-guides';
import { GuideVisual } from './GuideVisuals';
import { awardXp, getLevelInfo, loadGamification, type GamificationStats } from './gamification';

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
  onStatsChange,
}: {
  course: Course;
  unitNumber: number;
  onExit: () => void;
  onOpenLesson: (moduleId: string) => void;
  onStatsChange?: (stats: GamificationStats) => void;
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
  const [stats, setStats] = useState<GamificationStats>(() => loadGamification());

  const round = useMemo(() => pickRound(course, selectedUnit, roundSeed), [course, selectedUnit, roundSeed]);
  const finished = step >= round.length || hearts <= 0;
  const current = round[step];
  const guide = current ? getLessonGuide(course.id, current.module) : undefined;
  const levelInfo = getLevelInfo(stats.xp);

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
      const nextStats = awardXp(gain, 'practice');
      setStats(nextStats);
      onStatsChange?.(nextStats);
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
          {combo >= 2 && (
            <motion.span
              key={combo}
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              className="pill streak"
            >
              ⚡ {combo}x Kombo!
            </motion.span>
          )}
          <span className="pill hearts" aria-label={`${hearts} can kaldı`}>
            {'❤️'.repeat(hearts) || '💔'}
          </span>
          <span className="pill xp">⚡ {stats.xp} XP · Sv.{levelInfo.level}</span>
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

          <motion.div
            key={current.id + '-' + step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="practice-card"
          >
            <div className="duo-card-meta">
              <span className="eyebrow">
                {course.title} · Konu {current.module} · {current.exercise ? 'Uygulamalı Görev' : current.kind}
              </span>
              <button type="button" className="text-action" onClick={() => setShowVisualHint(v => !v)}>
                {showVisualHint ? 'Görsel ipucunu gizle' : '💡 Görsel ipucu & 3 adım'}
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
                {choiceOrder(current, `${course.id}:duo:${roundSeed}`).map((idx, displayIndex) => {
                  const opt = current.opts[idx];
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
                      <span className="tile-key">{displayIndex + 1}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {answered !== undefined && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`duo-feedback ${isCorrect ? 'good' : 'bad'}`}
                role="status"
              >
                <div>
                  <strong>
                    {isCorrect
                      ? `Harika gidiyorsun! +${combo >= 2 ? 20 : 15} XP kazandın`
                      : 'Sorun değil, birlikte çözelim — 1 can gitti'}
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
              </motion.div>
            )}
          </motion.div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="practice-card duo-summary"
        >
          <span className="eyebrow">Tur Tamamlandı · {levelInfo.title}</span>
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
        </motion.div>
      )}
    </div>
  );
}
