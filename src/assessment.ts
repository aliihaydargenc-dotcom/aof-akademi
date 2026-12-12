import type { Exam, Question, Unit } from './types';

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

/* ============================================================================
 * AÖF Sınav Mekanikleri: 4 Yanlış 1 Doğru Net Hesabı, Final Hedef Hesaplayıcı,
 * Bilgi Eksiği (Boş) vs Yanlış Tahmin Analizi ve Karma Çalışma (Interleaving)
 * ============================================================================ */

export type AofNetScoreResult = {
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  net: number;
  penaltyLoss: number;
  score: number;
  passed35: boolean;
};

/**
 * AÖF 20 soru / 4 yanlış 1 doğru kuralına göre net ve 100 üzerinden puan hesabı.
 * net = correct - wrong * penalty (varsayılan penalty = 0.25)
 * score = Math.max(0, Number((net * (100 / total)).toFixed(2)))
 */
export function calculateAofNetScore(
  correct: number,
  wrong: number,
  total = 20,
  penalty = 0.25,
): AofNetScoreResult {
  const safeTotal = Math.max(1, total);
  const safeCorrect = Math.max(0, Math.min(safeTotal, correct));
  const safeWrong = Math.max(0, Math.min(safeTotal - safeCorrect, wrong));
  const blank = Math.max(0, safeTotal - safeCorrect - safeWrong);
  const penaltyLoss = Number((safeWrong * penalty).toFixed(2));
  const net = Number((safeCorrect - safeWrong * penalty).toFixed(2));
  const pointsPerQuestion = 100 / safeTotal;
  const score = Math.max(0, Number((net * pointsPerQuestion).toFixed(2)));
  return {
    correct: safeCorrect,
    wrong: safeWrong,
    blank,
    total: safeTotal,
    net,
    penaltyLoss,
    score,
    passed35: score >= 35,
  };
}

export type FinalTargetRow = {
  grade: 'DD' | 'CC' | 'BB' | 'AA';
  label: string;
  targetWeighted: number;
  requiredFinalScore: number;
  requiredNet: number;
  requiredCorrectNoWrong: number;
  floorApplied: boolean;
  reachable: boolean;
};

export const AOF_GRADE_TARGETS: Array<{ grade: FinalTargetRow['grade']; label: string; score: number }> = [
  { grade: 'DD', label: 'Geçme Tabanı (DD)', score: 35 },
  { grade: 'CC', label: 'Orta Düzey (CC)', score: 50 },
  { grade: 'BB', label: 'İyi Düzey (BB)', score: 70 },
  { grade: 'AA', label: 'Üstün Başarı (AA)', score: 84 },
];

/**
 * AÖF %30 Vize + %70 Final ağırlığı ve 35 puan Final alt sınırı kuralına göre
 * hedef harf notları için gereken minimum final puanı ve 20 soruluk sınavdaki net sayısı.
 */
export function calculateFinalTargets(midtermScore: number): FinalTargetRow[] {
  const midterm = Math.max(0, Math.min(100, Number.isFinite(midtermScore) ? midtermScore : 0));
  return AOF_GRADE_TARGETS.map(({ grade, label, score }) => {
    const rawNeeded = (score - 0.3 * midterm) / 0.7;
    const floorApplied = rawNeeded < 35;
    const requiredFinalScore = Number(Math.max(35, rawNeeded).toFixed(2));
    const reachable = requiredFinalScore <= 100;
    const requiredNet = Number((requiredFinalScore / 5).toFixed(2));
    const requiredCorrectNoWrong = Math.ceil(requiredNet);
    return {
      grade,
      label,
      targetWeighted: score,
      requiredFinalScore,
      requiredNet,
      requiredCorrectNoWrong,
      floorApplied,
      reachable,
    };
  });
}

export type ExamDiagnosticSummary = AofNetScoreResult & {
  knowledgeGapCount: number; // Bilinçli boş bırakılan sorular (bilgi eksiği)
  wrongGuessCount: number;   // Hatalı işaretleme (yanlış tahmin)
  byUnit: Array<{
    unit: number;
    correct: number;
    wrongGuess: number;
    knowledgeGap: number;
    total: number;
  }>;
};

export function analyzeExamDiagnostics(exam: Exam, all: Question[]): ExamDiagnosticSummary {
  const bank = new Map((exam.questions ?? all).map(q => [q.id, q]));
  const penalty = exam.config?.penalty ?? 0.25;
  let correct = 0;
  let wrong = 0;
  const unitMap = new Map<number, { unit: number; correct: number; wrongGuess: number; knowledgeGap: number; total: number }>();

  for (const id of exam.ids) {
    const q = bank.get(id);
    const unitNum = q ? Number(q.module.split('.')[0]) || 0 : 0;
    const bucket = unitMap.get(unitNum) ?? { unit: unitNum, correct: 0, wrongGuess: 0, knowledgeGap: 0, total: 0 };
    bucket.total++;
    const ans = exam.answers[id];
    if (ans === undefined || ans === '') {
      bucket.knowledgeGap++;
    } else if (q && evaluate(q, ans)) {
      correct++;
      bucket.correct++;
    } else {
      wrong++;
      bucket.wrongGuess++;
    }
    unitMap.set(unitNum, bucket);
  }

  const base = calculateAofNetScore(correct, wrong, exam.ids.length, penalty);
  return {
    ...base,
    knowledgeGapCount: base.blank,
    wrongGuessCount: base.wrong,
    byUnit: [...unitMap.values()].sort((a, b) => a.unit - b.unit),
  };
}

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

function shuffleWith<T>(items: T[], rand: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Karma Çalışma (Interleaved Practice):
 * Soruları tek bir ünitede bloklamak yerine seçili üniteler arasında dönüşümlü (round-robin)
 * olarak karıştırır ve ardışık aynı-ünite tekrarlarını en aza indirir.
 */
export function selectInterleavedQuestions(
  units: Unit[],
  selectedUnits: number[],
  count: number,
  seed = 20261212,
): Question[] {
  const rand = seededRandom(seed);
  const active = units
    .filter(u => selectedUnits.length === 0 || selectedUnits.includes(u.n))
    .map(u => ({
      unit: u.n,
      pool: shuffleWith(u.bank, rand),
    }))
    .filter(bucket => bucket.pool.length > 0);

  if (!active.length || count <= 0) return [];
  const orderedBuckets = shuffleWith(active, rand);
  const result: Question[] = [];
  const seen = new Set<string>();

  let round = 0;
  while (result.length < count && orderedBuckets.some(b => b.pool.length > 0)) {
    const startIdx = round % orderedBuckets.length;
    for (let offset = 0; offset < orderedBuckets.length && result.length < count; offset++) {
      const bucket = orderedBuckets[(startIdx + offset) % orderedBuckets.length];
      while (bucket.pool.length > 0) {
        const candidate = bucket.pool.pop()!;
        if (seen.has(candidate.id)) continue;
        seen.add(candidate.id);
        result.push(candidate);
        break;
      }
    }
    round++;
  }
  return result;
}
