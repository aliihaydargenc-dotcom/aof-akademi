import assert from 'node:assert/strict';
import { test } from 'node:test';
import { courses } from '../src/data/courses.ts';
import { initial } from '../src/model.ts';
import { DAY, conceptStatus, lastReview, planReview, updateCard } from '../src/review.ts';

const cause = { course: 'python', question: '1-1', unit: 1, session: 'A', at: DAY, correct: true, hints: 0, first: true };
test('review schedule preserves due dates across same day, missed days and wrong attempts', () => {
  assert.equal(lastReview([]), 0);
  assert.equal(lastReview([cause, { ...cause, at: DAY + 2 }]), 2);
  assert.equal(lastReview([cause, { ...cause, at: DAY * 2 }]), 5);
  assert.equal(lastReview([cause, { ...cause, at: DAY * 4, correct: false }]), 5);
  const review = updateCard(undefined, true, DAY);
  assert.equal(updateCard(review, true, DAY + 2), review);
});
test('mastery requires distinct questions and sessions', () => {
  assert.equal(conceptStatus([], DAY), 'Başlanmadı');
  assert.equal(conceptStatus([cause], DAY), 'Çalışılıyor');
  const entries = [cause, { ...cause, question: '1-2', session: 'B' }, { ...cause, question: '1-3' }];
  assert.equal(conceptStatus(entries, DAY), 'Öğrenildi');
  assert.equal(conceptStatus(entries, DAY * 2), 'Tekrar gerekli');
});
test('review plan is deterministic, course-scoped and respects unit filters', () => {
  const state = { ...initial(), events: [{ ...cause, correct: false }] };
  const course = courses[0];
  const first = planReview(course, state, 1, 5, DAY * 5);
  assert.deepEqual(first, planReview(course, state, 1, 5, DAY * 5));
  assert.equal(first[0].question.id, '1-1');
  assert.equal(first[0].reason, 'Tekrar tarihi geldi');
  assert.ok(planReview(course, state, 2, 15, DAY * 5).every(entry => entry.question.id.startsWith('2-')));
  assert.equal(planReview(courses[1], state, 1, 5, DAY * 5)[0].reason, 'Henüz yanıtlanmadı');
});

test('mastery measures each format using distinct, unassisted first answers', async () => {
  const { masteryByFormat } = await import('../src/review.ts');
  const { courses } = await import('../src/data/courses.ts');
  const course = courses[0];
  const now = Date.UTC(2026, 11, 8);
  const attempt = { course: 'python', at: now, first: true, correct: true, hints: 0, session: 'one' };
  const events = [
    { ...attempt, id: 'a', question: '1-1' },
    { ...attempt, id: 'b', question: '1-1', session: 'two' },
    { ...attempt, id: 'c', question: '1-2', hints: 1 },
    { ...attempt, id: 'd', question: '1-3', first: null },
    { ...attempt, id: 'e', question: '1-4', session: 'two' },
    { ...attempt, id: 'f', question: '1-5' },
    { ...attempt, id: 'g', question: 'old-output', kind: 'output' },
    { ...attempt, id: 'h', question: '1-6', course: 'ai' },
  ];
  const formats = masteryByFormat(course, events, now);
  assert.deepEqual(formats.find(row => row.format === 'choice'),
    { format: 'choice', status: 'Öğrenildi', correct: 3, total: 4, sessions: 2 });
  assert.deepEqual(formats.find(row => row.format === 'output'),
    { format: 'output', status: 'Çalışılıyor', correct: 1, total: 1, sessions: 1 });
  assert.equal(formats.find(row => row.format === 'number').status, 'Başlanmadı');
});
