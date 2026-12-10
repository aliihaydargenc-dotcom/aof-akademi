import { difficulty } from './assessment';
import { shuffle } from './model';
import type { Exam, Question, Unit } from './types';
import { CONTENT_VERSION } from './progress';

export type ExamProfile = 'midterm' | 'final' | 'mixed' | 'unit' | 'wrong';
export type ExamSettings = { profile: ExamProfile; units: number[]; count: number; minutes: number; penalty: number;
  difficulty?: 'all' | 'foundation' | 'applied';
  format?: 'balanced' | 'choice' | 'interactive';
  emphasis?: number;
};

export function randomFromSeed(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

export function createExam(units: Unit[], config: ExamSettings, wrong: Record<string, boolean>,
  seed: number, session: string, now: number): Exam {
  const random = randomFromSeed(seed);
  const decks = shuffle(units.filter(unit => config.units.includes(unit.n)), random).map(unit => ({
    weight: unit.n === config.emphasis ? 2 : 1,
    questions: shuffle(unit.bank.filter(q =>
      (config.profile !== 'wrong' || wrong[q.id]) &&
      (!config.difficulty || config.difficulty === 'all' || difficulty(q) === config.difficulty) &&
      (config.format !== 'choice' || !q.exercise) && (config.format !== 'interactive' || q.exercise)), random),
  }));
  const available = new Set(decks.flatMap(deck => deck.questions.map(question => question.id))).size;
  if (available < config.count) throw new Error('Bu kapsamda ' + available + ' benzersiz soru var. Soru sayısını azalt veya kapsamı genişlet.');
  const selected: Question[] = [];
  const seen = new Set<string>();
  while (selected.length < config.count && decks.some(deck => deck.questions.length)) {
    for (const deck of decks) {
      for (let pick = 0; pick < deck.weight && selected.length < config.count; pick++) {
        const choice = config.format === 'balanced'
          ? deck.questions.findIndex(q => Boolean(q.exercise) === (selected.length % 3 === 2)) : -1;
        const question = choice < 0 ? deck.questions.pop() : deck.questions.splice(choice, 1)[0];
        if (!question || seen.has(question.id)) continue;
        seen.add(question.id);
        selected.push(question);
      }
    }
  }
  if (selected.length !== config.count) throw new Error('Benzersiz soru sayısı bu deneme için yetersiz.');
  const questions = shuffle(selected, random).map(question => {
    if (question.exercise) return question;
    const order = shuffle(question.opts.map((_, index) => index), random);
    return { ...question, opts: order.map(index => question.opts[index]), correct: order.indexOf(question.correct),
      wrongReasons: question.wrongReasons ? order.map(index => question.wrongReasons![index]) : undefined,
      originalOptions: order };
  });
  return {
    session, ids: questions.map(q => q.id), questions, answers: {}, finished: false, index: 0, marked: {},
    seed, config, startedAt: now, deadline: config.minutes ? now + config.minutes * 60_000 : undefined, version: CONTENT_VERSION,
  };
}
