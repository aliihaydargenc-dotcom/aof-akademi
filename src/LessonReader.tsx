'use client';
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { Module, Question } from './types';
import type { LessonGuide } from './data/lesson-guides';
import { GuideVisual } from './GuideVisuals';
import { readableBlocks } from './model';

const LETTERS = 'ABCDE';

function splitTeacherChunks(text: string): { main: string[]; tip?: string } {
  const blocks = readableBlocks(text);
  const sentences: string[] = [];
  for (const block of blocks) {
    // Split on sentence boundaries while keeping common abbreviations intact
    const parts = block
      .split(/(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜ0-9"'])/)
      .map(s => s.trim())
      .filter(Boolean);
    sentences.push(...parts);
  }
  if (sentences.length <= 2) {
    return { main: blocks };
  }
  // Group into comfortable 2-sentence chunks so there is never a wall of text
  const chunks: string[] = [];
  for (let i = 0; i < sentences.length; i += 2) {
    chunks.push(sentences.slice(i, i + 2).join(' '));
  }
  // Extract an attention/example sentence as a highlighted teacher callout if appropriate
  const tipIdx = chunks.findIndex(c => /Örnek:|Dikkat|ancak|değildir|karıştırma|farklıdır/i.test(c));
  if (tipIdx >= 0 && chunks.length > 1) {
    const [tip] = chunks.splice(tipIdx, 1);
    return { main: chunks, tip };
  }
  return { main: chunks };
}

export function LessonReader({
  moduleItem,
  part,
  guide,
  unitQuestions,
  unitNumber,
  reduceMotion,
  onCorrectMiniCheck,
  onStartDuo,
}: {
  moduleItem: Module;
  part: number;
  guide: LessonGuide;
  unitQuestions: Question[];
  unitNumber: number;
  reduceMotion?: boolean;
  onCorrectMiniCheck: (questionId: string) => boolean;
  onStartDuo: (unit: number) => void;
}) {
  const [miniChoice, setMiniChoice] = useState<number | null>(null);
  const [miniAwarded, setMiniAwarded] = useState(false);

  const stageLabels = ['1. Büyük Resim', '2. Derinleşme', '3. Özet & Uygulama'];
  const { main, tip } = useMemo(
    () => splitTeacherChunks(moduleItem.paras[part] ?? ''),
    [moduleItem.paras, part],
  );

  // Pick a quick multiple-choice check matching this module for part 1 or 2
  const miniQuestion = useMemo(() => {
    if (part === 0) return undefined;
    const exact = unitQuestions.filter(q => q.module === moduleItem.n && !q.exercise && q.opts.length >= 2);
    return exact.length ? exact[(part - 1) % exact.length] : undefined;
  }, [unitQuestions, moduleItem.n, part]);

  function handleMiniAnswer(idx: number) {
    if (!miniQuestion || miniChoice !== null) return;
    setMiniChoice(idx);
    if (idx === miniQuestion.correct) {
      setMiniAwarded(onCorrectMiniCheck(miniQuestion.id));
    }
  }

  return (
    <div className="lesson-reader">
      <div className="lesson-stepper" aria-label="Konu aşamaları">
        {stageLabels.map((label, idx) => (
          <div
            key={label}
            className={`lesson-step-pill ${idx === part ? 'active' : idx < part ? 'done' : ''}`}
          >
            <span className="lesson-step-dot" aria-hidden="true">
              {idx < part ? '✓' : idx + 1}
            </span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <p className="eyebrow">
        Konu {moduleItem.n} · Adım {part + 1} / 3
      </p>
      <h1>{moduleItem.title}</h1>

      {part === 0 && (
        <>
          <div className="teacher-card">
            <div className="teacher-card-head">
              <span className="teacher-badge">Öğretmen Masası</span>
              <span className="teacher-tag">{guide.tag}</span>
            </div>
            <p className="teacher-lead">{guide.modernExample}</p>
            {moduleItem.everyday && (
              <p className="teacher-everyday">
                <strong>Günlük hayattan:</strong> {moduleItem.everyday}
              </p>
            )}
          </div>
          <GuideVisual kind={guide.visualKind} />
        </>
      )}

      <div className="lesson-chunks">
        {main.map((chunk, idx) => (
          <motion.div
            key={`${moduleItem.n}-${part}-${idx}`}
            className="lesson-chunk-card"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, delay: reduceMotion ? 0 : idx * 0.04 }}
          >
            <p>{chunk}</p>
          </motion.div>
        ))}

        {tip && (
          <div className="teacher-tip-box" role="note">
            <span className="teacher-tip-label">💡 Öğretmen İpucu</span>
            <p>{tip}</p>
          </div>
        )}
      </div>

      {miniQuestion && (
        <section className="mini-check-card" aria-label="Hızlı anlama kontrolü">
          <div className="mini-check-head">
            <span className="teacher-badge">Anladın mı? · Mini Kontrol</span>
            <span className="mini-xp-tag">İlk doğruya +10 XP</span>
          </div>
          <p className="mini-check-q">{miniQuestion.q}</p>
          <div className="mini-check-opts">
            {miniQuestion.opts.map((opt, idx) => {
              const chosen = miniChoice === idx;
              const isCorrect = idx === miniQuestion.correct;
              const status =
                miniChoice === null ? '' : isCorrect ? 'correct' : chosen ? 'wrong' : '';
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={miniChoice !== null}
                  className={`mini-opt ${status}`}
                  onClick={() => handleMiniAnswer(idx)}
                >
                  <span className="letter">{LETTERS[idx]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          {miniChoice !== null && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              role="status"
              className={`mini-check-feedback ${miniChoice === miniQuestion.correct ? 'good' : 'bad'}`}
            >
              <strong>
                {miniChoice === miniQuestion.correct
                  ? (miniAwarded ? 'Doğru! +10 XP' : 'Doğru! Bu sorunun puanını daha önce aldın.')
                  : 'Şimdi nedenine bakalım:'}
              </strong>
              <p>{miniQuestion.explanation}</p>
            </motion.div>
          )}
        </section>
      )}

      {part === 2 && (
        <>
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

          <aside className="teacher-takeaway">
            <strong>📌 Aklında Kalsın</strong>
            <p>{moduleItem.note}</p>
          </aside>

          <div className="unit-actions">
            <button
              type="button"
              className="primary"
              onClick={() => onStartDuo(unitNumber)}
            >
              Adım Adım Pratiğe Başla (+XP)
            </button>
          </div>
        </>
      )}
    </div>
  );
}
