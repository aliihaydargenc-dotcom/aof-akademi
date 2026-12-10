import type { Question } from './types';

/** Display-only permutation. Persist original option indices, never displayed indices. */
export function choiceOrder(question: Question, scope: string, locked = false): number[] {
  const order = question.opts.map((_, i) => i);
  // Exam snapshots already contain their locked permutation. Relative option
  // references must retain their original order.
  const relative = /(?:^|[^\p{L}\p{N}])(?:[a-e]\s*(?:şık(?:kı)?|seçeneği|ve\s+[a-e]\b)|(?:ilk|son|önceki|yukarıdaki|aşağıdaki)\s+(?:iki|üç|dört|tüm|bütün|[2-4])\s+(?:şık|seçenek))/u;
  if (locked || question.exercise || question.originalOptions || [question.q, ...question.opts, question.explanation, ...(question.wrongReasons ?? [])].some(text => relative.test(text.toLocaleLowerCase('tr')))) return order;
  let seed = 2166136261;
  for (const ch of `${scope}:${question.id}`) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
  // Stable across render, refresh and navigation; no mutation of source data.
  for (let i = order.length - 1; i > 0; i--) {
    seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
    const j = (seed >>> 0) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
