import { catalog } from './catalog';
import python from './python.json';
import structures from './structures.json';
import algorithms from './algorithms.json';
import math from './math.json';
import ai from './ai.json';
import { additionalQuestions } from './exercises';
import { examPractice } from './exam-practice';
import type {Course,Unit} from '../types';
function withExercises(id: string, source: Unit[]) {
  const exercises = additionalQuestions(id);
  return source.map(unit => ({ ...unit,
    bank: [...unit.bank, ...exercises.filter(question => unit.modules.some(module => module.n === question.module))],
  }));
}
export const units:Unit[]=withExercises('python', python);
const content: Record<string, Unit[]> = { python: units,
  algorithms: withExercises('algorithms', algorithms),
  structures: withExercises('structures', structures),
  math: withExercises('math', math),
  ai: withExercises('ai', ai),
};
export const courses: Course[] = catalog.map(course => ({ ...course, units: content[course.id], examPractice: examPractice[course.id] }));
