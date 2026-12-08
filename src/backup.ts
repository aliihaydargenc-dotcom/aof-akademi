import { initial } from './model';
import { courseIds, decodeProgress } from './progress';
import type { Exam, StudyState } from './types';

export const archiveLimit = 25 * 1024 * 1024;
type States = Record<string, StudyState>;
export type Archive = { schema: 2; exportedAt: number; courses: States };

export function createArchive(states: States, now = Date.now()): Archive {
  return { schema: 2, exportedAt: now, courses: Object.fromEntries(courseIds.map(id => [id, states[id] ?? initial()])) };
}

function object(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export function parseArchive(source: string): Archive {
  if (new Blob([source]).size > archiveLimit) throw new Error('Yedek dosyası 25 MiB sınırını aşıyor.');
  const raw: unknown = JSON.parse(source);
  if (!object(raw) || (raw.schema !== 1 && raw.schema !== 2) || !object(raw.courses) ||
      typeof raw.exportedAt !== 'number' || !Number.isSafeInteger(raw.exportedAt) || raw.exportedAt < 0) {
    throw new Error('Dosya desteklenen bir AÖF Akademi yedeği değil.');
  }
  const input = raw.courses;
  const ids = new Set<string>(courseIds);
  if (!Object.keys(input).length || Object.keys(input).some(id => !ids.has(id))) throw new Error('Yedekte tanınmayan ders var.');
  const courses: States = Object.create(null);
  for (const id of courseIds) {
    if (!Object.hasOwn(input, id)) continue;
    const entry = input[id];
    if (!object(entry)) throw new Error('Geçersiz ders kaydı: ' + id);
    const state = decodeProgress({ schema: 2, state: entry }, id);
    for (const field of ['answers', 'wrong', 'flags', 'read', 'resume', 'cardEdits', 'cardReviews'] as const) {
      if (entry[field] !== undefined && (!object(entry[field]) ||
          Object.keys(entry[field]).length !== Object.keys(state[field] ?? {}).length)) {
        throw new Error('Geçersiz ' + field + ' kaydı: ' + id);
      }
    }
    for (const field of ['events', 'examHistory', 'examDrafts'] as const) {
      if (entry[field] !== undefined && (!Array.isArray(entry[field]) || entry[field].length !== (state[field]?.length ?? 0))) {
        throw new Error('Geçersiz ' + field + ' kaydı: ' + id);
      }
    }
    if (entry.exam && !state.exam) throw new Error('Geçersiz deneme kaydı: ' + id);
    courses[id] = state;
  }
  return { schema: 2, exportedAt: raw.exportedAt, courses };
}

const examKey = (exam: Exam) => exam.session ?? 'legacy:' + exam.ids.join('/') + ':' + JSON.stringify(exam.answers);
function combineExams(local: Exam[], incoming: Exam[]) {
  const exams = new Map(incoming.map(exam => [examKey(exam), exam]));
  for (const exam of local) exams.set(examKey(exam), exam);
  return [...exams.values()];
}

export function mergeArchive(local: States, incoming: Archive, replace = false) {
  let conflicts = 0, duplicates = 0;
  const states: States = { ...local };
  for (const id of courseIds) {
    const source = incoming.courses[id];
    if (!source) continue;
    const target = local[id] ?? initial();
    if (replace) { states[id] = source; continue; }
    const resetAt = Math.max(target.resetAt ?? 0, source.resetAt ?? 0);
    const targetReset = (target.resetAt ?? 0) < resetAt;
    const sourceReset = (source.resetAt ?? 0) < resetAt;
    const keep = targetReset ? initial() : target;
    const add = sourceReset ? initial() : source;
    const events = new Map<string, NonNullable<StudyState['events']>[number]>();
    for (const event of [...keep.events ?? [], ...add.events ?? []]) {
      if (event.at < resetAt) continue;
      const previous = events.get(event.id);
      if (previous) {
        if (JSON.stringify(previous) === JSON.stringify(event)) duplicates++;
        else conflicts++;
        continue;
      }
      events.set(event.id, event);
    }
    const records = [...events.values()].sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
    const answers = { ...add.answers, ...keep.answers };
    const wrong = { ...add.wrong, ...keep.wrong };
    for (const event of records) {
      answers[event.question] = event.answer;
      if (event.correct) delete wrong[event.question];
      else wrong[event.question] = true;
    }
    const history = combineExams(keep.examHistory ?? [], add.examHistory ?? []);
    const completed = new Set(history.map(examKey));
    const active = [keep.exam, add.exam].filter((exam): exam is Exam => exam !== null && !exam.finished && !completed.has(examKey(exam)));
    const primary = active[0] ?? keep.exam ?? add.exam;
    const candidates = [...keep.examDrafts ?? [], ...add.examDrafts ?? [], ...active.slice(1)];
    const drafts: Exam[] = [];
    const known = new Set(primary ? [JSON.stringify(primary)] : []);
    for (const candidate of candidates) {
      const signature = JSON.stringify(candidate);
      if (completed.has(examKey(candidate)) || known.has(signature)) continue;
      known.add(signature);
      drafts.push(candidate);
    }
    conflicts += drafts.length;
    const cardReviews = { ...add.cardReviews };
    for (const [key, review] of Object.entries(keep.cardReviews ?? {})) {
      if (!cardReviews[key] || review.at >= cardReviews[key].at) cardReviews[key] = review;
    }
    states[id] = { ...keep, answers, wrong, events: records, resetAt, exam: primary, examHistory: history, examDrafts: drafts,
      resume: { ...add.resume, ...keep.resume }, flags: { ...add.flags, ...keep.flags }, read: { ...add.read, ...keep.read },
      cardEdits: { ...add.cardEdits, ...keep.cardEdits }, cardReviews };
  }
  return { states, conflicts, duplicates };
}
