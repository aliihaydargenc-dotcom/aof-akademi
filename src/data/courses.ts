import { catalog } from './catalog';
import python from './python.json';
import structures from './structures.json';
import algorithms from './algorithms.json';
import math from './math.json';
import ai from './ai.json';
import { additionalQuestions } from './exercises';
import { examPractice } from './exam-practice';
import { FINAL_QUESTIONS_2026, NEW_FINAL_QUESTIONS } from './final-exams';
import type { Course, Question, Unit } from '../types';

function withAdditions(id: string, source: Unit[]): Unit[] {
  const exercises = additionalQuestions(id);
  const newFinal = NEW_FINAL_QUESTIONS[id] ?? [];
  const bank2026 = FINAL_QUESTIONS_2026[id] ?? [];
  const extras: Question[] = [...exercises, ...newFinal, ...bank2026];

  return source.map(unit => {
    const existingIds = new Set(unit.bank.map(q => q.id));
    const unitExtras = extras.filter(q => {
      if (existingIds.has(q.id)) return false;
      if (!unit.modules.some(m => m.n === q.module)) return false;
      existingIds.add(q.id);
      return true;
    });
    return {
      ...unit,
      bank: [...unit.bank, ...unitExtras],
    };
  });
}

export const units: Unit[] = withAdditions('python', python);

const content: Record<string, Unit[]> = {
  python: units,
  algorithms: withAdditions('algorithms', algorithms),
  structures: withAdditions('structures', structures),
  math: withAdditions('math', math),
  ai: withAdditions('ai', ai),
};

export const courses: Course[] = catalog.map(course => ({
  ...course,
  units: content[course.id],
  examPractice: examPractice[course.id],
}));
