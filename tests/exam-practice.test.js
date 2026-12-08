import { test } from 'node:test';
import assert from 'node:assert/strict';
import { examPractice } from '../src/data/exam-practice.ts';

const reviewedKeys = {
  math: 'CDEABEDCEDACDBDE',
  ai: 'BCDEADEABCDEABCD',
  python: 'BCDEACEABCDEABCD',
  algorithms: 'BDCDAEADCABECBDC',
  structures: 'CADBCAEACBDEACBD',
};

test('reviewed vize-style questions keep their answer keys and span eight units per course', () => {
  assert.deepEqual(Object.keys(examPractice).sort(), Object.keys(reviewedKeys).sort());
  for (const [course, key] of Object.entries(reviewedKeys)) {
    const questions = examPractice[course];
    assert.ok(questions.length >= key.length, course);
    for (const unit of [1, 2, 3, 4, 5, 6, 7, 8]) {
      assert.ok(questions.filter(q => q.module.split('.')[0] === String(unit)).length >= 2, course + ': ' + unit);
    }
    for (const [i, answer] of [...key].entries()) {
      const id = 'sinav-ornek-' + String(i + 1).padStart(2, '0');
      const q = questions.find(question => question.id === id);
      assert.equal('ABCDE'[q?.correct], answer, course + ': ' + id);
    }
  }
});
