import { courses } from '../src/data/courses';
import { questionMetadata } from '../src/progress';

const summary = [];
const errors: string[] = [];
const text = (value: string) => value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('tr');
for (const course of courses) {
  const units = course.units ?? [];
  const ids = new Set<string>();
  const prompts = new Set<string>();
  let supplementary = 0;
  for (const unit of units) {
    for (const q of unit.bank) {
      const meta = questionMetadata(course.id, q);
      if (ids.has(meta.id) || prompts.has(text(q.q)) || !q.q.trim() || !q.explanation.trim() ||
          q.opts.some(option => !option.trim()) || new Set(q.opts.map(text)).size !== q.opts.length ||
          !Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.opts.length ||
          !unit.modules.some(module => module.n === q.module)) errors.push(meta.id);
      ids.add(meta.id);
      prompts.add(text(q.q));
      if (meta.verification === 'supplementary') supplementary++;
    }
  }
  summary.push({ course: course.title, units: units.length, modules: units.flatMap(unit => unit.modules).length,
    questions: ids.size, supplementary, source: course.source });
}
console.log(JSON.stringify({ summary, errors }, null, 2));
if (errors.length) process.exitCode = 1;
