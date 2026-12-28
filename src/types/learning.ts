export type ThemeMode = 'light' | 'dark';

export type AppTab = 'belajar' | 'kamus' | 'latihan' | 'pengaturan';

export type LessonMode = 'materi' | 'baca' | 'quiz' | 'coret';

export interface VowelVariant {
  arabic: string;
  latin: string;
  audioId: string;
}

export interface LetterForms {
  isolated: string;
  initial: string;
  medial: string;
  final: string;
  nonConnector?: boolean;
}

export interface HijaiyahLetter {
  id: string;
  order: number;
  name: string;
  isolated: string;
  vowels: {
    fathah: VowelVariant;
    kasrah: VowelVariant;
    dhammah: VowelVariant;
  };
  forms: LetterForms;
  makhrajTip: string;
  confusedWith: string;
}

export interface StudyCard {
  id: string;
  arabic: string;
  latin: string;
  title: string;
  tip: string;
  confusedWith?: string;
  forms?: LetterForms;
  highlightNote?: string;
  audioId: string;
  reviewRefId: string;
}

export interface IqroDrillItem {
  id: string;
  arabic: string;
  latin: string;
  audioId: string;
  note?: string;
}

export interface QuizOption {
  id: string;
  label: string;
  arabic?: string;
  sublabel?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'audio_to_arabic' | 'arabic_to_latin';
  prompt: string;
  arabicDisplay?: string;
  audioId: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  reviewItem: {
    id: string;
    arabic: string;
    latin: string;
    audioId: string;
    hint: string;
  };
}

export interface TracingTarget {
  label: string;
  arabic: string;
  hint: string;
  audioId?: string;
}

export interface Lesson {
  id: string;
  stageId: number;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  conceptNote: string;
  studyCards: StudyCard[];
  iqroRows: IqroDrillItem[][];
  quizQuestions: QuizQuestion[];
  tracingTargets: TracingTarget[];
}

export interface Stage {
  id: number;
  title: string;
  description: string;
}

export interface CompletedLessonRecord {
  completedAt: string;
  bestScore: number;
}

export interface MissedItemRecord {
  id: string;
  arabic: string;
  latin: string;
  audioId: string;
  hint: string;
  wrongCount: number;
  rightStreak: number;
  lastSeen: string;
}

export interface ProgressData {
  version: 1;
  completedLessons: Record<string, CompletedLessonRecord>;
  lastLessonId: string;
  streak: {
    count: number;
    lastStudyDate: string | null;
    studyDates: string[];
  };
  missedItems: Record<string, MissedItemRecord>;
  settings: {
    theme: ThemeMode;
    showLatinDefault: boolean;
  };
  updatedAt: string;
}

export interface GistAuthConfig {
  token: string;
  gistId: string;
  lastSyncedAt: string | null;
}

export type SyncState = 'idle' | 'syncing' | 'success' | 'error';
