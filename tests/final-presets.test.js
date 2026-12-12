import assert from 'node:assert/strict';
import { test } from 'node:test';
import { courses } from '../src/data/courses.ts';
import { FINAL_QUESTIONS_2026, NEW_FINAL_QUESTIONS, getFinalExamPresets } from '../src/data/final-exams.ts';
import { createArchive, mergeArchive, parseArchive } from '../src/backup.ts';
import { initial } from '../src/model.ts';
import { logAnswer } from '../src/progress.ts';

test('all 25 final presets have 20 strict 5-option MCQs, 100% course uniqueness, 6/9/5 difficulty, and full unit coverage', () => {
  assert.equal(courses.length, 5);
  let totalPresets = 0;

  for (const course of courses) {
    const presets = getFinalExamPresets(course);
    assert.equal(presets.length, 5, `${course.id} must have 5 final presets`);

    const courseUsedIds = new Set();
    const bankById = new Map((course.units ?? []).flatMap(u => u.bank).map(q => [q.id, q]));
    for (const q of course.examPractice ?? []) {
      if (!bankById.has(q.id)) bankById.set(q.id, q);
    }

    for (const preset of presets) {
      totalPresets++;
      assert.equal(preset.minutes, 30);
      assert.equal(preset.penalty, 0.25);
      assert.equal(preset.questions.length, 20, `${preset.id} must have 20 questions`);

      const diffCounts = { temel: 0, orta: 0, ileri: 0 };
      const unitSet = new Set();

      for (const q of preset.questions) {
        assert.equal(Boolean(q.exercise), false, `${preset.id} question ${q.id} must not be an exercise`);
        assert.equal(q.opts.length, 5, `${preset.id} question ${q.id} must have 5 options`);
        assert.equal(new Set(q.opts).size, 5, `${preset.id} question ${q.id} options must be unique`);
        assert.ok(q.correct >= 0 && q.correct <= 4);
        assert.ok(!courseUsedIds.has(q.id), `Duplicate question ${q.id} across presets in ${course.id}`);
        courseUsedIds.add(q.id);

        unitSet.add(Number(q.module.split('.')[0]));
        diffCounts[q.difficultyLevel]++;

        // Verify option + wrongReasons + originalOptions lockstep shuffling
        const orig = bankById.get(q.id);
        assert.ok(orig, `Question ${q.id} must exist in course bank/examPractice`);
        assert.ok(Array.isArray(q.originalOptions) && q.originalOptions.length === 5);
        assert.equal(q.opts[q.correct], orig.opts[orig.correct]);
        if (orig.wrongReasons) {
          assert.equal(q.wrongReasons?.length, 5);
          for (let i = 0; i < 5; i++) {
            assert.equal(q.wrongReasons[i], orig.wrongReasons[q.originalOptions[i]]);
          }
        }
      }

      assert.equal(unitSet.size, 8, `${preset.id} must cover all 8 units (covered: ${[...unitSet].join(',')})`);
      assert.deepEqual(diffCounts, { temel: 6, orta: 9, ileri: 5 }, `${preset.id} difficulty mismatch`);
    }

    assert.equal(courseUsedIds.size, 100, `${course.id} must use 100 unique questions across 5 presets`);
  }

  assert.equal(totalPresets, 25);
});

test('all 600 new questions and 25 fin-* questions are integrated into courses.ts unit banks and survive backup/restore', () => {
  for (const course of courses) {
    const bankIds = new Set((course.units ?? []).flatMap(u => u.bank).map(q => q.id));
    for (const q of FINAL_QUESTIONS_2026[course.id] ?? []) {
      assert.ok(bankIds.has(q.id), `Missing ${q.id} in ${course.id} unit bank`);
    }
    for (const q of NEW_FINAL_QUESTIONS[course.id] ?? []) {
      assert.ok(bankIds.has(q.id), `Missing ${q.id} in ${course.id} unit bank`);
    }
  }

  const pyCourse = courses.find(c => c.id === 'python');
  const qNew = pyCourse.units.flatMap(u => u.bank).find(q => q.id === 'fin26-py-5-01');
  assert.ok(qNew);
  const wrongChoice = (qNew.correct + 1) % 5;
  let pyState = logAnswer(initial(), 'python', qNew, wrongChoice, {
    id: 'evt-fin26', mode: 'practice', at: 1000, session: 's1', activeMs: 1200, hints: 0,
  });
  pyState = { ...pyState, wrong: { [qNew.id]: true }, flags: { 'fin-py-1': true } };
  const archive = parseArchive(JSON.stringify(createArchive({ python: pyState }, 2000)));
  const restored = mergeArchive({}, archive).states.python;
  assert.equal(restored.answers[qNew.id], wrongChoice);
  assert.equal(restored.wrong[qNew.id], true);
  assert.equal(restored.flags['fin-py-1'], true);
});
