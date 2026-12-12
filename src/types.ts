import type { Answer, Exercise } from './assessment';
import type { ExamSettings } from './exams';
import type { CardEdit, CardReview } from './review';
import type { Attempt } from './progress';

export type ReliabilityTier = 'A' | 'B' | 'C';
export type VerificationStatus = 'verified' | 'partially-verified' | 'unverified';

export type SourceEntry = {
  id: string;
  title: string;
  institution: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
  accessedAt: string;
  academicYear: string;
  courseId: string;
  units: string;
  tier: ReliabilityTier;
  status: VerificationStatus;
  license: string;
};

export type Module = {
  n: string;
  title: string;
  pages: string;
  paras: string[];
  code: string[];
  note: string;
  question: string;
  solution: string;
  everyday: string;
};

export type Question = {
  id: string;
  module: string;
  kind: string;
  q: string;
  opts: string[];
  correct: number;
  explanation: string;
  exercise?: Exercise;
  originalOptions?: number[];
  difficultyLevel?: 'temel' | 'orta' | 'ileri';
  objective?: string;
  sourceId?: string;
  verified?: boolean;
  wrongReasons?: string[];
  origin?: string;
  hint?: string;
};

export type FinalExamPreset = {
  id: string;
  courseId: string;
  title: string;
  focus: string;
  minutes: number;
  penalty: number;
  questions: Question[];
};

export type Unit = { n: number; title: string; pages: string; goal: string; modules: Module[]; bank: Question[] };
export type Course = {
  id: string;
  code?: string;
  title: string;
  midtermUnits?: number[];
  finalUnits?: number[];
  units: Unit[] | null;
  source?: string;
  examPractice?: Question[];
};
export type Page = { type: 'lesson'; m: Module; part: number } | { type: 'example'; m: Module } | { type: 'note'; m: Module } | { type: 'question'; q: Question };
export type View =
  | 'home'
  | 'unit'
  | 'learn'
  | 'test'
  | 'notes'
  | 'wrong'
  | 'flags'
  | 'exam'
  | 'examIntro'
  | 'examPractice'
  | 'result'
  | 'source'
  | 'analysis'
  | 'labs'
  | 'review'
  | 'practice'
  | 'duo'
  | 'map'
  | 'settings'
  | 'feynman'
  | 'parsons'
  | 'flowlab'
  | 'mathlab'
  | 'pylab';
export type Route = { view: View; unit: number; index: number; dir: number; ids?: string[]; module?: string; until?: number };
export type Exam = {
  session?: string;
  ids: string[];
  answers: Record<string, Answer>;
  finished: boolean;
  index: number;
  questions?: Question[];
  marked?: Record<string, boolean>;
  timings?: Record<string, number>;
  seed?: number;
  config?: ExamSettings;
  startedAt?: number;
  deadline?: number;
  version?: number;
};
export type StudyState = {
  events?: Attempt[];
  resetAt?: number;
  reduceMotion?: boolean;
  examHistory?: Exam[];
  examDrafts?: Exam[];
  cardEdits?: Record<string, CardEdit>;
  cardReviews?: Record<string, CardReview>;
  answers: Record<string, Answer>;
  wrong: Record<string, boolean>;
  flags: Record<string, boolean>;
  read: Record<string, boolean>;
  resume: Record<number, number>;
  theme: 'light' | 'dark';
  size: number;
  exam: Exam | null;
  last: { view: 'learn' | 'test'; unit: number; index: number } | null;
};
