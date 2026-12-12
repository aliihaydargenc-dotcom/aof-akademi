'use client';

import { useState } from 'react';
import { Brain, CheckCircle2, Edit3, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { conceptEdges } from './concepts';
import {
  conceptStatus,
  isFsrsCardDue,
  planReview,
  previewFsrsRatings,
  scheduleFsrsCard,
  type CardReview,
  type FsrsRatingValue,
} from './review';
import { moduleWeaknesses, weakMiniExamIds } from './readiness';
import type { Course, StudyState } from './types';
import { Badge } from './components/ui/badge';

type Props = {
  course: Course;
  state: StudyState;
  start: (ids: string[], minutes: number) => void;
  update: (edit: (state: StudyState) => StudyState) => void;
  openConcept: (module: string) => void;
};

export function Review({ course, state, start, update, openConcept }: Props) {
  const [unit, setUnit] = useState(0);
  const [session, setSession] = useState('5');
  const [now] = useState(Date.now);
  const minutes = session.endsWith('m') ? parseInt(session, 10) : 0;
  const count = minutes ? minutes : Number(session);
  const due = (course.units ?? []).filter(item => !unit || unit === item.n).flatMap(item => item.modules);
  const plan = planReview(course, state, unit, count, now);
  const upcoming = plan[0];
  const focus = upcoming ? course.id + ':' + upcoming.question.module : '';
  const prior =
    upcoming?.rank !== undefined && upcoming.rank <= 1
      ? conceptEdges.find(
          edge =>
            edge.type === 'prerequisite' &&
            edge.from.startsWith(course.id + ':') &&
            edge.to === focus &&
            conceptStatus((state.events ?? []).filter(event => event.concept === edge.from), now) !== 'Öğrenildi',
        )
      : undefined;
  const foundation = prior
    ? course.units?.flatMap(item => item.modules).find(item => prior.from === course.id + ':' + item.n)
    : undefined;
  const [cardId, setCardId] = useState('');
  const card = due.find(item => item.n === cardId) ?? due[0];
  const cardQueue = due.filter(item => isFsrsCardDue(state.cardReviews?.[item.n], now));
  const weakTopics = moduleWeaknesses(course, state).slice(0, 4);
  const weakQuizIds = weakMiniExamIds(course, state, 10);

  return (
    <>
      <p className="eyebrow">
        {course.code ? `${course.code} · ` : ''}
        {course.title}
      </p>
      <h1 className="flex items-center gap-2.5">
        <Brain className="h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
        Kişisel çalışma &amp; FSRS-6
      </h1>

      <div className="input-grid">
        <label className="field">
          Ünite
          <select value={unit} onChange={event => setUnit(Number(event.target.value))}>
            <option value={0}>Tüm üniteler</option>
            {course.units?.map(item => (
              <option key={item.n} value={item.n}>
                {item.n}. {item.title}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Oturum
          <select value={session} onChange={event => setSession(event.target.value)}>
            <option value="5">5 soru</option>
            <option value="10">10 soru</option>
            <option value="15">15 soru</option>
            <option value="10m">10 dakika</option>
            <option value="20m">20 dakika</option>
          </select>
        </label>
      </div>

      <p className="reading">
        {plan.length} soru hazır. {plan[0]?.reason ?? 'Bu kapsamda soru bulunmuyor.'}
      </p>
      {plan.length < count && (
        <p className="source-note">Seçilen kapsamda hedefe yetecek benzersiz soru yok.</p>
      )}

      <div className="unit-actions">
        <button
          className="primary"
          disabled={!plan.length}
          onClick={() => start(plan.map(entry => entry.question.id), minutes)}
        >
          Oturumu başlat
        </button>
        {weakQuizIds.length > 0 && (
          <button className="secondary" onClick={() => start(weakQuizIds, 0)}>
            Zayıf konulardan mini deneme ({weakQuizIds.length} soru)
          </button>
        )}
      </div>

      {weakTopics.length > 0 && (
        <section className="guide-visual-card" style={{ marginTop: 22 }} aria-label="Kişiselleştirilmiş görsel tekrar önerileri">
          <div className="guide-visual-head">
            <h2>Kişiselleştirilmiş Görsel Tekrar Önerileri</h2>
          </div>
          <ul className="weak-list">
            {weakTopics.map(item => (
              <li key={item.moduleId} className="weak-item">
                <div>
                  <strong>
                    {item.moduleId} · {item.title}
                  </strong>
                  <small>
                    Son başarı: %{Math.round(item.accuracy * 100)} ({item.correct}/{item.total})
                    {item.repeatedWrong ? ' · Tekrarlanan yanlış' : ''}
                  </small>
                </div>
                <button type="button" className="secondary sim-btn" onClick={() => openConcept(item.moduleId)}>
                  Görsel konuyu aç
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {foundation && prior && (
        <aside className="note">
          <strong>İlgili ön bilgi</strong>
          <p>{prior.reason}</p>
          <button className="text-action" onClick={() => openConcept(foundation.n)}>
            {foundation.title} örneğini aç
          </button>
        </aside>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
        <h2 className="section-heading m-0">FSRS Aralıklı Tekrar Kartları</h2>
        <Badge variant="default">ts-fsrs v5 · {cardQueue.length} kart hazır</Badge>
      </div>
      <p className="source-note">
        Kartlar hafıza kararlılığına göre FSRS algoritmasıyla planlanır. Eski kayıtların otomatik olarak FSRS biçimine yükseltilir.
      </p>

      {card && (
        <>
          <label className="field">
            Kavram
            <select value={card.n} onChange={event => setCardId(event.target.value)}>
              {due.map(item => (
                <option key={item.n} value={item.n}>
                  {item.n} · {item.title}
                  {isFsrsCardDue(state.cardReviews?.[item.n], now) ? ' (Tekrar hazır)' : ''}
                </option>
              ))}
            </select>
          </label>
          <Card
            key={card.n}
            title={card.title}
            example={card.everyday}
            note={card.note}
            reviewState={state.cardReviews?.[card.n]}
            save={(front, back) =>
              update(old => ({ ...old, cardEdits: { ...old.cardEdits, [card.n]: { front, back } } }))
            }
            custom={state.cardEdits?.[card.n]}
            rate={rating =>
              update(old => ({
                ...old,
                cardReviews: {
                  ...old.cardReviews,
                  [card.n]: scheduleFsrsCard(old.cardReviews?.[card.n], rating, Date.now()),
                },
              }))
            }
          />
        </>
      )}
    </>
  );
}

function Card({
  title,
  example,
  note,
  custom,
  reviewState,
  save,
  rate,
}: {
  title: string;
  example: string;
  note: string;
  custom?: { front: string; back: string };
  reviewState?: CardReview;
  save: (front: string, back: string) => void;
  rate: (rating: FsrsRatingValue) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [editing, setEditing] = useState(false);
  const [front, setFront] = useState(custom?.front ?? title);
  const [back, setBack] = useState(custom?.back ?? note);
  const [message, setMessage] = useState('');

  const previews = previewFsrsRatings(reviewState, Date.now());

  const toneByRating: Record<FsrsRatingValue, string> = {
    1: 'border-[var(--bad)] text-[var(--bad)] hover:bg-[color-mix(in_srgb,var(--bad)_10%,var(--surface))]',
    2: 'border-[var(--amber)] text-[var(--amber)] hover:bg-[var(--amber-wash)]',
    3: 'border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--wash)]',
    4: 'border-[var(--good)] text-[var(--good)] hover:bg-[color-mix(in_srgb,var(--good)_10%,var(--surface))]',
  };

  return (
    <section className="experiment rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5" aria-label="Bilgi kartı">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="m-0 text-lg font-bold">{custom?.front ?? title}</h3>
        {reviewState?.fsrs && (
          <Badge variant="outline">
            Tekrar: {reviewState.fsrs.reps} · Zorluk: {reviewState.fsrs.difficulty.toFixed(1)}
          </Badge>
        )}
      </div>

      {flipped && (
        <div className="reading mb-4 rounded-lg border border-[var(--line)] bg-[var(--paper)] p-4">
          <p className="whitespace-pre-wrap">{custom?.back ?? note}</p>
          {example && <p className="mt-2 text-sm text-[var(--muted)]">{example}</p>}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="primary min-h-[44px] min-w-[44px]"
          aria-expanded={flipped}
          onClick={() => setFlipped(!flipped)}
        >
          {flipped ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
          {flipped ? 'Yanıtı gizle' : 'Yanıtı göster'}
        </button>

        <button
          type="button"
          className="text-action min-h-[44px]"
          aria-expanded={editing}
          onClick={() => setEditing(!editing)}
        >
          <Edit3 className="h-4 w-4" aria-hidden="true" />
          Kartı düzenle
        </button>
      </div>

      {flipped && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Hatırlama düzeyini seç (FSRS sonraki tekrar aralığı)
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="group" aria-label="FSRS değerlendirme butonları">
            {previews.map(item => (
              <button
                key={item.rating}
                type="button"
                className={`flex min-h-[48px] min-w-[44px] flex-col items-center justify-center rounded-lg border bg-[var(--surface)] px-3 py-2 text-center font-semibold transition-colors ${toneByRating[item.rating]}`}
                onClick={() => {
                  rate(item.rating);
                  setFlipped(false);
                  setMessage(`FSRS kaydedildi · Sonraki tekrar: ${item.intervalText}`);
                }}
              >
                <span className="text-sm">{item.label}</span>
                <span className="text-xs font-normal text-[var(--muted)]">{item.intervalText}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {message && (
        <p role="status" className="feedback good mt-3 flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {message}
        </p>
      )}

      {editing && (
        <form
          className="mt-4 border-t border-[var(--line)] pt-4"
          onSubmit={event => {
            event.preventDefault();
            if (!front.trim() || !back.trim()) return;
            save(front.trim(), back.trim());
            setEditing(false);
            setMessage('Kart içeriği güncellendi.');
          }}
        >
          <label className="field">
            Ön yüz
            <input required maxLength={160} value={front} onChange={event => setFront(event.target.value)} />
          </label>
          <label className="field">
            Arka yüz
            <textarea required maxLength={2000} value={back} onChange={event => setBack(event.target.value)} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button className="primary" type="submit">
              Kartı kaydet
            </button>
            <button type="button" className="secondary" onClick={() => setEditing(false)}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Vazgeç
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
