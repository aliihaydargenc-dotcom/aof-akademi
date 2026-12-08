import assert from 'node:assert/strict';
import { test } from 'node:test';
import { courses } from '../src/data/courses.ts';
import { conceptEdges, conceptNodes, validateConcepts } from '../src/concepts.ts';

test('concept graph covers the curriculum, crosses courses and has a valid prerequisite DAG', () => {
  const nodes = conceptNodes(courses);
  assert.equal(nodes.length, 220);
  assert.equal(new Set(nodes.map(node => node.id)).size, 220);
  assert.ok(nodes.every(node => node.objective && node.source));
  assert.ok(conceptEdges.some(edge => edge.from === 'math:4.4' && edge.to === 'ai:5.1'));
  assert.ok(validateConcepts(courses));
  assert.equal(validateConcepts(courses.slice(0, 1)), false);
});
