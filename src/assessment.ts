import type { Question } from './types';

export type Answer = number | string;
export type Exercise =
  | { type: 'short' | 'output' | 'debug' | 'graph'; accepted: string[] }
  | { type: 'number'; expected: number; tolerance: number }
  | { type: 'match' | 'order'; items: string[]; expected: string[] };

export const questionFormats = {
  choice: 'Çoktan seçmeli', short: 'Kısa yanıt', output: 'Çıktı tahmini',
  debug: 'Hata ayıklama', graph: 'Grafik yorumlama', number: 'Sayısal yanıt',
  match: 'Eşleştirme', order: 'Sıralama',
};

export type QuestionFormat = keyof typeof questionFormats;
export const questionFormat = (question: Question): QuestionFormat => question.exercise?.type ?? 'choice';

export function difficulty(question: Question) {
  const type = question.exercise?.type;
  if (!type) return 'unknown' as const;
  return type === 'short' || type === 'match' ? 'foundation' as const : 'applied' as const;
}

export const normalizeAnswer = (value: string) =>
  value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('tr');

export function parseNumber(raw: string) {
  const value = raw.trim();
  if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(value)) return NaN;
  return Number(value.replace(',', '.'));
}

function expectedList(answer: string) {
  return answer.split('|').map(normalizeAnswer);
}

export function evaluate(question: Question, answer: Answer | undefined) {
  if (answer === undefined || answer === '') return false;
  const task = question.exercise;
  if (!task) return answer === question.correct;
  if (typeof answer !== 'string') return false;
  switch (task.type) {
    case 'number': {
      const numeric = parseNumber(answer);
      return Number.isFinite(numeric) && Math.abs(numeric - task.expected) <= task.tolerance;
    }
    case 'order':
    case 'match': {
      const actual = expectedList(answer);
      return actual.length === task.expected.length && task.expected.every((item, i) => normalizeAnswer(item) === actual[i]);
    }
    default:
      return task.accepted.some(value => normalizeAnswer(value) === normalizeAnswer(answer));
  }
}

export function sampleAnswer(question: Question): Answer {
  const task = question.exercise;
  if (!task) return question.correct;
  if ('expected' in task) return Array.isArray(task.expected) ? task.expected.join('|') : String(task.expected);
  return task.accepted[0];
}

export function validExercise(task: unknown): task is Exercise {
  if (!task || typeof task !== 'object') return false;
  const data = task as Record<string, unknown>;
  const strings = (items: unknown) => Array.isArray(items) && items.length > 0 &&
    items.length <= 20 && items.every(item => typeof item === 'string' && item.length > 0 && item.length <= 200);
  switch (data.type) {
    case 'number': return typeof data.expected === 'number' && Number.isFinite(data.expected) &&
      typeof data.tolerance === 'number' && Number.isFinite(data.tolerance) && data.tolerance > 0;
    case 'order':
    case 'match': return strings(data.items) && strings(data.expected);
    case 'short':
    case 'output':
    case 'debug':
    case 'graph': return strings(data.accepted);
    default: return false;
  }
}
