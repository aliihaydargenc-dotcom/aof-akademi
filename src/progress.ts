import { initial, record, storageKey } from './model';
import type { Question, StudyState } from './types';

export const CONTENT_VERSION = 1;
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
};

export const questionMetadata = (course: string, question: Question) => ({
  id: course + ':' + question.id,
  type: 'choice' as const,
  difficulty: null,
  conceptIds: [conceptId(course, question.module)],
  sourceRef: course,
  contentVersion: CONTENT_VERSION,
  verification: course === 'math' && Number(question.module.split('.')[0]) >= 5
    ? 'supplementary' as const : 'structure-checked' as const,
});

export function logAnswer(
  state: StudyState,
  course: string,
  question: Question,
  answer: number,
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
      correct: question.correct === answer, version: CONTENT_VERSION,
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

export function decodeProgress(value: unknown, course: string): StudyState {
  if (!object(value) || (Object.hasOwn(value, 'schema') && value.schema !== 2)) throw new Error('Bilinmeyen kayıt sürümü.');
  const raw = value.schema === 2 ? value.state : value;
  if (!object(raw)) throw new Error('Geçersiz öğrenci kaydı.');
  const state = initial();
  const answer = (n: unknown) => integer(n) && n >= 0 && n < 5;
  const nonnegative = (n: unknown) => integer(n) && n >= 0;
  Object.assign(state, {
    answers: cleanMap(raw.answers, answer), wrong: cleanMap(raw.wrong, n => typeof n === 'boolean'),
    flags: cleanMap(raw.flags, n => typeof n === 'boolean'), read: cleanMap(raw.read, n => typeof n === 'boolean'),
    resume: cleanMap(raw.resume, nonnegative), theme: raw.theme === 'dark' ? 'dark' : 'light',
    size: integer(raw.size) ? Math.min(28, Math.max(14, raw.size)) : 18,
    resetAt: nonnegative(raw.resetAt) ? raw.resetAt : 0,
    events: Array.isArray(raw.events) ? raw.events.filter(event => isAttempt(event, course)) : [],
  });
  if (object(raw.last) && (raw.last.view === 'learn' || raw.last.view === 'test') &&
      integer(raw.last.unit) && raw.last.unit >= 1 && raw.last.unit <= 8 && integer(raw.last.index) && raw.last.index >= 0) {
    state.last = { view: raw.last.view, unit: raw.last.unit, index: raw.last.index };
  }
  if (object(raw.exam) && Array.isArray(raw.exam.ids) && raw.exam.ids.every(id => typeof id === 'string') &&
      typeof raw.exam.finished === 'boolean' && integer(raw.exam.index)) {
    state.exam = {
      session: typeof raw.exam.session === 'string' ? raw.exam.session : undefined,
      ids: raw.exam.ids, finished: raw.exam.finished, index: Math.max(0, Math.min(raw.exam.ids.length - 1, raw.exam.index)),
      answers: cleanMap(raw.exam.answers, answer) as Record<string, number>,
    };
  }
  return state;
}

function isAttempt(value: unknown, course: string): value is Attempt {
  return object(value) && value.course === course && typeof value.id === 'string' &&
    typeof value.question === 'string' && typeof value.session === 'string' &&
    typeof value.concept === 'string' && value.concept.startsWith(course + ':') &&
    integer(value.unit) && value.unit >= 1 && value.unit <= 8 && integer(value.at) && value.at >= 0 &&
    (value.first === true || value.first === false || value.first === null) &&
    (typeof value.answer === 'string' || integer(value.answer)) && typeof value.correct === 'boolean' &&
    (value.activeMs === null || (integer(value.activeMs) && value.activeMs >= 0)) &&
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
              : decodeProgress(raw ?? JSON.parse(legacy!), id);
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
        if (prior && typeof prior === 'object' && prior.schema !== 2) {
          transaction.abort();
          return;
        }
        const resetAt = Math.max(prior?.state?.resetAt ?? 0, state.resetAt ?? 0);
        if (resetAt > (state.resetAt ?? 0)) {
          transaction.abort();
          return;
        }
        const events = new Map<string, Attempt>();
        for (const entry of [...prior?.state?.events ?? [], ...state.events ?? []]) {
          if (entry.at >= resetAt && !events.has(entry.id)) events.set(entry.id, entry);
        }
        store.put(envelope({ ...state, events: [...events.values()] }), course);
      };
      transaction.oncomplete = () => resolve();
      transaction.onabort = () => reject(transaction.error ?? new Error('Kayıt işlemi iptal edildi.'));
    });
  } finally {
    db.close();
  }
}
