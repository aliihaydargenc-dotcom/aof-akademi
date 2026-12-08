import assert from 'node:assert/strict';
import { test } from 'node:test';
import { labs, simulate } from '../src/labs.ts';
import { courses } from '../src/data/courses.ts';

test('every lab has a concept and reacts deterministically to at least one changed input', () => {
  assert.equal(new Set(labs.map(lab => lab.id)).size, labs.length);
  for (const course of courses) {
    const entries = labs.filter(lab => lab.course === course.id);
    assert.ok(entries.length >= 4);
    for (const lab of entries) {
      assert.ok(course.units.some(unit => unit.modules.some(module => module.n === lab.module)));
      const inputs = lab.inputs.map(field => String(field[1]));
      const before = simulate(lab, inputs);
      assert.deepEqual(simulate(lab, inputs), before);
      assert.notDeepEqual(simulate(lab, [String(Number(inputs[0]) + 1), inputs[1]]), before, lab.id);
    }
  }
});

test('numeric, simulation and domain edge cases', () => {
  const run = (id, a, b) => simulate(labs.find(lab => lab.id === id), [a, b]);
  assert.equal(run('python:3.2', '3', '0').at(-1), 'Toplam: 6');
  assert.throws(() => run('math:3.4', '1', '8'), /Taban/);
  assert.throws(() => run('math:3.4', '2', '0'), /Taban/);
  assert.throws(() => run('ai:4.2', '2', '3'), /fazla/);
  assert.equal(run('structures:8.2', '1', '2').at(-1), 'Sıra: 1, 2, 4, 3, 5');
  assert.equal(run('structures:8.2', '1', '1').at(-1), 'Sıra: 1, 2, 3, 4, 5');
});
