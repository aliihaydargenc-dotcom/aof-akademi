import { getLessonGuide, type VisualKind } from './data/lesson-guides';
import { summarize } from './progress';
import type { Course, StudyState } from './types';

export type ModuleWeakness = {
  moduleId: string;
  title: string;
  unit: number;
  total: number;
  correct: number;
  wrong: number;
  accuracy: number;
  repeatedWrong: boolean;
  visualKind: VisualKind;
};

export type ReadinessResult = {
  status: 'insufficient' | 'developing' | 'moderate' | 'strong';
  label: string;
  score: number | null;
  uniqueQuestions: number;
  coveredModules: number;
  totalModules: number;
  accuracy: number | null;
  completedExams: number;
  reason: string;
};

export const READINESS_MIN_QUESTIONS = 15;
export const READINESS_MIN_MODULES = 5;

export function moduleWeaknesses(course: Course, state: StudyState): ModuleWeakness[] {
  const modules = new Map<string, { title: string; unit: number }>();
  for (const unit of course.units ?? []) {
    for (const mod of unit.modules) {
      modules.set(mod.n, { title: mod.title, unit: unit.n });
    }
  }

  const stats = new Map<string, { total: number; correct: number; wrong: number; questionWrongs: Map<string, number> }>();
  for (const ev of state.events ?? []) {
    const parts = ev.concept.split(':');
    const modId = parts.length === 2 ? parts[1] : ev.concept;
    if (!modules.has(modId)) continue;
    const entry = stats.get(modId) ?? { total: 0, correct: 0, wrong: 0, questionWrongs: new Map() };
    entry.total++;
    if (ev.correct) entry.correct++;
    else {
      entry.wrong++;
      entry.questionWrongs.set(ev.question, (entry.questionWrongs.get(ev.question) ?? 0) + 1);
    }
    stats.set(modId, entry);
  }

  const weak: ModuleWeakness[] = [];
  for (const [modId, entry] of stats.entries()) {
    const accuracy = entry.total ? entry.correct / entry.total : 0;
    const repeatedWrong = [...entry.questionWrongs.values()].some(c => c >= 2) || entry.wrong >= 2;
    if (entry.wrong > 0 && (accuracy < 0.75 || repeatedWrong)) {
      const meta = modules.get(modId)!;
      weak.push({
        moduleId: modId,
        title: meta.title,
        unit: meta.unit,
        total: entry.total,
        correct: entry.correct,
        wrong: entry.wrong,
        accuracy,
        repeatedWrong,
        visualKind: getLessonGuide(course.id, modId).visualKind,
      });
    }
  }

  return weak.sort((a, b) => Number(b.repeatedWrong) - Number(a.repeatedWrong) || a.accuracy - b.accuracy || b.wrong - a.wrong);
}

export function weakMiniExamIds(course: Course, state: StudyState, maxCount = 10): string[] {
  const weakMods = new Set(moduleWeaknesses(course, state).map(w => w.moduleId));
  if (!weakMods.size) return [];
  const allQuestions = [
    ...(course.units ?? []).flatMap(u => u.bank),
    ...(course.examPractice ?? []),
  ];
  const prioritized = allQuestions.filter(q => weakMods.has(q.module));
  // Put previously wrong questions first
  prioritized.sort((a, b) => Number(!!state.wrong[b.id]) - Number(!!state.wrong[a.id]));
  const seen = new Set<string>();
  const result: string[] = [];
  for (const q of prioritized) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      result.push(q.id);
      if (result.length >= maxCount) break;
    }
  }
  return result;
}

export function finalReadiness(course: Course, state: StudyState): ReadinessResult {
  const events = state.events ?? [];
  const summary = summarize(events);
  const totalModules = (course.units ?? []).reduce((acc, u) => acc + u.modules.length, 0);
  const completedExams = (state.examHistory ?? []).length;

  if (summary.unique < READINESS_MIN_QUESTIONS || summary.concepts < READINESS_MIN_MODULES) {
    return {
      status: 'insufficient',
      label: 'Yeterli veri yok',
      score: null,
      uniqueQuestions: summary.unique,
      coveredModules: summary.concepts,
      totalModules,
      accuracy: summary.latest.total ? summary.latest.correct / summary.latest.total : null,
      completedExams,
      reason: `Güvenilir final hazırlık göstergesi için en az ${READINESS_MIN_QUESTIONS} benzersiz soru ve ${READINESS_MIN_MODULES} farklı konu yanıtlamalısın (şu an: ${summary.unique} soru, ${summary.concepts} konu).`,
    };
  }

  const latestAcc = summary.latest.total ? summary.latest.correct / summary.latest.total : 0;
  const coverage = totalModules ? Math.min(1, summary.concepts / totalModules) : 0;
  const examBonus = Math.min(1, completedExams / 3);
  const score = Math.round((latestAcc * 0.65 + coverage * 0.25 + examBonus * 0.1) * 100);

  if (score >= 78 && latestAcc >= 0.75) {
    return {
      status: 'strong',
      label: 'Güçlü hazırlık',
      score,
      uniqueQuestions: summary.unique,
      coveredModules: summary.concepts,
      totalModules,
      accuracy: latestAcc,
      completedExams,
      reason: 'Son yanıt başarısı ve konu kapsamı dengeli; karma denemelerle hızını koruyabilirsin.',
    };
  }
  if (score >= 55) {
    return {
      status: 'moderate',
      label: 'Gelişiyor',
      score,
      uniqueQuestions: summary.unique,
      coveredModules: summary.concepts,
      totalModules,
      accuracy: latestAcc,
      completedExams,
      reason: 'Temel oluşmuş; aşağıdaki zayıf konuların görsel anlatımını tekrar edip mini deneme çözmen faydalı olur.',
    };
  }
  return {
    status: 'developing',
    label: 'Başlangıç düzeyi',
    score,
    uniqueQuestions: summary.unique,
    coveredModules: summary.concepts,
    totalModules,
    accuracy: latestAcc,
    completedExams,
    reason: 'Henüz konu kapsamı veya doğruluk oranı düşük; önce zayıf konuların görsel özetlerini incele.',
  };
}
