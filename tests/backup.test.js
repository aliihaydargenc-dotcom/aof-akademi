import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createArchive, mergeArchive, parseArchive } from '../src/backup.ts';
import { initial } from '../src/model.ts';
import { logAnswer } from '../src/progress.ts';
import { courses } from '../src/data/courses.ts';

test('backup round trip, idempotent import and explicit malformed input rejection', () => {
  const q = courses[0].units[0].bank[0];
  const python = logAnswer(initial(), 'python', q, q.correct, { id: 'A', mode: 'practice',
    at: 100, session: 'one', activeMs: null, hints: 0 });
  const archive = parseArchive(JSON.stringify(createArchive({ python }, 200)));
  const one = mergeArchive({}, archive).states;
  const two = mergeArchive(one, archive);
  assert.equal(two.states.python.events.length, 1);
  assert.equal(two.duplicates, 1);
  assert.equal(two.states.python.answers[q.id], q.correct);
  assert.equal(Object.keys(two.states).length, 5);
  assert.throws(() => parseArchive(JSON.stringify({ ...archive, schema: 99 })));
  assert.throws(() => parseArchive(JSON.stringify({ ...archive, courses: { math: { events: [python.events[0]] } } })));
  assert.deepEqual(parseArchive(JSON.stringify({ ...archive, schema: 1 })).courses.python.answers, python.answers);
});

test('reset tombstones prevent old history resurrection and active exam conflicts stay separate', () => {
  const old = { ...initial(), answers: { '1-1': 2 }, resetAt: 0, exam: { session: 'old', ids: ['1-1'], answers: {}, index: 0, finished: false } };
  const fresh = { ...initial(), resetAt: 50 };
  const reset = mergeArchive({ python: fresh }, createArchive({ python: old }));
  assert.deepEqual(reset.states.python.answers, {});
  const other = { ...initial(), exam: { ...old.exam, session: 'other' } };
  const archive = createArchive({ python: other });
  const result = mergeArchive({ python: old }, archive);
  assert.equal(result.states.python.exam.session, 'old');
  assert.equal(result.states.python.examDrafts[0].session, 'other');
  assert.equal(mergeArchive(result.states, archive).states.python.examDrafts.length, 1);
});
