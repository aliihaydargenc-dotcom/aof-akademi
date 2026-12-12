import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../src/data/courses.ts';
import { getLessonGuide } from '../src/data/lesson-guides.ts';
import { buildPythonLoopTrace } from '../src/visuals/PythonVisuals.tsx';
import { computeGradientSteps, computeRiemannSum } from '../src/visuals/MathVisuals.tsx';
import { generateSortFrames } from '../src/visuals/AlgoStructVisuals.tsx';
import { computeClassificationMetrics } from '../src/visuals/AiVisuals.tsx';
import { finalReadiness, moduleWeaknesses, weakMiniExamIds } from '../src/readiness.ts';

const VALID_VISUALS = new Set([
  'matrix', 'determinant', 'probability', 'derivative', 'integral',
  'math-func', 'math-logic', 'math-vector',
  'python-data', 'python-copy', 'python-callstack', 'io-flow', 'if-loop', 'python-flow', 'python-oop',
  'algo-bigo', 'algo-sort', 'algo-search', 'algo-flowchart', 'algo-tree',
  'struct-linear', 'struct-hash', 'struct-graph',
  'dikw', 'ai-pipeline', 'ai-learning', 'ai-nn', 'ai-metrics', 'ai-fit',
]);

test('all 220 modules map to a valid interactive VisualKind', () => {
  let count = 0;
  for (const course of courses) {
    for (const unit of course.units ?? []) {
      for (const mod of unit.modules) {
        count++;
        const guide = getLessonGuide(course.id, mod.n);
        assert.ok(VALID_VISUALS.has(guide.visualKind), `Invalid visualKind for ${course.id}:${mod.n}: ${guide.visualKind}`);
      }
    }
  }
  assert.equal(count, 220);
});

test('Python while and for loop trace simulator matches exact mathematical sums and termination', () => {
  for (const mode of ['while', 'for']) {
    for (let n = 2; n <= 6; n++) {
      const { frames } = buildPythonLoopTrace(mode, n);
      const expectedSum = (n * (n + 1)) / 2;
      const last = frames[frames.length - 1];
      assert.equal(last.total, expectedSum, `${mode} n=${n}`);
      assert.equal(last.vars.cikti, String(expectedSum));
      assert.ok(frames.some(f => f.condition && f.condition.result === false), `${mode} must show False termination`);
    }
  }
});

test('Riemann sum converges to exact integral 8/3 and gradient descent reduces loss', () => {
  const r4 = computeRiemannSum(4);
  const r24 = computeRiemannSum(24);
  assert.ok(r24.error < r4.error, 'Higher n must reduce error');
  assert.ok(r24.error < 0.005, `Expected error < 0.005, got ${r24.error}`);

  const steps = computeGradientSteps(4, 0.1, 6);
  assert.equal(steps.length, 6);
  assert.equal(steps[0].w, 4);
  assert.equal(steps[0].loss, 16);
  for (let i = 1; i < steps.length; i++) {
    assert.ok(steps[i].loss < steps[i - 1].loss, 'Loss must strictly decrease');
  }
});

test('all 5 sorting simulations sort [6,3,5,1,4] into [1,3,4,5,6]', () => {
  for (const kind of ['bubble', 'selection', 'insertion', 'merge', 'quick']) {
    const frames = generateSortFrames(kind);
    const last = frames[frames.length - 1];
    assert.deepEqual(last.values, [1, 3, 4, 5, 6], `${kind} sort failed`);
    assert.ok(last.comparisons > 0, `${kind} must count comparisons`);
  }
});

test('AI classification metrics compute exact Accuracy, Precision, Recall and F1', () => {
  const m = computeClassificationMetrics(40, 10, 10, 40);
  assert.equal(m.accuracy, 0.8);
  assert.equal(m.precision, 0.8);
  assert.equal(m.recall, 0.8);
  assert.ok(Math.abs(m.f1 - 0.8) < 1e-9);
});

test('finalReadiness refuses to fabricate a score on insufficient data and detects weak modules on real data', () => {
  const pythonCourse = courses.find(c => c.id === 'python');
  const emptyState = {
    events: [],
    answers: {},
    wrong: {},
    flags: {},
    read: {},
    resume: {},
    theme: 'light',
    size: 18,
    exam: null,
    last: null,
  };
  const ins = finalReadiness(pythonCourse, emptyState);
  assert.equal(ins.status, 'insufficient');
  assert.equal(ins.score, null);

  const now = Date.now();
  const events = [];
  const modules = ['1.1', '2.1', '3.2', '4.1', '5.1', '6.3'];
  for (let i = 0; i < 18; i++) {
    const mod = modules[i % modules.length];
    const isWeak = mod === '3.2';
    events.push({
      id: `e${i}`,
      question: `q${i}`,
      concept: `python:${mod}`,
      correct: !isWeak,
      at: now - i * 1000,
      session: 's1',
      hints: 0,
      format: 'choice',
    });
  }
  const populated = { ...emptyState, events };
  const ready = finalReadiness(pythonCourse, populated);
  assert.notEqual(ready.status, 'insufficient');
  assert.ok(typeof ready.score === 'number' && ready.score > 0);

  const weak = moduleWeaknesses(pythonCourse, populated);
  assert.ok(weak.some(w => w.moduleId === '3.2' && w.repeatedWrong), 'Module 3.2 should be flagged as repeatedWrong');
  const miniIds = weakMiniExamIds(pythonCourse, populated, 10);
  assert.ok(miniIds.length > 0 && miniIds.length <= 10);
});
