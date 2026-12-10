import assert from 'node:assert/strict';
import { test } from 'node:test';
import { courses } from '../src/data/courses.ts';
import { createExam } from '../src/exams.ts';
import { examScore } from '../src/model.ts';
import { evaluate, sampleAnswer, validExercise } from '../src/assessment.ts';
import { decodeProgress } from '../src/progress.ts';

const course = courses[0];
const config = { profile: 'midterm', units: [1, 2, 3, 4], count: 20, minutes: 30, penalty: .25 };
test('configured exam samples twenty distinct questions, shuffles keys, freezes contents and round trips', () => {
  for (const units of [[1, 2, 3, 4], [5, 6, 7, 8]]) {
    const exam = createExam(course.units, { ...config, units }, {}, 567, 'session', 100);
    assert.equal(new Set(exam.ids).size, 20);
    assert.ok(exam.questions.every(q => units.includes(Number(q.module.split('.')[0]))));
    const originals = course.units.flatMap(unit => unit.bank);
    for (const q of exam.questions) {
      const original = originals.find(item => item.id === q.id);
      if (!q.exercise) assert.equal(q.opts[q.correct], original.opts[original.correct]);
      exam.answers[q.id] = sampleAnswer(q);
    }
    assert.equal(exam.deadline, 1_800_100);
    const restored = decodeProgress({ schema: 2, state: { exam } }, 'python').exam;
    assert.equal(restored.deadline, exam.deadline);
    assert.deepEqual(examScore(restored, []), { correct: 20, wrong: 0, blank: 0, total: 20 });
  }
  assert.throws(() => createExam(course.units, { ...config, profile: 'wrong' }, {}, 1, 'session', 0), /benzersiz/);
});

test('all courses add exactly forty distinct, gradeable original exercises', () => {
  const types = new Set();
  for (const course of courses) {
    const bank = course.units.flatMap(unit => unit.bank);
    const additions = bank.filter(question => question.exercise);
    assert.equal(additions.length, 40);
    assert.equal(bank.length, 405);
    assert.equal(new Set(bank.map(q => q.id)).size, 405);
    for (const q of additions) {
      assert.ok(validExercise(q.exercise));
      assert.ok(evaluate(q, sampleAnswer(q)));
      assert.ok(!evaluate(q, undefined));
      assert.ok(!evaluate(q, ''));
      types.add(q.exercise.type);
    }
  }
  assert.deepEqual([...types].sort(), ['debug', 'graph', 'match', 'number', 'order', 'output', 'short']);
});
test('numeric exercises allow decimal comma and reject blank or unrelated answers', () => {
  const question = { exercise: { type: 'number', expected: 2.5, tolerance: 0.01 } };
  assert.ok(evaluate(question, '2,50'));
  assert.ok(evaluate(question, '2.501'));
  assert.ok(!evaluate(question, '2.52'));
  assert.ok(!evaluate(question, '2.5 oz'));
});
