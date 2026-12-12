import { createEmptyCard, fsrs, Rating, State, type Card as FsrsCard, type Grade } from 'ts-fsrs';
import { questionFormat, questionFormats, type QuestionFormat } from './assessment';
import type { Attempt } from './progress';
import type { Course, Question, StudyState } from './types';

export const DAY = 86_400_000;
export const REVIEW_DAYS = [1, 3, 7, 14, 30];
export const MASTERY = { unique: 3, sessions: 2, firstRate: 0.75 };

export type FsrsRatingValue = 1 | 2 | 3 | 4; // 1: Again, 2: Hard, 3: Good, 4: Easy

export type SerializedFsrsCard = {
  due: number;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: number;
};

export type CardReview = {
  at: number;
  level: number;
  remembered: boolean;
  rating?: FsrsRatingValue;
  fsrs?: SerializedFsrsCard;
};

export type CardEdit = { front: string; back: string };

const scheduler = fsrs({ enable_fuzz: false, enable_short_term: true });

export function dayOf(at: number) {
  return Math.floor(at / DAY);
}

export function serializeFsrsCard(card: FsrsCard): SerializedFsrsCard {
  return {
    due: card.due.getTime(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review ? card.last_review.getTime() : undefined,
  };
}

export function deserializeFsrsCard(raw: SerializedFsrsCard): FsrsCard {
  return {
    due: new Date(raw.due),
    stability: raw.stability,
    difficulty: raw.difficulty,
    elapsed_days: raw.elapsed_days,
    scheduled_days: raw.scheduled_days,
    learning_steps: raw.learning_steps ?? 0,
    reps: raw.reps,
    lapses: raw.lapses,
    state: raw.state as State,
    last_review: raw.last_review !== undefined ? new Date(raw.last_review) : undefined,
  };
}

/**
 * Eski localStorage kart kayıtlarını (at, level, remembered) geriye dönük uyumlu şekilde
 * geçerli bir ts-fsrs Card yapısına dönüştürür.
 */
export function migrateLegacyCard(review: CardReview | undefined, now: number): FsrsCard {
  if (!review) return createEmptyCard(new Date(now));
  if (review.fsrs && Number.isFinite(review.fsrs.due)) {
    return deserializeFsrsCard(review.fsrs);
  }
  const base = createEmptyCard(new Date(review.at));
  const intervalDays = REVIEW_DAYS[Math.max(0, Math.min(REVIEW_DAYS.length - 1, review.level))] ?? 1;
  return {
    ...base,
    due: new Date(review.at + intervalDays * DAY),
    stability: Math.max(1, intervalDays),
    difficulty: review.remembered ? 5 : 7,
    scheduled_days: intervalDays,
    reps: Math.max(1, review.level + 1),
    lapses: review.remembered ? 0 : 1,
    state: review.remembered ? State.Review : State.Relearning,
    last_review: new Date(review.at),
  };
}

export function formatIntervalTr(fromMs: number, toMs: number): string {
  const diffMin = Math.max(1, Math.round((toMs - fromMs) / 60_000));
  if (diffMin < 60) return `${diffMin} dk`;
  const diffHours = Math.round(diffMin / 60);
  if (diffHours < 24) return `${diffHours} sa`;
  const diffDays = Math.max(1, Math.round(diffMin / (60 * 24)));
  if (diffDays < 30) return `${diffDays} gün`;
  const diffMonths = Math.round(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths} ay`;
  const diffYears = Number((diffDays / 365).toFixed(1));
  return `${diffYears} yıl`;
}

export type FsrsRatingPreview = {
  rating: FsrsRatingValue;
  label: 'Tekrar' | 'Zor' | 'İyi' | 'Kolay';
  intervalText: string;
  dueAt: number;
};

const RATING_LABELS: Array<{ rating: FsrsRatingValue; grade: Grade; label: FsrsRatingPreview['label'] }> = [
  { rating: 1, grade: Rating.Again, label: 'Tekrar' },
  { rating: 2, grade: Rating.Hard, label: 'Zor' },
  { rating: 3, grade: Rating.Good, label: 'İyi' },
  { rating: 4, grade: Rating.Easy, label: 'Kolay' },
];

export function previewFsrsRatings(review: CardReview | undefined, now: number): FsrsRatingPreview[] {
  const card = migrateLegacyCard(review, now);
  const outcomes = scheduler.repeat(card, new Date(now));
  return RATING_LABELS.map(({ rating, grade, label }) => {
    const nextDue = outcomes[grade].card.due.getTime();
    return {
      rating,
      label,
      dueAt: nextDue,
      intervalText: formatIntervalTr(now, nextDue),
    };
  });
}

export function scheduleFsrsCard(
  previous: CardReview | undefined,
  rating: FsrsRatingValue,
  now: number,
): CardReview {
  const card = migrateLegacyCard(previous, now);
  const grade = (rating === 1 ? Rating.Again : rating === 2 ? Rating.Hard : rating === 3 ? Rating.Good : Rating.Easy) as Grade;
  const result = scheduler.next(card, new Date(now), grade);
  const remembered = rating !== 1;
  const level = remembered ? Math.min(4, Math.max(0, result.card.reps - 1)) : 0;
  return {
    at: now,
    remembered,
    level,
    rating,
    fsrs: serializeFsrsCard(result.card),
  };
}

export function isFsrsCardDue(review: CardReview | undefined, now: number): boolean {
  if (!review) return true;
  if (review.fsrs && Number.isFinite(review.fsrs.due)) {
    return review.fsrs.due <= now;
  }
  return cardDue(review) <= dayOf(now);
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
    const first = new Set<string>();
    const evidence = entries.slice().sort((a, b) => a.at - b.at || a.id.localeCompare(b.id)).map(event => {
      if (event.first !== true) return event;
      if (first.has(event.question)) return { ...event, first: false };
      first.add(event.question);
      return event;
    });
    const correct = evidence.filter(event => event.first === true && event.correct && !event.hints);
    return {
      format,
      status: conceptStatus(evidence, now),
      correct: correct.length,
      total: first.size,
      sessions: new Set(correct.map(event => event.session)).size,
    };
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
    return {
      question,
      rank: late ? 0 : wrong ? 1 : newQuestion ? 2 : 3,
      reason: late ? 'Tekrar tarihi geldi' : wrong ? 'Önceki yanıt yanlış' : newQuestion ? 'Henüz yanıtlanmadı' : 'Kavramı yeniden uygula',
    };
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
  return scheduleFsrsCard(previous, remembered ? 3 : 1, now);
}

export const cardDue = (review?: CardReview) => {
  if (!review) return 0;
  if (review.fsrs && Number.isFinite(review.fsrs.due)) return dayOf(review.fsrs.due);
  return dayOf(review.at) + REVIEW_DAYS[review.level];
};

export function hintFor(course: Course, question: Question) {
  if (question.hint) return question.hint;
  const module = course.units?.flatMap(unit => unit.modules).find(item => item.n === question.module);
  return module ? 'İlgili kavram: ' + module.title + '. Girdiyle beklenen sonuç arasındaki ilişkiyi düşün.' : '';
}
