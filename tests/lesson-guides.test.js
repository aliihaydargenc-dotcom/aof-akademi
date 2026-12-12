import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../src/data/courses.ts';
import { getLessonGuide } from '../src/data/lesson-guides.ts';

test('every module across all five courses has a 3-step beginner guide and 2026 example, and examPractice includes 24 questions per course', () => {
  for (const course of courses) {
    assert.equal(course.examPractice?.length, 24, course.id);
    for (const unit of course.units ?? []) {
      const unitExam = (course.examPractice ?? []).filter(q => q.module.split('.')[0] === String(unit.n));
      assert.ok(unitExam.length >= (unit.n >= 5 ? 4 : 2), `${course.id} unit ${unit.n}`);
      for (const mod of unit.modules) {
        const guide = getLessonGuide(course.id, mod.n);
        assert.ok(guide.modernExample.trim().length > 20, `${course.id}:${mod.n}`);
        assert.equal(guide.steps.length, 3, `${course.id}:${mod.n}`);
        for (const step of guide.steps) {
          assert.ok(step.title.trim().length > 0 && step.detail.trim().length > 0);
        }
      }
    }
  }
});
