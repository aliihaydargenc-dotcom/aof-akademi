'use client';
import { useState } from 'react';
import { conceptEdges } from './concepts';
import { cardDue, conceptStatus, dayOf, planReview, updateCard } from './review';
import { moduleWeaknesses, weakMiniExamIds } from './readiness';
import type { Course, StudyState } from './types';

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
  const prior = upcoming?.rank !== undefined && upcoming.rank <= 1
    ? conceptEdges.find(edge =>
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
  const cardQueue = due.filter(item => cardDue(state.cardReviews?.[item.n]) <= dayOf(now));
  const weakTopics = moduleWeaknesses(course, state).slice(0, 4);
  const weakQuizIds = weakMiniExamIds(course, state, 10);

  return (
    <>
      <p className="eyebrow">{course.title}</p>
      <h1>Kişisel çalışma</h1>
      <div className="input-grid">
        <label className="field">
          Ünite
          <select value={unit} onChange={event => setUnit(Number(event.target.value))}>
            <option value={0}>Tüm üniteler</option>
            {course.units?.map(item => <option key={item.n} value={item.n}>{item.n}. {item.title}</option>)}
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
      <p className="reading">{plan.length} soru hazır. {plan[0]?.reason ?? 'Bu kapsamda soru bulunmuyor.'}</p>
      {plan.length < count && <p className="source-note">Seçilen kapsamda hedefe yetecek benzersiz soru yok.</p>}
      <div className="unit-actions">
        <button
          className="primary"
          disabled={!plan.length}
          onClick={() => start(plan.map(entry => entry.question.id), minutes)}
        >
          Oturumu başlat
        </button>
        {weakQuizIds.length > 0 && (
          <button
            className="secondary"
            onClick={() => start(weakQuizIds, 0)}
          >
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
                  <strong>{item.moduleId} · {item.title}</strong>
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
          <button className="text-action" onClick={() => openConcept(foundation.n)}>{foundation.title} örneğini aç</button>
        </aside>
      )}

      <h2 className="section-heading">Bilgi kartları</h2>
      <p className="source-note">{cardQueue.length} kart çalışmaya hazır. Tekrar aralıkları: 1, 3, 7, 14 ve 30 gün.</p>
      {card && (
        <>
          <label className="field">
            Kavram
            <select value={card.n} onChange={event => setCardId(event.target.value)}>
              {due.map(item => <option key={item.n} value={item.n}>{item.title}</option>)}
            </select>
          </label>
          <Card
            key={card.n}
            title={card.title}
            example={card.everyday}
            note={card.note}
            save={(front, back) => update(old => ({ ...old, cardEdits: { ...old.cardEdits, [card.n]: { front, back } } }))}
            custom={state.cardEdits?.[card.n]}
            review={remembered =>
              update(old => ({ ...old, cardReviews: { ...old.cardReviews, [card.n]: updateCard(old.cardReviews?.[card.n], remembered, Date.now()) } }))}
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
  save,
  review,
}: {
  title: string;
  example: string;
  note: string;
  custom?: { front: string; back: string };
  save: (front: string, back: string) => void;
  review: (remembered: boolean) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [editing, setEditing] = useState(false);
  const [front, setFront] = useState(custom?.front ?? title);
  const [back, setBack] = useState(custom?.back ?? note);
  const [message, setMessage] = useState('');
  return (
    <section className="experiment" aria-label="Bilgi kartı">
      <h3>{custom?.front ?? title}</h3>
      {flipped && <div className="reading"><p>{custom?.back ?? note}</p><p>{example}</p></div>}
      <div className="unit-actions">
        <button className="secondary" aria-expanded={flipped} onClick={() => setFlipped(!flipped)}>
          {flipped ? 'Yanıtı gizle' : 'Yanıtı göster'}
        </button>
        {flipped && [true, false].map(value => (
          <button
            className="secondary"
            key={String(value)}
            onClick={() => {
              review(value);
              setFlipped(false);
              setMessage('Bugünkü tekrar kaydedildi.');
            }}
          >
            {value ? 'Hatırladım' : 'Tekrar etmeliyim'}
          </button>
        ))}
        <button className="text-action" aria-expanded={editing} onClick={() => setEditing(!editing)}>
          Kartı düzenle
        </button>
      </div>
      {message && <p role="status" className="feedback">{message}</p>}
      {editing && (
        <form
          onSubmit={event => {
            event.preventDefault();
            if (!front.trim() || !back.trim()) return;
            save(front.trim(), back.trim());
            setEditing(false);
          }}
        >
          <label className="field">Ön yüz <input required maxLength={160} value={front} onChange={event => setFront(event.target.value)} /></label>
          <label className="field">Arka yüz <textarea required maxLength={2000} value={back} onChange={event => setBack(event.target.value)} /></label>
          <button className="primary" type="submit">Kartı kaydet</button>
        </form>
      )}
    </section>
  );
}
