import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as gamification from '../src/gamification.ts';

test('mini checks award XP once per course question and retain legacy XP', () => {
  const entries = new Map([['aof-duo-stats-v1', JSON.stringify({xp: 37, streak: 2, lastDay: gamification.todayKey()})]]);
  globalThis.window = {localStorage: {getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value)}};
  try {
    assert.equal(gamification.loadGamification().xp, 37);
    const first = gamification.awardMiniCheck('python', '1-2');
    assert.equal(first.awarded, true);
    assert.equal(first.stats.xp, 47);
    assert.equal(first.stats.streak, 2);
    assert.equal(first.stats.miniChecksPassed, 1);
    assert.equal(gamification.awardXp(5, 'lesson').xp, 52);
    const retry = gamification.awardMiniCheck('python', '1-2');
    assert.equal(retry.awarded, false);
    assert.equal(retry.stats.xp, 52);
    assert.equal(retry.stats.miniChecksPassed, 1);
    assert.equal(gamification.awardMiniCheck('math', '1-2').stats.xp, 62);
  } finally {
    delete globalThis.window;
  }
});
