import { evaluate, sampleAnswer, validExercise } from '../src/assessment';
import { labs } from '../src/labs';
import { courses } from '../src/data/courses';
import { questionMetadata } from '../src/progress';

const summary = [];
const errors: string[] = [];
let explanationKeys = 0;
const text = (value: string) => value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('tr');
for (const course of courses) {
  const units = course.units ?? [];
  const ids = new Set<string>();
  const prompts = new Set<string>();
  let supplementary = 0;
  for (const unit of units) {
    const practice = (course.examPractice ?? []).filter(q => q.module.split('.')[0] === String(unit.n));
    if (practice.length !== 2) errors.push(course.id + ':' + unit.n + ' · sınav benzeri soru sayısı');
    for (const q of [...unit.bank, ...practice]) {
      const meta = questionMetadata(course.id, q, unit.goal);
      if (ids.has(meta.id) || prompts.has(text(q.q)) || !q.q.trim() || !q.explanation.trim() ||
          (!q.exercise && q.opts.length !== 5) ||
          q.opts.some(option => !option?.trim()) || new Set(q.opts.map(text)).size !== q.opts.length ||
          (q.exercise ? !validExercise(q.exercise) || !evaluate(q, sampleAnswer(q)) :
            !Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.opts.length) ||
          !unit.modules.some(module => module.n === q.module)) errors.push(meta.id);
      const answerLabel = q.opts.find(option => q.explanation.startsWith(option + ': '));
      if (!q.exercise && answerLabel) {
        explanationKeys++;
        if (answerLabel !== q.opts[q.correct]) errors.push(meta.id + ' · açıklama ve doğru şık uyuşmuyor');
      }
      const task = q.exercise;
      if (task?.type === 'match' || task?.type === 'order') {
        const labels = task.items.map(text);
        const expected = task.expected.map(text);
        if (labels.length !== expected.length || new Set(labels).size !== labels.length ||
            new Set(expected).size !== expected.length ||
            (task.type === 'order' && expected.some(item => !labels.includes(item)))) {
          errors.push(meta.id + ' · eşleştirme veya sıralama seçenekleri geçersiz');
        }
      }
      ids.add(meta.id);
      prompts.add(text(q.q));
      if (meta.verification === 'supplementary') supplementary++;
    }
  }
  summary.push({ course: course.title, units: units.length, modules: units.flatMap(unit => unit.modules).length,
    questions: ids.size, examPractice: course.examPractice?.length ?? 0, additions: units.flatMap(unit => unit.bank).filter(q => q.exercise).length, supplementary,
    cards: units.flatMap(unit => unit.modules).length, labs: labs.filter(lab => lab.course === course.id).length, source: course.source });
}
console.log(JSON.stringify({ summary, explanationKeys, errors }, null, 2));
if (errors.length) process.exitCode = 1;
