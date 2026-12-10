'use client';

export interface GamificationStats {
  xp: number;
  streak: number;
  lastDay: string;
  lessonsCompleted: number;
  miniChecksPassed: number;
  rewardedMiniChecks: string[];
}

const STORAGE_KEY = 'aof-duo-stats-v1';

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

// Keep server and client initial markup identical; load browser data after mounting.
export const emptyGamification = (): GamificationStats => ({
  xp: 0, streak: 1, lastDay: '', lessonsCompleted: 0, miniChecksPassed: 0, rewardedMiniChecks: [],
});

export function loadGamification(): GamificationStats {
  const today = todayKey();
  if (typeof window === 'undefined') {
    return { ...emptyGamification(), lastDay: today };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...emptyGamification(), lastDay: today };
    }
    const parsed = JSON.parse(raw) as Partial<GamificationStats>;
    const lastDay = typeof parsed.lastDay === 'string' ? parsed.lastDay : today;
    const rawStreak = typeof parsed.streak === 'number' && parsed.streak > 0 ? parsed.streak : 1;
    // Reset streak to 1 only if more than 1 day passed without activity
    const activeStreak =
      lastDay === today || lastDay === yesterdayKey() ? rawStreak : 1;
    return {
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
      streak: activeStreak,
      lastDay,
      lessonsCompleted: typeof parsed.lessonsCompleted === 'number' ? parsed.lessonsCompleted : 0,
      miniChecksPassed: typeof parsed.miniChecksPassed === 'number' ? parsed.miniChecksPassed : 0,
      rewardedMiniChecks: Array.isArray(parsed.rewardedMiniChecks)
        ? parsed.rewardedMiniChecks.filter(key => typeof key === 'string') : [],
    };
  } catch {
    return { ...emptyGamification(), lastDay: today };
  }
}

export function saveGamification(stats: GamificationStats): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

function applyAward(current: GamificationStats, amount: number, kind: 'practice' | 'lesson' | 'miniCheck', key?: string): GamificationStats {
  const today = todayKey();
  const nextStreak =
    current.lastDay === today
      ? current.streak
      : current.lastDay === yesterdayKey()
        ? current.streak + 1
        : 1;
  const next: GamificationStats = {
    xp: current.xp + Math.max(0, amount),
    streak: nextStreak,
    lastDay: today,
    lessonsCompleted: current.lessonsCompleted + (kind === 'lesson' ? 1 : 0),
    miniChecksPassed: current.miniChecksPassed + (kind === 'miniCheck' ? 1 : 0),
    rewardedMiniChecks: key ? [...current.rewardedMiniChecks, key] : current.rewardedMiniChecks,
  };
  saveGamification(next);
  return next;
}

export function awardXp(amount: number, kind: 'practice' | 'lesson' = 'practice'): GamificationStats {
  return applyAward(loadGamification(), amount, kind);
}

export function awardMiniCheck(courseId: string, questionId: string): {stats: GamificationStats; awarded: boolean} {
  const current = loadGamification();
  const key = JSON.stringify([courseId, questionId]);
  if (current.rewardedMiniChecks.includes(key)) return { stats: current, awarded: false };
  return { stats: applyAward(current, 10, 'miniCheck', key), awarded: true };
}

const LEVEL_TITLES = [
  'Yeni Başlayan',
  'Meraklı Kaşif',
  'Kod Çırağı',
  'Algoritma Yolcusu',
  'Veri Ustası',
  'Yapay Zekâ Mimarı',
];

export function getLevelInfo(xp: number) {
  const perLevel = 150;
  const level = Math.floor(xp / perLevel) + 1;
  const currentLevelXp = xp % perLevel;
  const progressPct = Math.round((currentLevelXp / perLevel) * 100);
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  return {
    level,
    title,
    currentLevelXp,
    perLevel,
    progressPct,
    remainingXp: perLevel - currentLevelXp,
  };
}
