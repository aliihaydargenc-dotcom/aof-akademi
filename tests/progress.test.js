import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initial } from '../src/model.ts';
import { decodeProgress, logAnswer, preserveCompletedExam, summarize } from '../src/progress.ts';
import { readLocation, studyLocation } from '../src/navigation.ts';
import { courses } from '../src/data/courses.ts';

test('legacy records preserve answers, bookmarks, reading and exams without inventing events', () => {
  const legacy = { ...initial(), answers: { '1-1': 2 }, flags: { '1-1': true }, read: { '1.1': true },
    exam: { ids: ['1-2'], answers: { '1-2': 3 }, index: 0, finished: false } };
  const state = decodeProgress(legacy, 'python');
  assert.deepEqual(state.answers, legacy.answers);
  assert.deepEqual(state.flags, legacy.flags);
  assert.deepEqual(state.read, legacy.read);
  assert.deepEqual(state.exam.answers, legacy.exam.answers);
  assert.deepEqual(state.events, []);
  assert.deepEqual(decodeProgress({ schema: 2, state }, 'python'), state);
  assert.throws(() => decodeProgress({ schema: 99, state }, 'python'));
  assert.throws(() => decodeProgress('damaged', 'python'));
});

test('attempt log is idempotent and keeps wrong-to-right evidence', () => {
  const q = courses[0].units[0].bank[0];
  const detail = { id: 'first', session: 'test', mode: 'practice', at: 1, activeMs: null, hints: 0 };
  const wrong = logAnswer(initial(), 'python', q, (q.correct + 1) % 5, detail);
  assert.equal(logAnswer(wrong, 'python', q, q.correct, detail), wrong);
  const right = logAnswer(wrong, 'python', q, q.correct, { ...detail, id: 'repeat', at: 2 });
  assert.equal(right.wrong[q.id], undefined);
  assert.deepEqual(right.events.map(e => [e.first, e.correct]), [[true, false], [false, true]]);
  assert.equal(summarize(right.events).latest.correct, 1);
  assert.deepEqual(decodeProgress({ schema: 2, state: right }, 'algorithms').events, []);
});

test('deep link round trips and invalid unit uses course home', () => {
  const route = { view: 'learn', unit: 3, index: 2, dir: 1 };
  assert.deepEqual(readLocation(studyLocation('python', route).slice(1), courses).route, route);
  assert.equal(readLocation('?ders=math&ekran=learn&unite=99', courses).route.view, 'home');
  assert.equal(readLocation('?ders=math', courses).course, 'math');
});

test('completed legacy exam is preserved in history exactly once', () => {
  const exam = { ids: ['1-2'], answers: { '1-2': 3 }, index: 0, finished: true };
  const migrated = preserveCompletedExam(decodeProgress({ ...initial(), exam }, 'python'));
  assert.deepEqual(migrated.examHistory[0].answers, exam.answers);
  assert.equal(migrated.examHistory[0].startedAt, undefined);
  assert.equal(preserveCompletedExam(migrated), migrated);
  assert.deepEqual(preserveCompletedExam(decodeProgress({ schema: 2, state: migrated }, 'python')), migrated);
});
