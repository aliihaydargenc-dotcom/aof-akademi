'use client';
import React, { useEffect, useRef, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  FileText,
  Flame,
  FlaskConical,
  Gamepad2,
  GitBranch,
  Home,
  Lightbulb,
  Map as MapIcon,
  Menu,
  Settings as SettingsIcon,
  Sigma,
  Star,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { PastExam } from './PastExam';
import { catalog } from './data/catalog';
import { SECOND_SEMESTER_ROADMAP } from './data/aof-curriculum';
import { loadLabs } from './loadLabs';
import { useCourses } from './useCourses';
import { hasConceptVisual } from './visual-catalog';
import {
  analyzeExamDiagnostics,
  evaluate,
  sampleAnswer,
  selectInterleavedQuestions,
  type Answer,
} from './assessment';
import { createExam, type ExamSettings } from './exams';
import { ExamSetup, ExamPalette } from './ExamSetup';
import { Exercise } from './Exercise';
import { choiceOrder } from './choice-order';
import { hintFor, dayOf, lastReview, scheduleFsrsCard } from './review';
import { Analysis } from './Analysis';
import { loadProgress, logAnswer, persistProgress, replaceProgress } from './progress';
import { readLocation, studyLocation } from './navigation';
import { getLessonGuide } from './data/lesson-guides';
import { DuoPractice } from './DuoPractice';
import { LessonReader } from './LessonReader';
import { awardMiniCheck, awardXp, emptyGamification, getLevelInfo, loadGamification, type GamificationStats } from './gamification';
import { getFinalExamPresets } from './data/final-exams';
import { SOURCE_REGISTRY, sourcesForCourse } from './data/source-registry';
import { GuideVisual } from './GuideVisuals';
import type { FinalExamPreset, Module, Page, Route, StudyState, Unit, View } from './types';
import { initial, lessonPages, quizPages, examScore, updateCourseState } from './model';
import { Badge } from './components/ui/badge';

const Settings = dynamic(() => import('./Settings').then(mod => mod.Settings));
const ConceptMap = dynamic(() => import('./ConceptMap').then(mod => mod.ConceptMap));
const Review = dynamic(() => import('./Review').then(mod => mod.Review));
const Labs = dynamic(() => loadLabs().then(mod => mod.Labs), { loading: () => <p role="status">Laboratuvar yükleniyor…</p> });
const StudyVisual = dynamic(() => import('./StudyVisual').then(mod => mod.StudyVisual));
const ConceptVisual = dynamic(() => import('./ConceptVisual').then(mod => mod.ConceptVisual));
const FeynmanStudio = dynamic(() => import('./components/FeynmanStudio').then(mod => mod.FeynmanStudio));
const Parsons2D = dynamic(() => import('./components/Parsons2D').then(mod => mod.Parsons2D));
const DataStructureFlowLab = dynamic(() => import('./components/DataStructureFlowLab').then(mod => mod.DataStructureFlowLab));
const MathFormulaLab = dynamic(() => import('./components/MathFormulaLab').then(mod => mod.MathFormulaLab));
const PythonPlayground = dynamic(() => import('./components/PythonPlayground').then(mod => mod.PythonPlayground));

const EMPTY: Unit[] = [];
const letters = 'ABCDE';

function Icon({ name }: { name: 'left' | 'right' | 'home' | 'menu' | 'close' | 'book' | 'star' }) {
  const cls = 'h-[20px] w-[20px]';
  switch (name) {
    case 'left': return <ChevronLeft className={cls} aria-hidden="true" />;
    case 'right': return <ChevronRight className={cls} aria-hidden="true" />;
    case 'home': return <Home className={cls} aria-hidden="true" />;
    case 'menu': return <Menu className={cls} aria-hidden="true" />;
    case 'close': return <X className={cls} aria-hidden="true" />;
    case 'book': return <BookOpen className={cls} aria-hidden="true" />;
    case 'star': return <Star className={cls} aria-hidden="true" />;
  }
}

function Reveal({ children, label = 'Çözümü göster', onReveal }: { children: React.ReactNode; label?: string; onReveal?: () => void }) {
  return (
    <details className="reveal" onToggle={event => { if (event.currentTarget.open) onReveal?.(); }}>
      <summary>{label}<span className="plus" aria-hidden="true">+</span></summary>
      <div className="explanation">{children}</div>
    </details>
  );
}

function Code({ lines }: { lines?: string[] }) {
  return lines?.length ? <pre><code>{lines.join('\n')}</code></pre> : null;
}

export default function Academy() {
  const [states, setStates] = useState<Record<string, StudyState>>(() => ({ python: initial() }));
  const [route, setRoute] = useState<Route>({ view: 'home', unit: 0, index: 0, dir: 1 });
  const [menu, setMenu] = useState(false);
  const [error, setError] = useState(false);
  const [courseId, setCourseId] = useState('python');
  const [hydrated, setHydrated] = useState(false);
  const [gamification, setGamification] = useState<GamificationStats>(emptyGamification);
  const systemReduceMotion = useReducedMotion();
  const { courses, reload: reloadCourse, failed: courseFailed } = useCourses(courseId, route.view === 'map');
  const [offlineReady, setOfflineReady] = useState(false);
  const [updateWorker, setUpdateWorker] = useState<ServiceWorker>();
  const studySession = useRef('');

  useEffect(() => {
    studySession.current = crypto.randomUUID();
    setGamification(loadGamification());
  }, []);

  const profile = useRef<Record<string, StudyState> | null>(null);
  const pendingSave = useRef(Promise.resolve());
  const readOnly = useRef(false);
  const scope = useRef({ id: '', logged: false, elapsed: 0, last: 0, hints: 0 });

  useEffect(() => {
    let cancelled = false;
    function restore() {
      const current = readLocation(location.search, catalog);
      const savedIds: unknown = history.state?.academyIds;
      const ids = Array.isArray(savedIds) && savedIds.every(id => typeof id === 'string') ? savedIds : undefined;
      setCourseId(current.course);
      const until = typeof history.state?.academyUntil === 'number' ? history.state.academyUntil : undefined;
      setRoute({ ...current.route, ids, until });
      setMenu(false);
    }
    restore();
    window.addEventListener('popstate', restore);
    loadProgress(localStorage).then(({ states: loadedStates, damaged }) => {
      if (cancelled) return;
      profile.current = loadedStates;
      readOnly.current = damaged;
      setStates(loadedStates);
      setError(damaged);
      setHydrated(true);
    }).catch(() => {
      if (cancelled) return;
      readOnly.current = true;
      setError(true);
      setHydrated(true);
    });
    return () => {
      cancelled = true;
      window.removeEventListener('popstate', restore);
    };
  }, []);

  function navigate(nextCourse: string, nextRoute: Route) {
    const url = studyLocation(nextCourse, nextRoute);
    if (url !== location.pathname + location.search) {
      history.pushState({ academyIds: nextRoute.ids, academyUntil: nextRoute.until }, '', url);
    }
    setCourseId(nextCourse);
    setRoute(nextRoute);
  }

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    let dispose: (() => void) | undefined;
    let active = true;
    let registration: ServiceWorkerRegistration | undefined;
    const mark = () => {
      if (!active) return;
      setOfflineReady(Boolean(navigator.serviceWorker.controller));
      setUpdateWorker(registration?.waiting ?? undefined);
    };
    navigator.serviceWorker.addEventListener('controllerchange', mark);
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(registered => {
      if (!active) return;
      registration = registered;
      mark();
      const observed = new Map<ServiceWorker, () => void>();
      const watch = () => {
        const worker = registered.installing;
        if (!worker || observed.has(worker)) return;
        const change = () => {
          if (active && worker.state === 'installed' && navigator.serviceWorker.controller) setUpdateWorker(worker);
        };
        observed.set(worker, change);
        worker.addEventListener('statechange', change);
      };
      watch();
      registered.addEventListener('updatefound', watch);
      dispose = () => {
        registered.removeEventListener('updatefound', watch);
        for (const [worker, change] of observed) worker.removeEventListener('statechange', change);
      };
    }).catch(() => {});
    return () => {
      active = false;
      navigator.serviceWorker.removeEventListener('controllerchange', mark);
      dispose?.();
    };
  }, []);

  async function checkForUpdate() {
    if (!navigator.onLine) throw new Error('Güncellemeyi kontrol etmek için internete bağlan.');
    const registration = await navigator.serviceWorker?.getRegistration();
    if (!registration) throw new Error('Güncelleme denetimi henüz hazır değil. Sayfayı yenileyip tekrar dene.');
    if (!registration.waiting) await registration.update();
    if (registration.waiting) {
      setUpdateWorker(registration.waiting);
      return 'Yeni sürüm bulundu.';
    }
    if (registration.installing) return 'Yeni sürüm hazırlanıyor. Hazır olduğunda yükleme düğmesi burada görünecek.';
    return 'Yeni sürüm bulunamadı.';
  }

  async function applyBackup(backup: Record<string, StudyState>) {
    await pendingSave.current;
    await replaceProgress(backup);
    profile.current = backup;
    readOnly.current = false;
    setStates(backup);
    setError(false);
  }

  const course = courses.find(c => c.id === courseId) || courses[0];
  const units = course.units ?? EMPTY;
  const all = useMemo(() => [...units.flatMap(u => u.bank), ...(course.examPractice ?? [])], [units, course.examPractice]);
  const finalPresets = useMemo(() => getFinalExamPresets(course), [course]);
  const state = states[courseId] ?? initial();
  const reduceMotion = Boolean(systemReduceMotion || state.reduceMotion);

  function setState(update: StudyState | ((s: StudyState) => StudyState)) {
    const next = updateCourseState(profile.current ?? states, courseId, update);
    profile.current = next;
    setStates(next);
    if (readOnly.current || !hydrated) return;
    pendingSave.current = pendingSave.current.then(async () => {
      try {
        await persistProgress(courseId, next[courseId]);
        setError(false);
      } catch {
        setError(true);
      }
    });
  }

  const last = state.last;
  const { view, unit, index: routeIndex, dir } = route;
  const u = units[unit - 1];
  const exam =
    route.module && ['result', 'exam'].includes(view)
      ? state.examHistory?.find(item => item.session === route.module) ?? state.exam
      : state.exam;
  const touch = useRef<[number, number] | null>(null);
  const main = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.style.setProperty('--reading', state.size + 'px');
  }, [state.theme, state.size]);

  const examPracticeScope = view === 'examPractice' ? route.module : undefined;
  const practiceQuestions = useMemo(
    () =>
      (course.examPractice ?? []).filter(
        q => examPracticeScope === 'all' || q.module.split('.')[0] === examPracticeScope,
      ),
    [course.examPractice, examPracticeScope],
  );

  const pages = useMemo<Page[]>(
    () =>
      view === 'learn' && u
        ? lessonPages(u)
        : view === 'notes' && u
          ? u.modules.map(mod => ({ type: 'note' as const, m: mod }))
          : view === 'test' && u
            ? quizPages(u.bank)
            : view === 'examPractice'
              ? quizPages(practiceQuestions)
              : view === 'practice'
                ? quizPages(route.ids?.flatMap(id => all.find(q => q.id === id) ?? []) ?? [])
                : view === 'wrong'
                  ? quizPages(all.filter(q => (route.ids ? route.ids.includes(q.id) : state.wrong[q.id])))
                  : view === 'flags'
                    ? quizPages(all.filter(q => (route.ids ? route.ids.includes(q.id) : state.flags[q.id])))
                    : view === 'exam' && exam
                      ? quizPages(exam.questions ?? exam.ids.flatMap(id => all.find(q => q.id === id) ?? []))
                      : [],
    [view, u, state.wrong, state.flags, route.ids, exam?.ids, exam?.questions, all, practiceQuestions],
  );

  const index = Math.min(routeIndex, Math.max(0, pages.length - 1));
  const page = pages[index];
  const isExam = view === 'exam';
  const reveal = !isExam || exam?.finished;
  const question = page?.type === 'question' ? page.q : undefined;
  const optionOrder = question ? choiceOrder(question, `${courseId}:${view}`, isExam) : [];

  function go(v: View, n = unit, j = 0, d = 1, extra: Pick<Route, 'ids' | 'module' | 'until'> = {}) {
    setMenu(false);
    navigate(courseId, { view: v, unit: n, index: j, dir: d, ...extra });
    if (v === 'learn' || v === 'test') {
      setState(s => ({ ...s, last: { view: v, unit: n, index: j }, resume: v === 'learn' ? { ...s.resume, [n]: j } : s.resume }));
    }
  }

  function openExamPractice(scopeArg: string) {
    studySession.current = crypto.randomUUID();
    go('examPractice', 0, 0, 1, { module: scopeArg });
  }

  function startInterleavedPractice(selectedUnits: number[], count: number) {
    const picked = selectInterleavedQuestions(units, selectedUnits, count, Date.now());
    if (!picked.length) return;
    studySession.current = crypto.randomUUID();
    go('practice', 0, 0, 1, { ids: picked.map(q => q.id) });
  }

  function backToParent() {
    if (!course.units && unit) { go('home', 0, 0, -1); return; }
    if (view === 'unit') { go('home', 0, 0, -1); return; }
    if (u) { go('unit', unit, 0, -1); return; }
    if (view === 'exam') { go(exam?.finished ? 'result' : 'examIntro', 0, 0, -1, { module: route.module }); return; }
    if (view === 'result') { go('examIntro', 0, 0, -1); return; }
    if (view === 'practice') { go('review', 0, 0, -1); return; }
    if (view === 'duo') { go(route.module && Number(route.module) > 0 ? 'unit' : 'home', route.module ? Number(route.module) : 0, 0, -1); return; }
    if (view === 'examPractice' && page) { go('examPractice', 0, 0, -1); return; }
    go('home', 0, 0, -1);
  }

  const parentLabel =
    view === 'unit'
      ? 'Üniteler'
      : u
        ? 'Ünite ' + unit
        : view === 'exam'
          ? exam?.finished
            ? 'Sonuç'
            : 'Deneme'
          : view === 'result'
            ? 'Deneme'
            : view === 'practice'
              ? 'Kişisel çalışma'
              : view === 'duo'
                ? 'Adım adım pratik'
                : view === 'examPractice' && page
                  ? 'Sınav benzeri sorular'
                  : 'Üniteler';

  function startLearn(mod: Module) {
    const j = lessonPages(u).findIndex(p => 'm' in p && p.m.n === mod.n);
    go('learn', unit, j);
  }

  function newExam(settings: ExamSettings) {
    try {
      const draft = createExam(
        units,
        settings,
        state.wrong,
        crypto.getRandomValues(new Uint32Array(1))[0],
        crypto.randomUUID(),
        Date.now(),
      );
      if (state.exam && !state.exam.finished && !window.confirm('Açık deneme yerine yeni deneme başlatılsın mı?')) return;
      setState(s => ({ ...s, exam: draft }));
      go('exam', 0);
    } catch (err) {
      return err instanceof Error ? err.message : 'Deneme başlatılamadı.';
    }
  }

  function startPresetExam(preset: FinalExamPreset) {
    if (state.exam && !state.exam.finished && !window.confirm('Açık deneme yerine bu final denemesi başlatılsın mı?')) return;
    const now = Date.now();
    const draft = {
      session: crypto.randomUUID(),
      ids: preset.questions.map(q => q.id),
      questions: preset.questions,
      answers: {},
      finished: false,
      index: 0,
      marked: {},
      config: {
        profile: 'final' as const,
        units: units.map(item => item.n),
        count: preset.questions.length,
        minutes: preset.minutes,
        penalty: preset.penalty,
      },
      startedAt: now,
      deadline: now + preset.minutes * 60_000,
      version: 2,
    };
    setState(s => ({ ...s, exam: draft }));
    go('exam', 0);
  }

  function selectExamPage(targetPage: number) {
    if (!exam?.finished) setState(s => (s.exam ? { ...s, exam: { ...s.exam, index: targetPage } } : s));
    go('exam', 0, targetPage, 1, { module: route.module });
  }

  function clearCurrentExamAnswer() {
    if (!isExam || !exam || exam.finished || !question) return;
    setState(s => {
      if (!s.exam || s.exam.finished) return s;
      const nextAnswers = { ...s.exam.answers };
      delete nextAnswers[question.id];
      return { ...s, exam: { ...s.exam, answers: nextAnswers } };
    });
  }

  function finish(expired = false) {
    if (!exam || exam.finished) {
      go('result', 0, 0, 1, { module: route.module });
      return;
    }
    const scoreSummary = examScore(exam, all);
    if (!expired && scoreSummary.blank && !window.confirm(scoreSummary.blank + ' soru boş. Deneme bitirilsin mi?')) return;
    const session = exam.session ?? crypto.randomUUID();
    const at = Date.now();
    setState(previous => {
      const completed = { ...exam, session, finished: true };
      let next: StudyState = {
        ...previous,
        exam: completed,
        examHistory: [...(previous.examHistory ?? []).filter(item => item.session !== session), completed],
      };
      for (const id of exam.ids) {
        const item = (exam.questions ?? all).find(q => q.id === id);
        const ans = exam.answers[id];
        if (!item || ans === undefined) continue;
        const mapping = item.originalOptions;
        const stored = typeof ans === 'number' && mapping ? mapping[ans] : ans;
        const original = mapping ? { ...item, correct: mapping[item.correct] } : item;
        next = logAnswer(next, courseId, original, stored, {
          id: session + ':' + id,
          session,
          at,
          mode: 'exam',
          activeMs: exam.timings?.[id] ?? null,
          hints: 0,
        });
      }
      return next;
    });
    go('result', 0);
  }

  function step(d: number) {
    if (!page) return;
    const j = index + d;
    if (j < 0) {
      backToParent();
      return;
    }
    if (j >= pages.length) {
      if (view === 'learn' && 'm' in page) {
        if (!state.read[page.m.n]) setGamification(awardXp(5, 'lesson'));
        setState(s => ({ ...s, read: { ...s.read, [page.m.n]: true } }));
        go('test', unit);
      } else if (isExam) finish();
      else if (view === 'practice') go('review', 0);
      else if (view === 'examPractice') go('examPractice', 0);
      else go(u ? 'unit' : 'home', u ? unit : 0);
      return;
    }
    if (view === 'learn' && d > 0 && page.type === 'example') {
      if (!state.read[page.m.n]) setGamification(awardXp(5, 'lesson'));
      setState(s => ({ ...s, read: { ...s.read, [page.m.n]: true } }));
    }
    if (isExam && !exam?.finished) setState(s => ({ ...s, exam: { ...s.exam!, index: j } }));
    go(view, unit, j, d, { ids: route.ids, until: route.until, module: route.module });
  }

  useEffect(() => {
    const current = { id: crypto.randomUUID(), logged: false, elapsed: 0, last: performance.now(), hints: 0 };
    scope.current = current;
    let active = !document.hidden;
    function visibility() {
      const now = performance.now();
      if (active) current.elapsed += Math.min(30_000, now - current.last);
      active = !document.hidden;
      current.last = now;
    }
    document.addEventListener('visibilitychange', visibility);
    return () => document.removeEventListener('visibilitychange', visibility);
  }, [courseId, view, unit, index]);

  function answer(a: Answer) {
    if (!question || !hydrated) return;
    const current = scope.current;
    const activeMs = Math.round(current.elapsed + (document.hidden ? 0 : Math.min(30_000, performance.now() - current.last)));
    if (isExam) {
      if (exam && !exam.finished) {
        setState(s =>
          s.exam && !s.exam.finished
            ? {
                ...s,
                exam: {
                  ...s.exam,
                  answers: { ...s.exam.answers, [question.id]: a },
                  timings: { ...s.exam.timings, [question.id]: activeMs },
                },
              }
            : s,
        );
      }
      return;
    }
    if (current.logged) return;
    current.logged = true;
    if (evaluate(question, a)) {
      setGamification(awardXp(10, 'practice'));
    }
    setState(s =>
      logAnswer(s, courseId, question, a, {
        id: current.id,
        session: studySession.current,
        at: Date.now(),
        mode: view === 'practice' ? 'review' : 'practice',
        activeMs,
        hints: current.hints,
      }),
    );
  }

  function review(kind: 'wrong' | 'flags') {
    if (!course.units) {
      setMenu(false);
      return;
    }
    const ids = all.filter(q => state[kind][q.id]).map(q => q.id);
    go(kind, 0, 0, 1, { ids });
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    if (view !== 'home') main.current?.focus({ preventScroll: true });
  }, [view, unit, index]);

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenu(false);
        menuButton.current?.focus();
        return;
      }
      if (
        menu ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        (e.target instanceof Element && e.target.closest('button,a,summary,input,textarea,select,[contenteditable]'))
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && page) {
        e.preventDefault();
        step(1);
      }
      if (e.key === 'ArrowLeft' && page) {
        e.preventDefault();
        step(-1);
      }
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  function swipeStart(e: React.TouchEvent<HTMLElement>) {
    if ((e.target instanceof Element && e.target.closest('button,a,details,pre')) || e.touches.length !== 1) {
      touch.current = null;
      return;
    }
    touch.current = [e.touches[0].clientX, e.touches[0].clientY];
  }

  function swipeEnd(e: React.TouchEvent<HTMLElement>) {
    if (!touch.current || !e.changedTouches.length) return;
    const [x, y] = touch.current;
    touch.current = null;
    const dx = e.changedTouches[0].clientX - x;
    const dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 85 && Math.abs(dx) > Math.abs(dy) * 1.8) step(dx < 0 ? 1 : -1);
  }

  useEffect(() => {
    if (view !== 'practice' || !route.until) return;
    const timeout = window.setTimeout(
      () => navigate(courseId, { view: 'review', unit: 0, index: 0, dir: 1 }),
      Math.max(0, route.until - Date.now()),
    );
    return () => window.clearTimeout(timeout);
  }, [view, route.until, courseId]);

  const today = dayOf(Date.now());
  const dueCount = useMemo(() => {
    const attemptsByQuestion = new Map<string, NonNullable<StudyState['events']>>();
    for (const entry of state.events ?? []) {
      const attempts = attemptsByQuestion.get(entry.question) ?? [];
      attempts.push(entry);
      attemptsByQuestion.set(entry.question, attempts);
    }
    return [...attemptsByQuestion.values()].filter(events => lastReview(events) <= today).length;
  }, [state.events, today]);

  const chosen = question ? (isExam ? exam?.answers[question.id] : state.answers[question.id]) : undefined;
  const answered = chosen !== undefined && chosen !== '';
  const resultDiag = view === 'result' && exam?.finished ? analyzeExamDiagnostics(exam, all) : null;
  const [seconds, setSeconds] = useState<number>();

  useEffect(() => {
    if (view !== 'exam' || !exam?.deadline || exam.finished) {
      setSeconds(undefined);
      return;
    }
    const deadline = exam.deadline;
    function timer() {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) finish(true);
    }
    timer();
    const interval = window.setInterval(timer, 1000);
    return () => window.clearInterval(interval);
  }, [view, exam, courseId]);

  const totalModules = useMemo(() => units.reduce((sum, item) => sum + item.modules.length, 0), [units]);
  const readModulesCount = useMemo(
    () => units.reduce((sum, item) => sum + item.modules.filter(mod => state.read[mod.n]).length, 0),
    [units, state.read],
  );
  const courseProgressPct = totalModules > 0 ? Math.round((readModulesCount / totalModules) * 100) : 0;
  const levelInfo = getLevelInfo(gamification.xp);
  const questionSource = question?.sourceId ? SOURCE_REGISTRY.find(s => s.id === question.sourceId) : undefined;
  const courseSources = useMemo(() => sourcesForCourse(courseId), [courseId]);

  const row = (num: string, title: string, fn: () => void, badge?: string) => (
    <button className="chapter-row" key={num} onClick={fn}>
      <span className="chapter-num">{num}</span>
      <span className="chapter-title">{title}</span>
      {badge && <span className="chapter-badge">{badge}</span>}
      <Icon name="right" />
    </button>
  );

  return (
    <LazyMotion features={domAnimation}>
      <div className={'app ' + (page ? 'has-page' : '')} data-course={courseId}>
        <a className="skip-link" href="#academy-main">
          İçeriğe geç
        </a>
        <header className="topbar">
          {view !== 'home' ? (
            <button className="back-link" onClick={backToParent} aria-label={parentLabel + ' ekranına dön'}>
              <Icon name="left" />
              <span>{parentLabel}</span>
            </button>
          ) : (
            <button className="brand" onClick={() => go('home', 0)} aria-label="a. akademi ana sayfa">
              <span aria-hidden="true" className="brand-mark">
                a.
              </span>
              <span>akademi</span>
            </button>
          )}
          <div className="topbar-right">
            <div className="top-xp-bar" aria-label={`Seviye ${levelInfo.level}, ${gamification.xp} XP, ${gamification.streak} gün seri`}>
              <span className="pill streak">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                {gamification.streak}
              </span>
              <span className="pill xp">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                {gamification.xp} XP
              </span>
            </div>
            {view !== 'home' && (
              <button className="home-link icon-button" onClick={() => go('home', 0, 0, -1)} aria-label="Ana sayfaya dön" title="Ana sayfa">
                <Icon name="home" />
              </button>
            )}
            <div className="menu-wrap">
              <button ref={menuButton} className="icon-button" aria-label="Çalışma araçları" aria-expanded={menu} onClick={() => setMenu(x => !x)}>
                <Icon name={menu ? 'close' : 'menu'} />
              </button>
              {menu && (
                <>
                  <button className="scrim" aria-label="Menüyü kapat" onClick={() => setMenu(false)} />
                  <nav className="popover" aria-label="Çalışma araçları">
                    <button onClick={() => review('wrong')}>Yanlışlarım</button>
                    <button onClick={() => review('flags')}>İşaretlediklerim</button>
                    <button onClick={() => go('feynman', 0)}>Feynman &amp; Sokratik</button>
                    <button onClick={() => { setState(s => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' })); setMenu(false); }}>
                      {state.theme === 'dark' ? 'Açık görünüm' : 'Koyu görünüm'}
                    </button>
                    <button onClick={() => setState(s => ({ ...s, size: s.size >= 22 ? 16 : s.size + 2 }))}>
                      Yazı boyutu · {state.size}
                    </button>
                    <button onClick={() => go('analysis', 0)}>Çalışma analizi</button>
                    <button onClick={() => go('settings', 0)}>Ayarlar ve yedekleme</button>
                    <button onClick={() => go('source', 0)}>Kaynaklar</button>
                    <button
                      onClick={() => {
                        if (confirm(course.title + ' dersinin çalışma kayıtları silinsin mi?')) {
                          setState({ ...initial(), resetAt: Date.now() });
                          go('home', 0);
                        }
                      }}
                    >
                      İlerlemeyi sıfırla
                    </button>
                  </nav>
                </>
              )}
            </div>
          </div>
        </header>

        {error && (
          <p className="storage-warning" role="status">
            Bu tarayıcı ilerlemeyi kaydedemiyor.
          </p>
        )}

        <main id="academy-main" ref={main} tabIndex={-1} className={'workspace ' + (view === 'home' ? 'home' : '')} onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
          <m.div
            key={courseId + '-' + view + '-' + unit + '-' + index}
            className="sheet"
            initial={!hydrated || reduceMotion ? false : { opacity: 0, x: dir < 0 ? -18 : 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.2, 0.7, 0.25, 1] }}
          >
            {!hydrated && view !== 'home' ? (
              <p role="status">Çalışma kayıtları yükleniyor…</p>
            ) : view === 'home' ? (
              <>
                <aside className="course-sidebar">
                  <span className="eyebrow">AÖF Yapay Zekâ &amp; Bilgisayar</span>
                  <h2 className="course-heading">1. Yarıyıl Dersleri</h2>
                  <nav className="course-list" aria-label="Dersler">
                    {courses.map(c => {
                      const readLen = Object.values(states[c.id]?.read ?? {}).filter(Boolean).length;
                      return (
                        <button
                          key={c.id}
                          className={'course-row ' + (c.id === courseId ? 'active' : '')}
                          aria-pressed={c.id === courseId}
                          onClick={() => navigate(c.id, { view: 'home', unit: 0, index: 0, dir: 1 })}
                        >
                          <span>
                            {c.code && <strong className="mr-1.5 font-mono text-xs text-[var(--amber)]">{c.code}</strong>}
                            {c.title}
                            <small className="course-progress">{readLen > 0 ? `${readLen} konu tamamlandı` : 'Keşfetmeye hazır'}</small>
                          </span>
                          <Icon name="right" />
                        </button>
                      );
                    })}
                  </nav>

                  <div className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">Müfredat Yol Haritası</span>
                      <Badge variant="amber">2. Yarıyıl Devamı</Badge>
                    </div>
                    <ul className="m-0 list-none space-y-2 p-0 text-xs">
                      {SECOND_SEMESTER_ROADMAP.map(item => (
                        <li key={item.code} className="border-b border-[var(--line)] pb-2 last:border-b-0 last:pb-0">
                          <div className="font-semibold text-[var(--ink)]">
                            <span className="mr-1 font-mono text-[var(--accent)]">{item.code}</span>
                            {item.title}
                          </div>
                          <div className="text-[var(--muted)]">Ön koşul: {item.prerequisiteCode} · {item.ects} AKTS</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>

                <section className="course-panel" aria-label={course.title}>
                  <div className="course-panel-inner" key={course.id}>
                    {course.code && (
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <Badge variant="amber">{course.code}</Badge>
                        <Badge variant="outline">Vize: Ünite 1–4</Badge>
                        <Badge variant="outline">Final: Ünite 1–8</Badge>
                      </div>
                    )}
                    <h1 className="course-title">
                      {course.title}
                      <span className="period">.</span>
                    </h1>
                    {course.units ? (
                      <>
                        <div className="hero-dashboard">
                          <div className="hero-stats">
                            <div>
                              <span className="hero-label">
                                Seviye {levelInfo.level} · {levelInfo.title}
                              </span>
                              <strong className="hero-value">
                                {gamification.xp} XP · %{courseProgressPct} Ders İlerlemesi
                              </strong>
                            </div>
                            <div className="hero-progress-track" aria-hidden="true">
                              <div className="hero-progress-fill" style={{ width: `${Math.max(4, levelInfo.progressPct)}%` }} />
                            </div>
                          </div>
                          <div className="hero-actions">
                            {last ? (
                              <button className="primary" onClick={() => go(last.view, last.unit, last.index)}>
                                Kaldığın Yerden Devam Et <Icon name="right" />
                              </button>
                            ) : (
                              <button className="primary" onClick={() => go('unit', 1)}>
                                1. Üniteyle Başla <Icon name="right" />
                              </button>
                            )}
                            <button className="secondary" onClick={() => go('duo', 0)}>
                              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                              Hızlı Pratik (+XP)
                            </button>
                          </div>
                          {dueCount > 0 && (
                            <p className="hero-due">Bugün tekrarı gelen {dueCount} sorun var — kısa bir tekrar serini güçlendirir.</p>
                          )}
                        </div>

                        <div className="contents course-contents">
                          <h2>Üniteler</h2>
                          {course.units.map(v => {
                            const doneInUnit = v.modules.filter(mod => state.read[mod.n]).length;
                            const badge = `${doneInUnit}/${v.modules.length}`;
                            return row(String(v.n).padStart(2, '0'), v.title, () => go('unit', v.n), badge);
                          })}
                        </div>

                        <nav className="tool-cards-grid" aria-label="Ders araçları">
                          <button className="tool-card highlight" onClick={() => go('duo', 0)}>
                            <span className="tool-icon" aria-hidden="true"><Gamepad2 className="h-5 w-5 text-[var(--accent)]" /></span>
                            <strong>Adım Adım Pratik</strong>
                            <small>Can, kombo ve görsel ipuçlarıyla tekrar</small>
                          </button>
                          <button className="tool-card" onClick={() => go('examIntro', 0)}>
                            <span className="tool-icon" aria-hidden="true"><Clock className="h-5 w-5 text-[var(--amber)]" /></span>
                            <strong>Final &amp; Karma Denemeler</strong>
                            <small>20 soru · 30 dk · 4 yanlış 1 doğru + Hedef Hesaplayıcı</small>
                          </button>
                          <button className="tool-card" onClick={() => go('review', 0)}>
                            <span className="tool-icon" aria-hidden="true"><Brain className="h-5 w-5 text-[var(--accent)]" /></span>
                            <strong>Kişisel Çalışma (FSRS)</strong>
                            <small>{dueCount > 0 ? `${dueCount} soru tekrar bekliyor` : 'ts-fsrs v5 akıllı tekrar kuyruğu'}</small>
                          </button>
                          <button className="tool-card" onClick={() => go('feynman', 0)}>
                            <span className="tool-icon" aria-hidden="true"><Lightbulb className="h-5 w-5 text-[var(--amber)]" /></span>
                            <strong>Feynman &amp; Sokratik</strong>
                            <small>4 adımda sadeleştir ve FSRS kartına dönüştür</small>
                          </button>
                          <button className="tool-card" onClick={() => go('labs', 0)}>
                            <span className="tool-icon" aria-hidden="true"><FlaskConical className="h-5 w-5 text-[var(--accent)]" /></span>
                            <strong>Etkileşimli Laboratuvarlar</strong>
                            <small>Pyodide, 2D Parsons, React Flow ve KaTeX</small>
                          </button>
                          {(courseId === 'python' || courseId === 'algorithms') && (
                            <button className="tool-card" onClick={() => go('parsons', 0)}>
                              <span className="tool-icon" aria-hidden="true"><Code2 className="h-5 w-5 text-[var(--accent)]" /></span>
                              <strong>2D Parsons Problemleri</strong>
                              <small>Satır sırası ve girinti kontrolü</small>
                            </button>
                          )}
                          {courseId === 'python' && (
                            <button className="tool-card" onClick={() => go('pylab', 0)}>
                              <span className="tool-icon" aria-hidden="true"><Terminal className="h-5 w-5 text-[var(--accent)]" /></span>
                              <strong>Python Çalışma Alanı</strong>
                              <small>CodeMirror 6 + izole Pyodide Worker</small>
                            </button>
                          )}
                          {courseId === 'structures' && (
                            <button className="tool-card" onClick={() => go('flowlab', 0)}>
                              <span className="tool-icon" aria-hidden="true"><GitBranch className="h-5 w-5 text-[var(--accent)]" /></span>
                              <strong>Veri Yapısı Akış Labı</strong>
                              <small>Tahmin-kapılı BST, Bağlı Liste ve BFS</small>
                            </button>
                          )}
                          {courseId === 'math' && (
                            <button className="tool-card" onClick={() => go('mathlab', 0)}>
                              <span className="tool-icon" aria-hidden="true"><Sigma className="h-5 w-5 text-[var(--accent)]" /></span>
                              <strong>KaTeX Matematik Stüdyosu</strong>
                              <small>Matris, türev, Bayes ve canlı LaTeX</small>
                            </button>
                          )}
                          <button className="tool-card" onClick={() => go('map', 0)}>
                            <span className="tool-icon" aria-hidden="true"><MapIcon className="h-5 w-5 text-[var(--accent)]" /></span>
                            <strong>Kavram Haritası</strong>
                            <small>Konular arası bağlantıları görsel keşfet</small>
                          </button>
                          {!!course.examPractice?.length && (
                            <button className="tool-card" onClick={() => go('examPractice', 0)}>
                              <span className="tool-icon" aria-hidden="true"><FileText className="h-5 w-5 text-[var(--amber)]" /></span>
                              <strong>Sınav Benzeri Sorular</strong>
                              <small>{course.examPractice.length} özgün vize &amp; final tarzı soru</small>
                            </button>
                          )}
                          <button className="tool-card" onClick={() => go('analysis', 0)}>
                            <span className="tool-icon" aria-hidden="true"><BarChart3 className="h-5 w-5 text-[var(--accent)]" /></span>
                            <strong>Çalışma Analizi</strong>
                            <small>Recharts grafikleri ve hedef hesaplayıcı</small>
                          </button>
                          <button className="tool-card" onClick={() => go('settings', 0)}>
                            <span className="tool-icon" aria-hidden="true"><SettingsIcon className="h-5 w-5 text-[var(--muted)]" /></span>
                            <strong>Ayarlar &amp; Yedek</strong>
                            <small>Çevrimdışı indirme ve veri aktarımı</small>
                          </button>
                        </nav>
                      </>
                    ) : (
                      <div>
                        <p className="course-pending" role="status">
                          {courseFailed ? 'Ders alınamadı. Çevrimdışıysan indirilmiş bir dersi seç.' : 'Ders içeriği yükleniyor…'}
                        </p>
                        {courseFailed && (
                          <button className="secondary" onClick={reloadCourse}>
                            Yeniden dene
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </section>
              </>
            ) : view === 'settings' ? (
              <Settings
                courses={courses}
                states={states}
                study={state}
                update={patch => setState(old => ({ ...old, ...patch }))}
                apply={applyBackup}
                ready={offlineReady}
                waiting={updateWorker}
                checkForUpdate={checkForUpdate}
                activeExam={Object.values(states).some(item => item.exam && !item.exam.finished)}
              />
            ) : !course.units ? (
              <>
                <h1>{course.title}</h1>
                <p role="status">{courseFailed ? 'Ders içeriği alınamadı.' : 'Ders içeriği yükleniyor…'}</p>
                {courseFailed && (
                  <button className="secondary" onClick={reloadCourse}>
                    Yeniden dene
                  </button>
                )}
              </>
            ) : view === 'feynman' ? (
              <FeynmanStudio
                course={course}
                onAddToFsrs={(moduleId, front, back) => {
                  setState(old => ({
                    ...old,
                    cardEdits: { ...old.cardEdits, [moduleId]: { front, back } },
                    cardReviews: {
                      ...old.cardReviews,
                      [moduleId]: scheduleFsrsCard(old.cardReviews?.[moduleId], 1, Date.now()),
                    },
                  }));
                }}
              />
            ) : view === 'parsons' ? (
              <Parsons2D courseId={courseId} />
            ) : view === 'flowlab' ? (
              <DataStructureFlowLab />
            ) : view === 'mathlab' ? (
              <MathFormulaLab />
            ) : view === 'pylab' ? (
              <PythonPlayground darkTheme={state.theme === 'dark'} />
            ) : view === 'unit' ? (
              <>
                <p className="eyebrow">
                  {course.code ? `${course.code} · ` : ''}Ünite {unit}
                </p>
                <h1>{u.title}</h1>
                <p className="reading unit-goal">{u.goal}</p>
                <div className="contents unit-contents">
                  {u.modules.map(mod => row(mod.n, mod.title, () => startLearn(mod), state.read[mod.n] ? 'Okundu' : undefined))}
                </div>
                <div className="unit-actions">
                  <button className="primary" onClick={() => go('learn', unit, state.resume[unit] || 0)}>
                    Konu anlatımı <Icon name="right" />
                  </button>
                  <button className="secondary" onClick={() => go('duo', 0, 0, 1, { module: String(unit) })}>
                    Adım adım pratik (+XP) <Icon name="right" />
                  </button>
                  <button className="secondary" onClick={() => go('test', unit)}>
                    Soru bankası <Icon name="right" />
                  </button>
                  <button className="text-action" onClick={() => go('notes', unit)}>
                    Sınav notları <Icon name="right" />
                  </button>
                </div>
              </>
            ) : view === 'examPractice' && !page ? (
              <>
                <p className="eyebrow">{course.title}</p>
                <h1>Sınav benzeri sorular</h1>
                <p className="reading">
                  2026–2027 güz ara sınavındaki soru biçimlerinden esinlenen ve final (5–8. ünite) benzeri soruları da içeren {course.examPractice?.length ?? 0} özgün soru.
                </p>
                <p className="source-note">Resmî vize kapsamı: 1–4. üniteler. Bu çalışma seti aynı soru biçimleriyle 1–8. üniteleri kapsar.</p>
                <div className="unit-actions">
                  <button className="primary" onClick={() => openExamPractice('all')}>
                    Tüm soruları çöz
                  </button>
                </div>
                <div className="contents">{units.map(item => row(String(item.n), item.title, () => openExamPractice(String(item.n))))}</div>
                <PastExam />
              </>
            ) : view === 'examIntro' ? (
              <>
                {!!finalPresets.length && (
                  <section className="final-presets-section">
                    <p className="eyebrow">2026–2027 Dönem Sonu Hazırlık</p>
                    <h2 className="section-heading">5 Özgün Final Denemesi (20 Soru · 30 Dk · −0,25 Net)</h2>
                    <div className="final-presets-grid">
                      {finalPresets.map(preset => (
                        <div key={preset.id} className="final-preset-card">
                          <strong>{preset.title}</strong>
                          <p>{preset.focus}</p>
                          <button type="button" className="primary" onClick={() => startPresetExam(preset)}>
                            Denemeyi Başlat
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
                {!!state.examDrafts?.length && (
                  <section>
                    <h2 className="section-heading">Aktarılan açık denemeler</h2>
                    {state.examDrafts.map((item, i) => (
                      <button
                        key={i}
                        className="secondary"
                        onClick={() => {
                          setState(old => ({
                            ...old,
                            exam: item,
                            examDrafts: [
                              ...(old.examDrafts?.filter(draft => draft !== item) ?? []),
                              ...(old.exam && !old.exam.finished ? [old.exam] : []),
                            ],
                          }));
                          go('exam', 0, item.index);
                        }}
                      >
                        Aktarılan denemeye devam et {i + 1}
                      </button>
                    ))}
                  </section>
                )}
                <ExamSetup
                  course={course}
                  exam={exam}
                  start={newExam}
                  resume={() => go('exam', 0, exam?.index ?? 0)}
                  startInterleaved={startInterleavedPractice}
                />
                {!!state.examHistory?.length && (
                  <section>
                    <h2 className="section-heading">Deneme geçmişi</h2>
                    {state.examHistory
                      .slice()
                      .reverse()
                      .map((item, i) => (
                        <button key={item.session} className="chapter-row" onClick={() => go('result', 0, 0, 1, { module: item.session })}>
                          <span className="chapter-num">{i + 1}</span>
                          <span className="chapter-title">
                            {item.startedAt ? new Date(item.startedAt).toLocaleDateString('tr-TR') : 'Önceki deneme'} · {examScore(item, all).correct}/{item.ids.length} doğru
                          </span>
                          <Icon name="right" />
                        </button>
                      ))}
                  </section>
                )}
              </>
            ) : view === 'result' && resultDiag ? (
              <>
                <p className="eyebrow">AÖF Deneme Sonucu ve Tanısal Analiz</p>
                <h1 className="score">
                  {resultDiag.score.toLocaleString('tr-TR')}
                  <small> / 100</small>
                </h1>
                <div className="my-4 flex flex-wrap gap-2">
                  <Badge variant="success">Doğru: {resultDiag.correct}</Badge>
                  <Badge variant="amber">Bilgi Eksiği (Boş): {resultDiag.knowledgeGapCount}</Badge>
                  <Badge variant="danger">Yanlış Tahmin: {resultDiag.wrongGuessCount}</Badge>
                  <Badge variant="default">Net: {resultDiag.net.toLocaleString('tr-TR')}</Badge>
                  <Badge variant={resultDiag.passed35 ? 'success' : 'danger'}>
                    {resultDiag.passed35 ? '35 Puan Tabanı Geçildi' : '35 Puan Tabanı Altında'}
                  </Badge>
                </div>
                <p className="reading">
                  Yanlış tahminlerin (4 yanlış 1 doğru kuralıyla) toplam <strong>{resultDiag.penaltyLoss.toLocaleString('tr-TR')} net</strong> götürdü. Boş bıraktığın {resultDiag.knowledgeGapCount} soru net kaybına yol açmadı ancak bilgi eksiği olarak işaretlendi.
                </p>
                <div className="unit-actions">
                  <button className="primary" onClick={() => go('exam', 0, 0, 1, { module: route.module })}>
                    Çözümleri incele <Icon name="right" />
                  </button>
                  <button className="secondary" onClick={() => go('examIntro', 0)}>
                    Yeni deneme
                  </button>
                  <button className="secondary" onClick={() => go('analysis', 0)}>
                    Detaylı analiz
                  </button>
                  <button className="text-action" onClick={() => go('review', 0)}>
                    FSRS konu tekrarı
                  </button>
                </div>
              </>
            ) : view === 'map' ? (
              <ConceptMap
                courses={courses}
                course={courseId}
                states={states}
                open={(id, modId, destination) => {
                  const target = courses.find(item => item.id === id)?.units?.find(item => item.modules.some(lesson => lesson.n === modId));
                  if (!target) return;
                  if (destination === 'labs') {
                    navigate(id, { view: 'labs', unit: 0, index: 0, dir: 1, module: modId });
                    return;
                  }
                  const list = destination === 'test' ? quizPages(target.bank) : lessonPages(target);
                  const found = list.findIndex(p => (destination === 'test' ? p.type === 'question' && p.q.module === modId : p.type === 'example' && p.m.n === modId));
                  navigate(id, { view: destination, unit: target.n, index: Math.max(0, found), dir: 1 });
                }}
              />
            ) : view === 'review' ? (
              <Review
                course={course}
                state={state}
                update={setState}
                openConcept={modId => {
                  const target = units.find(item => item.modules.some(lesson => lesson.n === modId));
                  if (!target) return;
                  go('learn', target.n, Math.max(0, lessonPages(target).findIndex(p => p.type === 'lesson' && p.m.n === modId)));
                }}
                start={(ids, mins) => {
                  studySession.current = crypto.randomUUID();
                  go('practice', 0, 0, 1, { ids, until: mins ? Date.now() + mins * 60_000 : undefined });
                }}
              />
            ) : view === 'labs' ? (
              <Labs
                key={courseId + (route.module ?? '')}
                course={courseId}
                module={route.module}
                darkTheme={state.theme === 'dark'}
                openLesson={(modId, test) => {
                  const target = units.find(item => item.modules.some(lesson => lesson.n === modId));
                  if (!target) return;
                  const targetPages = test ? quizPages(target.bank) : lessonPages(target);
                  const found = targetPages.findIndex(p => (test ? p.type === 'question' && p.q.module === modId : p.type === 'example' && p.m.n === modId));
                  go(test ? 'test' : 'learn', target.n, Math.max(0, found));
                }}
              />
            ) : view === 'duo' ? (
              <DuoPractice
                course={course}
                unitNumber={route.module ? Number(route.module) : 0}
                onExit={backToParent}
                onStatsChange={setGamification}
                onOpenLesson={moduleId => {
                  const target = units.find(item => item.modules.some(lesson => lesson.n === moduleId));
                  if (!target) return;
                  const found = lessonPages(target).findIndex(p => 'm' in p && p.m.n === moduleId);
                  go('learn', target.n, Math.max(0, found));
                }}
              />
            ) : view === 'analysis' ? (
              <Analysis
                course={course}
                state={state}
                openConcept={modId => {
                  const target = units.find(item => item.modules.some(lesson => lesson.n === modId));
                  if (!target) return;
                  const found = lessonPages(target).findIndex(entry => entry.type === 'lesson' && entry.m.n === modId);
                  go('learn', target.n, Math.max(0, found));
                }}
                startWeakQuiz={ids => {
                  studySession.current = crypto.randomUUID();
                  go('practice', 0, 0, 1, { ids });
                }}
              />
            ) : view === 'source' ? (
              <>
                <p className="eyebrow">Akademik Şeffaflık</p>
                <h1>Kaynaklar ve Doğrulama</h1>
                <p className="reading">
                  {course.source ?? 'Bu dersin resmî kaynak bilgisi henüz eklenmedi.'} Anlatımlar ve sorular özgün çalışma sorularıdır; resmî sınav sorularının kopyası değildir.
                </p>
                <h2 className="section-heading">Doğrulanmış A ve B Seviyesi Kaynaklar</h2>
                <ul className="source-registry-list">
                  {courseSources.map(src => (
                    <li key={src.id} className="source-registry-item">
                      <div>
                        <strong>
                          <a href={src.url} target="_blank" rel="noreferrer">
                            {src.title}
                          </a>
                        </strong>
                        <small>
                          {src.institution} · {src.tier} Seviyesi · Ünite {src.units} · Güncelleme: {src.updatedAt}
                        </small>
                      </div>
                      <span className="chapter-badge">{src.status === 'verified' ? 'Doğrulandı' : 'Kısmi'}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : !page ? (
              <>
                <h1>Bu liste boş.</h1>
                <p>Test çözdükçe burada tekrar edebileceğin sorular yer alacak.</p>
                <button className="text-action" onClick={() => go('home', 0)}>
                  Ünitelere dön <Icon name="right" />
                </button>
              </>
            ) : page.type === 'lesson' ? (
              (() => {
                const guide = getLessonGuide(courseId, page.m.n);
                return (
                  <LessonReader
                    key={`${courseId}-${page.m.n}-${page.part}`}
                    courseId={courseId}
                    moduleItem={page.m}
                    part={page.part}
                    guide={guide}
                    unitQuestions={u?.bank ?? []}
                    unitNumber={unit}
                    reduceMotion={reduceMotion}
                    onCorrectMiniCheck={questionId => {
                      const { stats, awarded } = awardMiniCheck(courseId, questionId);
                      setGamification(stats);
                      return awarded;
                    }}
                    onStartDuo={unitNum => go('duo', 0, 0, 1, { module: String(unitNum) })}
                  />
                );
              })()
            ) : page.type === 'example' ? (
              <>
                <p className="eyebrow">{page.m.n} · Çözümlü örnek</p>
                <h1>{page.m.title}</h1>
                <Code lines={page.m.code} />
                <button className="text-action" onClick={() => go('labs', 0, 0, 1, { module: page.m.n })}>
                  Dersin laboratuvarları <Icon name="right" />
                </button>
                {courseId === 'structures' && ['4.2', '4.4', '4.5', '7.3', '7.6', '8.2', '8.5'].includes(page.m.n) && <StudyVisual moduleId={page.m.n} />}
                {courseId === 'algorithms' && ['6.1', '6.3', '7.5'].includes(page.m.n) && <StudyVisual moduleId={page.m.n === '7.5' ? '7.3' : '4.2'} />}
                {hasConceptVisual(courseId, page.m.n) && <ConceptVisual course={courseId} moduleId={page.m.n} />}
                <p className="reading">{page.m.question}</p>
                <Reveal>
                  <p>{page.m.solution}</p>
                </Reveal>
              </>
            ) : page.type === 'note' ? (
              <>
                <p className="eyebrow">{page.m.n} · Sınav notu</p>
                <h1>{page.m.title}</h1>
                <p className="reading">{page.m.note}</p>
                <button className="text-action" onClick={() => startLearn(page.m)}>
                  Konuyu oku <Icon name="right" />
                </button>
              </>
            ) : (
              <>
                <div className="question-head">
                  <p className="eyebrow">
                    {isExam ? 'AÖF Deneme' : view === 'examPractice' ? 'Sınav benzeri · Ünite ' + page.q.module.split('.')[0] : 'Soru ' + (index + 1)}
                    {page.q.difficultyLevel ? ` · ${page.q.difficultyLevel}` : ''}
                  </p>
                  {!isExam && (
                    <button
                      className={'icon-button ' + (state.flags[page.q.id] ? 'flagged' : '')}
                      aria-label={state.flags[page.q.id] ? 'İşareti kaldır' : 'Daha sonra tekrar et'}
                      aria-pressed={!!state.flags[page.q.id]}
                      onClick={() => setState(s => ({ ...s, flags: { ...s.flags, [page.q.id]: !s.flags[page.q.id] } }))}
                    >
                      <Icon name="star" />
                    </button>
                  )}
                </div>
                <h1 className="question-title">{page.q.q.includes('\n') ? page.q.q.split('\n')[0] : page.q.q}</h1>
                {page.q.q.includes('\n') && <Code lines={page.q.q.split('\n').slice(1)} />}
                {page.q.exercise ? (
                  <Exercise
                    key={page.q.id}
                    task={page.q.exercise}
                    answer={typeof chosen === 'string' ? chosen : undefined}
                    locked={isExam ? !!exam?.finished : scope.current.logged}
                    submit={answer}
                  />
                ) : (
                  <div className="options" role="group" aria-label="Cevap seçenekleri">
                    {optionOrder.map((j, displayIndex) => {
                      const o = page.q.opts[j];
                      const status = answered ? (reveal ? (j === page.q.correct ? 'correct' : j === chosen ? 'wrong' : '') : j === chosen ? 'selected' : '') : '';
                      return (
                        <button key={j} className={'option ' + status} disabled={isExam && !!exam?.finished} aria-pressed={chosen === j} onClick={() => answer(j)}>
                          <span className="letter">{letters[displayIndex]}</span>
                          <span>{o}</span>
                          {status === 'correct' && <span className="answer-mark" aria-label="Doğru">✓</span>}
                          {status === 'wrong' && <span className="answer-mark" aria-label="Yanlış">×</span>}
                        </button>
                      );
                    })}
                  </div>
                )}

                {answered && reveal && (
                  <m.div initial={reduceMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={'feedback ' + (evaluate(page.q, chosen) ? 'good' : 'bad')} role="status">
                    <p>{evaluate(page.q, chosen) ? 'Doğru! Tam isabet.' : 'Seçtiğin yanıt tam uymadı — mantık farkına bakalım:'}</p>
                    {!evaluate(page.q, chosen) && typeof chosen === 'number' && page.q.wrongReasons?.[chosen] && (
                      <p className="wrong-reason-inline">{page.q.wrongReasons[chosen]}</p>
                    )}
                  </m.div>
                )}

                {!isExam && answered && !evaluate(page.q, chosen) && (
                  <div className="unit-actions">
                    <button
                      className="secondary"
                      onClick={() => {
                        const target = units.find(item => item.modules.some(lesson => lesson.n === page.q.module));
                        if (!target) return;
                        const match = lessonPages(target).findIndex(entry => entry.type === 'lesson' && entry.m.n === page.q.module);
                        go('learn', target.n, Math.max(0, match));
                      }}
                    >
                      İlgili konunun görsel anlatımını aç
                    </button>
                  </div>
                )}

                {!isExam && (
                  <details className="reveal visual-helper-drawer" onToggle={event => { if (event.currentTarget.open) scope.current.hints = 1; }}>
                    <summary>Görsel yardımcıyı aç<span className="plus" aria-hidden="true">+</span></summary>
                    <div className="explanation">
                      <GuideVisual kind={getLessonGuide(courseId, page.q.module).visualKind} />
                    </div>
                  </details>
                )}

                {reveal && (
                  <details className="reveal" onToggle={event => { if (event.currentTarget.open) scope.current.hints = 1; }}>
                    <summary>İpucunu göster</summary>
                    <div className="explanation">{hintFor(course, page.q)}</div>
                  </details>
                )}

                {reveal && (
                  <Reveal onReveal={() => { scope.current.hints = 1; }}>
                    <strong>Doğru yanıt: {page.q.exercise ? String(sampleAnswer(page.q)).replaceAll('|', ' → ') : letters[optionOrder.indexOf(page.q.correct)]}</strong>
                    <p>{page.q.explanation}</p>
                    {!!page.q.wrongReasons?.length && (
                      <ul className="wrong-reasons">
                        {optionOrder.map(
                          (idx, displayIndex) =>
                            idx !== page.q.correct &&
                            page.q.wrongReasons?.[idx] && (
                              <li key={idx}>
                                <strong>{letters[displayIndex]}:</strong> {page.q.wrongReasons[idx]}
                              </li>
                            ),
                        )}
                      </ul>
                    )}
                  </Reveal>
                )}

                {reveal && (
                  <details className="reveal source-transparency">
                    <summary>Kaynak ve doğrulama bilgisi<span className="plus" aria-hidden="true">+</span></summary>
                    <div className="explanation">
                      <p>
                        <strong>Tür:</strong> Özgün çalışma sorusu · Ünite {page.q.module.split('.')[0]} (Konu {page.q.module}) ·{' '}
                        <strong>Durum:</strong> {page.q.verified ? 'Kaynakla ilişkilendirilmiş; tam akademik denetim bekliyor' : 'Yapısal olarak denetlendi'}
                      </p>
                      {page.q.objective && (
                        <p>
                          <strong>Öğrenme kazanımı:</strong> {page.q.objective}
                        </p>
                      )}
                      {questionSource ? (
                        <p>
                          <strong>Dayanak kaynak:</strong>{' '}
                          <a href={questionSource.url} target="_blank" rel="noreferrer">
                            {questionSource.title}
                          </a>{' '}
                          ({questionSource.tier} Seviyesi · Güncelleme: {questionSource.updatedAt})
                        </p>
                      ) : (
                        <p>
                          <strong>Ders kaynağı:</strong> {course.source}
                        </p>
                      )}
                    </div>
                  </details>
                )}

                {isExam && exam && (
                  <ExamPalette
                    exam={exam}
                    index={index}
                    choose={selectExamPage}
                    seconds={seconds}
                    clearAnswer={clearCurrentExamAnswer}
                    finish={() => finish()}
                    mark={() =>
                      setState(s =>
                        s.exam
                          ? { ...s, exam: { ...s.exam, marked: { ...s.exam.marked, [page.q.id]: !s.exam.marked?.[page.q.id] } } }
                          : s,
                      )
                    }
                  />
                )}
              </>
            )}
          </m.div>
        </main>

        {page && (
          <footer className="page-nav">
            <div className="nav-inner">
              <button className="nav-button previous" onClick={() => step(-1)} aria-label={index === 0 ? 'Geri dön: ' + parentLabel : 'Önceki sayfa'}>
                <Icon name="left" />
                <span>{index === 0 ? 'Geri dön' : 'Önceki'}</span>
              </button>
              <span className="page-count" aria-label={'Sayfa ' + (index + 1) + ' / ' + pages.length}>
                {index + 1} <span>/</span> {pages.length}
              </span>
              <button
                className="nav-button next"
                onClick={() => step(1)}
                aria-label={index === pages.length - 1 ? (view === 'learn' ? 'Teste geç' : isExam ? (exam?.finished ? 'Sonuç' : 'Denemeyi bitir') : 'Tamam') : 'Sonraki sayfa'}
              >
                <span>{index === pages.length - 1 ? (view === 'learn' ? 'Teste geç' : isExam ? (exam?.finished ? 'Sonuç' : 'Bitir') : 'Tamam') : 'Sonraki'}</span>
                <Icon name="right" />
              </button>
            </div>
          </footer>
        )}
      </div>
    </LazyMotion>
  );
}
