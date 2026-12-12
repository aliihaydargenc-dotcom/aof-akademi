import assert from 'node:assert/strict';
import { test } from 'node:test';
import { courses } from '../src/data/courses.ts';
import {
  analyzeExamDiagnostics,
  calculateAofNetScore,
  calculateFinalTargets,
  selectInterleavedQuestions,
} from '../src/assessment.ts';
import {
  DAY,
  isFsrsCardDue,
  migrateLegacyCard,
  previewFsrsRatings,
  scheduleFsrsCard,
} from '../src/review.ts';
import { PARSONS_PROBLEMS, validateParsons2D } from '../src/data/parsons-problems.ts';

test('AÖF 4 yanlış 1 doğru net hesabı ve 0 tabanı doğru çalışır', () => {
  const res = calculateAofNetScore(16, 4, 20, 0.25);
  assert.equal(res.net, 15);
  assert.equal(res.penaltyLoss, 1);
  assert.equal(res.blank, 0);
  assert.equal(res.score, 75);
  assert.equal(res.passed35, true);

  const negative = calculateAofNetScore(0, 8, 20, 0.25);
  assert.equal(negative.net, -2);
  assert.equal(negative.score, 0);
  assert.equal(negative.passed35, false);
});

test('Final Hedef Hesaplayıcı %30 Vize + %70 Final ve 35 puan final alt sınırını uygular', () => {
  const highMidterm = calculateFinalTargets(90);
  const dd = highMidterm.find(r => r.grade === 'DD');
  assert.ok(dd);
  assert.equal(dd.requiredFinalScore, 35);
  assert.equal(dd.floorApplied, true);
  assert.equal(dd.requiredNet, 7);

  const mid = calculateFinalTargets(50);
  const cc = mid.find(r => r.grade === 'CC');
  assert.ok(cc);
  assert.equal(cc.requiredFinalScore, 50);
  assert.equal(cc.requiredNet, 10);
  assert.equal(cc.reachable, true);

  const lowMidterm = calculateFinalTargets(20);
  const aa = lowMidterm.find(r => r.grade === 'AA');
  assert.ok(aa);
  assert.equal(aa.reachable, false);
});

test('ts-fsrs v5 zamanlayıcı 4 değerlendirme için sıralı aralık üretir ve eski kayıtları taşır', () => {
  const now = Date.UTC(2026, 11, 12, 10, 0, 0);
  const previews = previewFsrsRatings(undefined, now);
  assert.equal(previews.length, 4);
  assert.deepEqual(
    previews.map(p => p.label),
    ['Tekrar', 'Zor', 'İyi', 'Kolay'],
  );
  assert.ok(previews[0].dueAt <= previews[1].dueAt);
  assert.ok(previews[1].dueAt <= previews[2].dueAt);
  assert.ok(previews[2].dueAt <= previews[3].dueAt);

  const legacy = { at: now - 10 * DAY, level: 2, remembered: true };
  const migrated = migrateLegacyCard(legacy, now);
  assert.ok(migrated.reps >= 1);
  assert.equal(isFsrsCardDue(legacy, now), true);

  const scheduled = scheduleFsrsCard(legacy, 3, now);
  assert.ok(scheduled.fsrs);
  assert.equal(scheduled.remembered, true);
  assert.ok(scheduled.fsrs.due > now);
  assert.equal(isFsrsCardDue(scheduled, now), false);
});

test('2D Parsons doğrulayıcısı satır sırası, girinti ve dikkat dağıtıcıyı denetler', () => {
  const pyProblem = PARSONS_PROBLEMS.find(p => p.id === 'py-even-sum');
  assert.ok(pyProblem);

  const correctPlaced = pyProblem.solutionOrder.map(id => {
    const def = pyProblem.lines.find(l => l.id === id);
    return { id, indent: def.expectedIndent };
  });
  const okRes = validateParsons2D(pyProblem, correctPlaced);
  assert.equal(okRes.passed, true);
  assert.equal(okRes.hasDistractor, false);

  const wrongIndent = correctPlaced.map((item, idx) => (idx === 4 ? { ...item, indent: 1 } : item));
  const indentRes = validateParsons2D(pyProblem, wrongIndent);
  assert.equal(indentRes.passed, false);

  const withDistractor = [...correctPlaced, { id: 'd1', indent: 2 }];
  const distRes = validateParsons2D(pyProblem, withDistractor);
  assert.equal(distRes.passed, false);
  assert.equal(distRes.hasDistractor, true);
});

test('Karma çalışma (interleaved practice) soruları üniteler arasında karıştırır', () => {
  const pythonCourse = courses.find(c => c.id === 'python');
  assert.ok(pythonCourse?.units);
  const picked = selectInterleavedQuestions(pythonCourse.units, [1, 2, 3, 4], 12, 42);
  assert.equal(picked.length, 12);
  const uniqueIds = new Set(picked.map(q => q.id));
  assert.equal(uniqueIds.size, 12);
  const representedUnits = new Set(picked.map(q => Number(q.module.split('.')[0])));
  assert.equal(representedUnits.size, 4);
});

test('Deneme tanısal analizi bilgi eksiği (boş) ile yanlış tahmini ayırır', () => {
  const pythonCourse = courses.find(c => c.id === 'python');
  const bank = pythonCourse.units[0].bank.slice(0, 4);
  const exam = {
    ids: bank.map(q => q.id),
    questions: bank,
    answers: {
      [bank[0].id]: bank[0].correct,              // Doğru
      [bank[1].id]: (bank[1].correct + 1) % 5,    // Yanlış tahmin
      // bank[2] boş -> Bilgi eksiği
      // bank[3] boş -> Bilgi eksiği
    },
    finished: true,
    index: 0,
    config: { profile: 'final', units: [1], count: 4, minutes: 30, penalty: 0.25 },
  };
  const diag = analyzeExamDiagnostics(exam, bank);
  assert.equal(diag.correct, 1);
  assert.equal(diag.wrongGuessCount, 1);
  assert.equal(diag.knowledgeGapCount, 2);
  assert.equal(diag.penaltyLoss, 0.25);
  assert.equal(diag.net, 0.75);
});
