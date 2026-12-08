import { difficulty, evaluate, questionFormat, validExercise, type Answer } from './assessment';
import type { Exam } from './types';
import { initial, record, storageKey } from './model';
import type { Question, StudyState } from './types';

export const CONTENT_VERSION = 2;
export const courseIds = ['python', 'algorithms', 'structures', 'math', 'ai'] as const;
export const conceptId = (course: string, module: string) => course + ':' + module;

export type Attempt = {
  id: string;
  course: string;
  unit: number;
  concept: string;
  question: string;
  session: string;
  mode: 'practice' | 'exam' | 'review';
  at: number;
  first: boolean | null;
  answer: number | string;
  correct: boolean;
  activeMs: number | null;
  hints: number;
  version: number;
  kind?: string;
  difficulty?: ReturnType<typeof difficulty>;
};

export const questionMetadata = (course: string, question: Question, learningObjective?: string) => ({
  id: course + ':' + question.id,
  type: questionFormat(question),
  difficulty: difficulty(question),
  learningObjective,
  hints: ['İlgili kavrama dön ve örnekteki işlemi yeni girdiye uygula.'],
  conceptIds: [conceptId(course, question.module)],
  sourceRef: course,
  contentVersion: CONTENT_VERSION,
  verification: course === 'math' && ['5.5', '6.5', '8.5'].includes(question.module)
    ? 'supplementary' as const : 'structure-checked' as const,
});

export function logAnswer(
  state: StudyState,
  course: string,
  question: Question,
  answer: Answer,
  detail: Pick<Attempt, 'id' | 'session' | 'mode' | 'at' | 'activeMs' | 'hints'>,
) {
  const events = state.events ?? [];
  if (events.some(event => event.id === detail.id)) return state;
  const prior = events.some(event => event.question === question.id);
  const first = prior ? false : Object.hasOwn(state.answers, question.id) ? null : true;
  return {
    ...record(state, question, answer),
    events: [...events, {
      ...detail, course, question: question.id, unit: Number(question.module.split('.')[0]),
      concept: conceptId(course, question.module), first, answer,
      correct: evaluate(question, answer), version: CONTENT_VERSION, kind: questionFormat(question),
      difficulty: difficulty(question),
    }],
  };
}

export function summarize(events: Attempt[]) {
  const latest = new Map(events.slice().sort((a, b) => a.at - b.at).map(event => [event.question, event]));
  const first = events.filter(event => event.first === true);
  const repeated = events.filter(event => event.first === false);
  return {
    total: events.length, unique: latest.size,
    first: { correct: first.filter(event => event.correct).length, total: first.length },
    latest: { correct: [...latest.values()].filter(event => event.correct).length, total: latest.size },
    repeat: { correct: repeated.filter(event => event.correct).length, total: repeated.length },
    concepts: new Set(events.map(event => event.concept)).size,
  };
}

const envelope = (state: StudyState) => ({ schema: 2, state });

function object(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
const integer = (value: unknown): value is number => Number.isInteger(value);
const cleanMap = (value: unknown, valid: (item: unknown) => boolean) =>
  Object.fromEntries(Object.entries(object(value) ? value : {}).filter(([key, item]) =>
    /^[\w.-]+$/.test(key) && !['__proto__', 'constructor', 'prototype'].includes(key) && valid(item)));

export const examSession = (exam: Exam) =>
  exam.session ?? 'legacy:' + JSON.stringify([exam.ids, exam.ids.map(id => exam.answers[id] ?? null)]);

export function preserveCompletedExam(state: StudyState) {
  const exam = state.exam;
  if (!exam?.finished) return state;
  const session = examSession(exam);
  const history = state.examHistory ?? [];
  if (history.some(item => item.session === session)) return state;
  return { ...state, examHistory: [...history, { ...exam, session }] };
}

export function decodeProgress(value: unknown, course: string): StudyState {
  if (!object(value) || (Object.hasOwn(value, 'schema') && value.schema !== 2)) throw new Error('Bilinmeyen kayıt sürümü.');
  const raw = value.schema === 2 ? value.state : value;
  if (!object(raw)) throw new Error('Geçersiz öğrenci kaydı.');
  const state = initial();
  const cardEdit = (n: unknown) => object(n) && typeof n.front === 'string' && n.front.length <= 160 &&
    typeof n.back === 'string' && n.back.length <= 2000;
  const cardReview = (n: unknown) => object(n) && integer(n.at) && n.at >= 0 &&
    integer(n.level) && n.level >= 0 && n.level < 5 && typeof n.remembered === 'boolean';
  const answer = validAnswer;
  const nonnegative = (n: unknown) => integer(n) && n >= 0;
  Object.assign(state, {
    answers: cleanMap(raw.answers, answer), wrong: cleanMap(raw.wrong, n => typeof n === 'boolean'),
    flags: cleanMap(raw.flags, n => typeof n === 'boolean'), read: cleanMap(raw.read, n => typeof n === 'boolean'),
    resume: cleanMap(raw.resume, nonnegative), theme: raw.theme === 'dark' ? 'dark' : 'light',
    size: integer(raw.size) ? Math.min(28, Math.max(14, raw.size)) : 18,
    reduceMotion: raw.reduceMotion === true,
    resetAt: nonnegative(raw.resetAt) ? raw.resetAt : 0,
    cardEdits: cleanMap(raw.cardEdits, cardEdit), cardReviews: cleanMap(raw.cardReviews, cardReview),
    events: Array.isArray(raw.events) ? raw.events.filter(event => isAttempt(event, course)) : [],
  });
  if (object(raw.last) && (raw.last.view === 'learn' || raw.last.view === 'test') &&
      integer(raw.last.unit) && raw.last.unit >= 1 && raw.last.unit <= 8 && integer(raw.last.index) && raw.last.index >= 0) {
    state.last = { view: raw.last.view, unit: raw.last.unit, index: raw.last.index };
  }
  state.exam = decodeExam(raw.exam);
  state.examHistory = Array.isArray(raw.examHistory) ? raw.examHistory.flatMap(value => {
    const exam = decodeExam(value);
    return exam?.finished ? [{ ...exam, session: examSession(exam) }] : [];
  }) : [];
  state.examDrafts = Array.isArray(raw.examDrafts) ? raw.examDrafts.flatMap(value => {
    const exam = decodeExam(value);
    return exam && !exam.finished ? [exam] : [];
  }) : [];
  return state;
}

const validAnswer = (value: unknown) =>
  (integer(value) && value >= 0 && value < 5) || (typeof value === 'string' && value.length <= 2000);

function isQuestion(value: unknown): value is Question {
  return object(value) && typeof value.id === 'string' && typeof value.q === 'string' && typeof value.kind === 'string' &&
    typeof value.module === 'string' && typeof value.explanation === 'string' &&
    Array.isArray(value.opts) && value.opts.every(item => typeof item === 'string') &&
    integer(value.correct) && (value.exercise === undefined || validExercise(value.exercise));
}

function decodeExam(value: unknown): Exam | null {
  if (!object(value) || !Array.isArray(value.ids) || value.ids.length > 200 ||
      !value.ids.every(id => typeof id === 'string') || typeof value.finished !== 'boolean' || !integer(value.index)) return null;
  const questions = Array.isArray(value.questions) && value.questions.every(isQuestion) ? value.questions : undefined;
  const config = object(value.config) && ['midterm', 'final', 'mixed', 'unit', 'wrong'].includes(String(value.config.profile)) &&
    Array.isArray(value.config.units) && value.config.units.every(integer) && integer(value.config.count) &&
    integer(value.config.minutes) && typeof value.config.penalty === 'number' && Number.isFinite(value.config.penalty)
    ? value.config as unknown as Exam['config'] : undefined;
  return {
    ids: value.ids, finished: value.finished, index: Math.max(0, Math.min(value.ids.length - 1, value.index)),
    answers: cleanMap(value.answers, validAnswer) as Record<string, Answer>, questions, config,
    marked: cleanMap(value.marked, item => typeof item === 'boolean') as Record<string, boolean>,
    timings: cleanMap(value.timings, item => integer(item) && item >= 0) as Record<string, number>,
    session: typeof value.session === 'string' ? value.session : undefined,
    startedAt: integer(value.startedAt) ? value.startedAt : undefined,
    deadline: integer(value.deadline) ? value.deadline : undefined,
    seed: integer(value.seed) ? value.seed : undefined,
    version: integer(value.version) ? value.version : undefined,
  };
}

function isAttempt(value: unknown, course: string): value is Attempt {
  return object(value) && value.course === course && typeof value.id === 'string' &&
    typeof value.question === 'string' && typeof value.session === 'string' &&
    typeof value.concept === 'string' && value.concept.startsWith(course + ':') &&
    integer(value.unit) && value.unit >= 1 && value.unit <= 8 && integer(value.at) && value.at >= 0 &&
    (value.first === true || value.first === false || value.first === null) &&
    (typeof value.answer === 'string' || integer(value.answer)) && typeof value.correct === 'boolean' &&
    (value.activeMs === null || (integer(value.activeMs) && value.activeMs >= 0)) &&
    (value.difficulty === undefined || ['unknown', 'foundation', 'applied'].includes(String(value.difficulty))) &&
    integer(value.hints) && value.hints >= 0 && integer(value.version) &&
    (value.mode === 'practice' || value.mode === 'exam' || value.mode === 'review');
}

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('aof-akademi-progress', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('courses');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Öğrenci veritabanı başka bir sekmede açık.'));
  });
}

export async function loadProgress(storage: Storage) {
  const db = await database();
  let damaged = false;
  const states: Record<string, StudyState> = Object.create(null);
  try {
    const transaction = db.transaction('courses', 'readwrite');
    const store = transaction.objectStore('courses');
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onabort = () => reject(transaction.error);
      for (const id of courseIds) {
        const request = store.get(id);
        request.onsuccess = () => {
          try {
            const raw = request.result;
            const legacy = raw === undefined ? storage.getItem(storageKey(id)) : null;
            states[id] = raw === undefined && legacy === null ? initial()
              : preserveCompletedExam(decodeProgress(raw ?? JSON.parse(legacy!), id));
            if (raw === undefined) store.put(envelope(states[id]), id);
          } catch {
            damaged = true;
            states[id] = initial();
          }
        };
      }
    });
    return { states, damaged };
  } finally {
    db.close();
  }
}

export async function persistProgress(course: string, state: StudyState) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction('courses', 'readwrite');
      const store = transaction.objectStore('courses');
      const request = store.get(course);
      request.onsuccess = () => {
        const prior = request.result;
        if (prior !== undefined && (!object(prior) || prior.schema !== 2 || !object(prior.state))) {
          transaction.abort();
          return;
        }
        const previous = prior === undefined ? initial() : preserveCompletedExam(decodeProgress(prior, course));
        const resetAt = Math.max(previous.resetAt ?? 0, state.resetAt ?? 0);
        if (resetAt > (state.resetAt ?? 0)) {
          transaction.abort();
          return;
        }
        const events = new Map<string, Attempt>();
        for (const entry of [...previous.events ?? [], ...state.events ?? []]) {
          if (entry.at >= resetAt && !events.has(entry.id)) events.set(entry.id, entry);
        }
        const history = new Map<string, Exam>();
        if ((previous.resetAt ?? 0) === resetAt) {
          for (const item of previous.examHistory ?? []) if (item.session) history.set(item.session, item);
        }
        for (const item of state.examHistory ?? []) if (item.session && !history.has(item.session)) history.set(item.session, item);
        const latest = [...events.values()].sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
        const answers = { ...state.answers };
        const wrong = { ...state.wrong };
        for (const event of latest) {
          answers[event.question] = event.answer;
          if (event.correct) delete wrong[event.question];
          else wrong[event.question] = true;
        }
        store.put(envelope({ ...state, answers, wrong, events: latest, examHistory: [...history.values()] }), course);
      };
      transaction.oncomplete = () => resolve();
      transaction.onabort = () => reject(transaction.error ?? new Error('Kayıt işlemi iptal edildi.'));
    });
  } finally {
    db.close();
  }
}

export async function replaceProgress(states: Record<string, StudyState>) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction('courses', 'readwrite');
      const store = transaction.objectStore('courses');
      for (const id of courseIds) if (states[id]) store.put(envelope(states[id]), id);
      transaction.oncomplete = () => resolve();
      transaction.onabort = () => reject(transaction.error ?? new Error('Aktarım işlemi iptal edildi.'));
    });
  } finally {
    db.close();
  }
}
