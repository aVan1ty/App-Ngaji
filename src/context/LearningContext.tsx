import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { GistAuthConfig, MissedItemRecord, ProgressData, SyncState, ThemeMode } from '../types/learning';
import { clearGistAuth, connectAndSyncGist, loadGistAuth } from '../utils/gistSync';
import {
  computeStreakCount,
  createDefaultProgress,
  getLocalDateString,
  isValidProgressData,
  loadProgress,
  saveProgress
} from '../utils/storage';

interface LearningContextValue {
  progress: ProgressData;
  gistAuth: GistAuthConfig;
  syncState: SyncState;
  syncMessage: string;
  activeReviewItems: MissedItemRecord[];
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setShowLatinDefault: (show: boolean) => void;
  setLastLessonId: (lessonId: string) => void;
  markLessonComplete: (lessonId: string, scorePercent: number) => void;
  recordQuizMistake: (item: { id: string; arabic: string; latin: string; audioId: string; hint: string }) => void;
  recordReviewResult: (itemId: string, isCorrect: boolean) => void;
  importProgressJson: (jsonText: string) => { ok: boolean; message: string };
  resetAllProgress: () => void;
  syncWithGist: (tokenOverride?: string, gistIdOverride?: string) => Promise<{ ok: boolean; message: string }>;
  disconnectGist: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());
  const [gistAuth, setGistAuth] = useState<GistAuthConfig>(() => loadGistAuth());
  const [syncState, setSyncState] = useState<SyncState>('idle');
  const [syncMessage, setSyncMessage] = useState<string>('');
  const syncTimerRef = useRef<number | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  // Terapkan tema ke elemen <html> dan meta theme-color
  useEffect(() => {
    const isDark = progress.settings.theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#121614' : '#0F766E');
    }
  }, [progress.settings.theme]);

  // Simpan perubahan lokal (offline-first)
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const syncWithGist = useCallback(
    async (tokenOverride?: string, gistIdOverride?: string): Promise<{ ok: boolean; message: string }> => {
      const token = (tokenOverride ?? gistAuth.token).trim();
      const gistId = (gistIdOverride ?? gistAuth.gistId).trim();

      if (!token) {
        const msg = 'Masukkan GitHub Personal Access Token (izin gist) terlebih dahulu.';
        setSyncState('error');
        setSyncMessage(msg);
        return { ok: false, message: msg };
      }

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        const msg = 'Perangkat sedang offline. Progress aman tersimpan lokal dan akan disinkronkan saat online.';
        setSyncState('error');
        setSyncMessage(msg);
        return { ok: false, message: msg };
      }

      setSyncState('syncing');
      setSyncMessage('Menyinkronkan progress dengan Secret GitHub Gist...');

      try {
        const result = await connectAndSyncGist(token, gistId, progressRef.current);
        setProgress(result.mergedProgress);
        setGistAuth({ token, gistId: result.gistId, lastSyncedAt: result.syncedAt });
        setSyncState('success');
        const msg = 'Progress berhasil disinkronkan dengan Secret GitHub Gist.';
        setSyncMessage(msg);
        return { ok: true, message: msg };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Gagal terhubung ke GitHub Gist.';
        setSyncState('error');
        setSyncMessage(msg);
        return { ok: false, message: msg };
      }
    },
    [gistAuth.token, gistAuth.gistId]
  );

  // Jadwalkan auto-sync background 2.5 detik setelah perubahan belajar
  const scheduleAutoSync = useCallback(() => {
    if (!gistAuth.token.trim()) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(() => {
      void syncWithGist();
    }, 2500);
  }, [gistAuth.token, syncWithGist]);

  // Startup sync jika token tersimpan dan sedang online
  useEffect(() => {
    if (gistAuth.token.trim() && (typeof navigator === 'undefined' || navigator.onLine)) {
      void syncWithGist();
    }
    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
    // Sengaja hanya dijalankan sekali saat mount awal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTheme = useCallback(
    (theme: ThemeMode) => {
      setProgress((prev) => ({
        ...prev,
        settings: { ...prev.settings, theme },
        updatedAt: new Date().toISOString()
      }));
      scheduleAutoSync();
    },
    [scheduleAutoSync]
  );

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === 'dark' ? 'light' : 'dark'
      },
      updatedAt: new Date().toISOString()
    }));
    scheduleAutoSync();
  }, [scheduleAutoSync]);

  const setShowLatinDefault = useCallback(
    (show: boolean) => {
      setProgress((prev) => ({
        ...prev,
        settings: { ...prev.settings, showLatinDefault: show },
        updatedAt: new Date().toISOString()
      }));
      scheduleAutoSync();
    },
    [scheduleAutoSync]
  );

  const setLastLessonId = useCallback((lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastLessonId: lessonId,
      updatedAt: new Date().toISOString()
    }));
  }, []);

  const markLessonComplete = useCallback(
    (lessonId: string, scorePercent: number) => {
      const today = getLocalDateString();
      const now = new Date().toISOString();
      setProgress((prev) => {
        const existing = prev.completedLessons[lessonId];
        const datesSet = new Set(prev.streak.studyDates);
        datesSet.add(today);
        const studyDates = Array.from(datesSet).sort();

        return {
          ...prev,
          lastLessonId: lessonId,
          completedLessons: {
            ...prev.completedLessons,
            [lessonId]: {
              completedAt: existing?.completedAt ?? now,
              bestScore: Math.max(existing?.bestScore ?? 0, scorePercent)
            }
          },
          streak: {
            count: computeStreakCount(studyDates),
            lastStudyDate: today,
            studyDates
          },
          updatedAt: now
        };
      });
      scheduleAutoSync();
    },
    [scheduleAutoSync]
  );

  const recordQuizMistake = useCallback(
    (item: { id: string; arabic: string; latin: string; audioId: string; hint: string }) => {
      const now = new Date().toISOString();
      setProgress((prev) => {
        const existing = prev.missedItems[item.id];
        return {
          ...prev,
          missedItems: {
            ...prev.missedItems,
            [item.id]: {
              ...item,
              wrongCount: (existing?.wrongCount ?? 0) + 1,
              rightStreak: 0,
              lastSeen: now
            }
          },
          updatedAt: now
        };
      });
      scheduleAutoSync();
    },
    [scheduleAutoSync]
  );

  const recordReviewResult = useCallback(
    (itemId: string, isCorrect: boolean) => {
      const now = new Date().toISOString();
      const today = getLocalDateString();
      setProgress((prev) => {
        const existing = prev.missedItems[itemId];
        if (!existing) return prev;
        const datesSet = new Set(prev.streak.studyDates);
        datesSet.add(today);
        const studyDates = Array.from(datesSet).sort();

        return {
          ...prev,
          missedItems: {
            ...prev.missedItems,
            [itemId]: {
              ...existing,
              wrongCount: isCorrect ? existing.wrongCount : existing.wrongCount + 1,
              rightStreak: isCorrect ? existing.rightStreak + 1 : 0,
              lastSeen: now
            }
          },
          streak: {
            count: computeStreakCount(studyDates),
            lastStudyDate: today,
            studyDates
          },
          updatedAt: now
        };
      });
      scheduleAutoSync();
    },
    [scheduleAutoSync]
  );

  const importProgressJson = useCallback((jsonText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!isValidProgressData(parsed)) {
        return { ok: false, message: 'Format file backup tidak sesuai dengan struktur N1tyHalal.' };
      }
      const next: ProgressData = {
        ...parsed,
        streak: {
          ...parsed.streak,
          count: computeStreakCount(parsed.streak.studyDates)
        },
        updatedAt: new Date().toISOString()
      };
      setProgress(next);
      return { ok: true, message: 'Data backup berhasil dipulihkan ke perangkat ini.' };
    } catch {
      return { ok: false, message: 'File tidak dapat dibaca sebagai JSON yang valid.' };
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    fresh.settings = progressRef.current.settings;
    setProgress(fresh);
    scheduleAutoSync();
  }, [scheduleAutoSync]);

  const disconnectGist = useCallback(() => {
    clearGistAuth();
    setGistAuth({ token: '', gistId: '', lastSyncedAt: null });
    setSyncState('idle');
    setSyncMessage('Koneksi Secret GitHub Gist diputuskan. Progress lokal tetap aman.');
  }, []);

  const activeReviewItems = useMemo(
    () =>
      Object.values(progress.missedItems)
        .filter((item) => item.wrongCount > 0 && item.rightStreak < 2)
        .sort((a, b) => b.wrongCount - a.wrongCount),
    [progress.missedItems]
  );

  const value = useMemo<LearningContextValue>(
    () => ({
      progress,
      gistAuth,
      syncState,
      syncMessage,
      activeReviewItems,
      setTheme,
      toggleTheme,
      setShowLatinDefault,
      setLastLessonId,
      markLessonComplete,
      recordQuizMistake,
      recordReviewResult,
      importProgressJson,
      resetAllProgress,
      syncWithGist,
      disconnectGist
    }),
    [
      progress,
      gistAuth,
      syncState,
      syncMessage,
      activeReviewItems,
      setTheme,
      toggleTheme,
      setShowLatinDefault,
      setLastLessonId,
      markLessonComplete,
      recordQuizMistake,
      recordReviewResult,
      importProgressJson,
      resetAllProgress,
      syncWithGist,
      disconnectGist
    ]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
}
