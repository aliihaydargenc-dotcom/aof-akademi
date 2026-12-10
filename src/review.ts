import { questionFormat, questionFormats, type QuestionFormat } from './assessment';
import type { Attempt } from './progress';
import type { Course, Question, StudyState } from './types';

export const DAY = 86_400_000;
export const REVIEW_DAYS = [1, 3, 7, 14, 30];
export const MASTERY = { unique: 3, sessions: 2, firstRate: 0.75 };
export type CardReview = { at: number; level: number; remembered: boolean };
export type CardEdit = { front: string; back: string };

export function dayOf(at: number) {
  return Math.floor(at / DAY);
}

export function lastReview(attempts: Attempt[]) {
  const daily = new Map<number, Attempt>();
  let level = 0;
  let due = 0;
  for (const attempt of attempts.slice().sort((a, b) => a.at - b.at)) {
    const day = dayOf(attempt.at);
    const previous = daily.get(day);
    if (!previous || !attempt.correct || attempt.hints > 0) daily.set(day, attempt);
  }
  for (const [day, attempt] of daily) {
    if (!attempt.correct || attempt.hints > 0) {
      level = 0;
      due = day + 1;
    } else if (!due || day >= due) {
      due = day + REVIEW_DAYS[level];
      level = Math.min(level + 1, REVIEW_DAYS.length - 1);
    }
  }
  return due;
}

export function conceptStatus(attempts: Attempt[], now: number, rule = MASTERY) {
  if (!attempts.length) return 'Başlanmadı';
  const latest = attempts.reduce((last, item) => item.at >= last.at ? item : last);
  if (!latest.correct || latest.hints || lastReview(attempts) <= dayOf(now)) return 'Tekrar gerekli';
  const first = attempts.filter(attempt => attempt.first === true);
  const unassisted = first.filter(attempt => attempt.correct && !attempt.hints);
  return new Set(unassisted.map(attempt => attempt.question)).size >= rule.unique &&
    new Set(unassisted.map(attempt => attempt.session)).size >= rule.sessions &&
    unassisted.length / first.length >= rule.firstRate ? 'Öğrenildi' : 'Çalışılıyor';
}

export function masteryByFormat(course: Course, events: Attempt[], now: number) {
  const bank = new Map((course.units ?? []).flatMap(unit => unit.bank)
    .map(question => [question.id, questionFormat(question)]));
  const formats = new Set(bank.values());
  const attempts = new Map<QuestionFormat, Attempt[]>();
  for (const event of events) {
    if (event.course !== course.id) continue;
    const kind = event.kind;
    const format = typeof kind === 'string' && Object.hasOwn(questionFormats, kind) ? kind as QuestionFormat : bank.get(event.question);
    if (!format) continue;
    formats.add(format);
    const entries = attempts.get(format) ?? [];
    entries.push(event);
    attempts.set(format, entries);
  }
  return (Object.keys(questionFormats) as QuestionFormat[]).filter(format => formats.has(format)).map(format => {
    const entries = attempts.get(format) ?? [];
    // Concurrent tabs may both record a first answer for the same question.
    const first = new Set<string>();
    const evidence = entries.slice().sort((a, b) => a.at - b.at || a.id.localeCompare(b.id)).map(event => {
      if (event.first !== true) return event;
      if (first.has(event.question)) return { ...event, first: false };
      first.add(event.question);
      return event;
    });
    const correct = evidence.filter(event => event.first === true && event.correct && !event.hints);
    return { format, status: conceptStatus(evidence, now), correct: correct.length, total: first.size,
      sessions: new Set(correct.map(event => event.session)).size };
  });
}

export function planReview(course: Course, state: StudyState, unit: number, limit: number, now: number) {
  const all = (course.units ?? []).filter(item => !unit || item.n === unit).flatMap(item => item.bank);
  const grouped = new Map<string, Attempt[]>();
  for (const entry of state.events ?? []) {
    if (entry.course !== course.id || (unit && entry.unit !== unit)) continue;
    const list = grouped.get(entry.question) ?? [];
    list.push(entry);
    grouped.set(entry.question, list);
  }
  const ranked = all.map(question => {
    const attempts = grouped.get(question.id) ?? [];
    const due = lastReview(attempts);
    const late = due && due <= dayOf(now);
    const wrong = !!state.wrong[question.id];
    const newQuestion = !Object.hasOwn(state.answers, question.id);
    return { question, rank: late ? 0 : wrong ? 1 : newQuestion ? 2 : 3, reason:
      late ? 'Tekrar tarihi geldi' : wrong ? 'Önceki yanıt yanlış' : newQuestion ? 'Henüz yanıtlanmadı' : 'Kavramı yeniden uygula' };
  }).sort((a, b) => a.rank - b.rank);
  const prioritized: typeof ranked = [];
  const staged = new Set<string>();
  for (const rank of [0, 1, 2, 3]) {
    for (const entry of ranked) {
      if (entry.rank !== rank || staged.has(entry.question.module)) continue;
      prioritized.push(entry);
      staged.add(entry.question.module);
    }
  }
  const picked = new Set(prioritized.map(entry => entry.question.id));
  return [...prioritized, ...ranked.filter(entry => !picked.has(entry.question.id))].slice(0, limit);
}

export function updateCard(previous: CardReview | undefined, remembered: boolean, now: number): CardReview {
  if (previous && dayOf(previous.at) >= dayOf(now)) return previous;
  return { at: now, remembered, level: remembered ? Math.min((previous?.level ?? -1) + 1, 4) : 0 };
}

export const cardDue = (review?: CardReview) => review ? dayOf(review.at) + REVIEW_DAYS[review.level] : 0;

export function hintFor(course: Course, question: Question) {
  if (question.hint) return question.hint;
  const module = course.units?.flatMap(unit => unit.modules).find(item => item.n === question.module);
  return module ? 'İlgili kavram: ' + module.title + '. Girdiyle beklenen sonuç arasındaki ilişkiyi düşün.' : '';
}
