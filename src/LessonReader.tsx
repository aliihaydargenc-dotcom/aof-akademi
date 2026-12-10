'use client';
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { Module, Question } from './types';
import type { LessonGuide } from './data/lesson-guides';
import { GuideVisual } from './GuideVisuals';
import { ConceptVisual } from './ConceptVisual';
import { StudyVisual } from './StudyVisual';
import { hasConceptVisual, studyVisualModuleFor } from './visual-catalog';
import { readableBlocks } from './model';
import { choiceOrder } from './choice-order';
import { sourcesForCourse } from './data/source-registry';

const LETTERS = 'ABCDE';

function splitTeacherChunks(text: string): { main: string[]; tip?: string } {
  const blocks = readableBlocks(text);
  const sentences: string[] = [];
  for (const block of blocks) {
    const parts = block
      .split(/(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜ0-9"'])/)
      .map(s => s.trim())
      .filter(Boolean);
    sentences.push(...parts);
  }
  if (sentences.length <= 2) {
    return { main: blocks };
  }
  const chunks: string[] = [];
  for (let i = 0; i < sentences.length; i += 2) {
    chunks.push(sentences.slice(i, i + 2).join(' '));
  }
  const tipIdx = chunks.findIndex(c => /Örnek:|Dikkat|ancak|değildir|karıştırma|farklıdır/i.test(c));
  if (tipIdx >= 0 && chunks.length > 1) {
    const [tip] = chunks.splice(tipIdx, 1);
    return { main: chunks, tip };
  }
  return { main: chunks };
}

export function LessonReader({
  courseId,
  moduleItem,
  part,
  guide,
  unitQuestions,
  unitNumber,
  reduceMotion,
  onCorrectMiniCheck,
  onStartDuo,
}: {
  courseId: string;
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

  const stageLabels = ['1. Büyük Resim', '2. Derinleşme & Simülasyon', '3. Özet & Uygulama'];
  const { main, tip } = useMemo(
    () => splitTeacherChunks(moduleItem.paras[part] ?? ''),
    [moduleItem.paras, part],
  );
  const courseSources = useMemo(() => sourcesForCourse(courseId).slice(0, 4), [courseId]);
  const studyMod = studyVisualModuleFor(courseId, moduleItem.n);
  const showConcept = hasConceptVisual(courseId, moduleItem.n);

  const miniQuestion = useMemo(() => {
    if (part === 0) return undefined;
    const exact = unitQuestions.filter(q => q.module === moduleItem.n && !q.exercise && q.opts.length >= 2);
    if (exact.length > 0) return exact[(part - 1) % exact.length];
    return undefined;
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
        Konu {moduleItem.n} · Adım {part + 1} / 3 · Sayfa {moduleItem.pages}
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

      {part === 1 && (studyMod || showConcept) && (
        <>
          {studyMod && <StudyVisual moduleId={studyMod} />}
          {showConcept && <ConceptVisual course={courseId} moduleId={moduleItem.n} />}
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
            <span className="teacher-tip-label">Öğretmen İpucu &amp; Sık Hata Uyarısı</span>
            <p>{tip}</p>
          </div>
        )}
      </div>

      {part === 2 && moduleItem.code?.length > 0 && (
        <section className="guide-visual-card" aria-label="Çözümlü örnek özeti">
          <div className="guide-visual-head">
            <h2>Çözümlü Örnek &amp; Uygulama</h2>
          </div>
          <pre><code>{moduleItem.code.join('\n')}</code></pre>
          {moduleItem.question && <p className="reading">{moduleItem.question}</p>}
          {moduleItem.solution && (
            <details className="reveal">
              <summary>Çözümü incele<span className="plus" aria-hidden="true">+</span></summary>
              <div className="explanation"><p>{moduleItem.solution}</p></div>
            </details>
          )}
        </section>
      )}

      {miniQuestion && (
        <section className="mini-check-card" aria-label="Hızlı anlama kontrolü">
          <div className="mini-check-head">
            <span className="teacher-badge">Anladın mı? · Mini Kontrol</span>
            <span className="mini-xp-tag">İlk doğruya +10 XP</span>
          </div>
          <p className="mini-check-q">{miniQuestion.q}</p>
          <div className="mini-check-opts">
            {choiceOrder(miniQuestion, `${courseId}:mini:${moduleItem.n}:${part}`).map((idx, displayIndex) => {
              const opt = miniQuestion.opts[idx];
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
                  <span className="letter">{LETTERS[displayIndex]}</span>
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
                  : 'Seçtiğin yanıt neden olmadı? Birlikte bakalım:'}
              </strong>
              {miniChoice !== miniQuestion.correct && miniQuestion.wrongReasons?.[miniChoice] && (
                <p><strong>Mantık hatası:</strong> {miniQuestion.wrongReasons[miniChoice]}</p>
              )}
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
            <strong>Sınavda Dikkat · Aklında Kalsın</strong>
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

      <details className="reveal source-transparency">
        <summary>
          Kaynak ve doğrulama bilgisi
          <span className="plus" aria-hidden="true">+</span>
        </summary>
        <div className="explanation">
          <p>
            <strong>İçerik niteliği:</strong> Özgün öğretici anlatım · Ünite {unitNumber}, Konu {moduleItem.n} (Kitap sayfa aralığı: {moduleItem.pages}).
          </p>
          <ul className="source-mini-list">
            {courseSources.map(src => (
              <li key={src.id}>
                <a href={src.url} target="_blank" rel="noreferrer">{src.title}</a> ({src.tier} Seviyesi · Güncelleme: {src.updatedAt} · {src.status === 'verified' ? 'Doğrulandı' : 'Kısmi doğrulama'})
              </li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  );
}
