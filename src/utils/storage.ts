import type { ProgressData } from '../types/learning';

export const PROGRESS_STORAGE_KEY = 'n1tyhalal_progress_v1';

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function computeStreakCount(studyDates: string[]): number {
  if (studyDates.length === 0) return 0;
  const uniqueSet = new Set(studyDates);
  const today = new Date();
  const todayStr = getLocalDateString(today);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayStr = getLocalDateString(yesterday);

  let cursor: Date;
  if (uniqueSet.has(todayStr)) {
    cursor = today;
  } else if (uniqueSet.has(yesterdayStr)) {
    cursor = yesterday;
  } else {
    return 0;
  }

  let count = 0;
  while (uniqueSet.has(getLocalDateString(cursor))) {
    count += 1;
    cursor = new Date(cursor);
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

export function createDefaultProgress(): ProgressData {
  return {
    version: 1,
    completedLessons: {},
    lastLessonId: 't1-1',
    streak: {
      count: 0,
      lastStudyDate: null,
      studyDates: []
    },
    missedItems: {},
    settings: {
      theme: 'light',
      showLatinDefault: true
    },
    updatedAt: new Date().toISOString()
  };
}

export function isValidProgressData(value: unknown): value is ProgressData {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<ProgressData>;
  return (
    v.version === 1 &&
    typeof v.completedLessons === 'object' &&
    v.completedLessons !== null &&
    typeof v.lastLessonId === 'string' &&
    typeof v.streak === 'object' &&
    v.streak !== null &&
    Array.isArray(v.streak.studyDates) &&
    typeof v.missedItems === 'object' &&
    v.missedItems !== null &&
    typeof v.settings === 'object' &&
    v.settings !== null &&
    (v.settings.theme === 'light' || v.settings.theme === 'dark') &&
    typeof v.settings.showLatinDefault === 'boolean' &&
    typeof v.updatedAt === 'string'
  );
}

export function loadProgress(): ProgressData {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw);
    if (!isValidProgressData(parsed)) return createDefaultProgress();
    return {
      ...parsed,
      streak: {
        ...parsed.streak,
        count: computeStreakCount(parsed.streak.studyDates)
      }
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(data: ProgressData): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Abaikan jika quota storage penuh
  }
}

export function mergeProgress(local: ProgressData, remote: ProgressData): ProgressData {
  // Union pelajaran selesai, simpan skor tertinggi
  const completedLessons: ProgressData['completedLessons'] = { ...remote.completedLessons };
  for (const [lessonId, rec] of Object.entries(local.completedLessons)) {
    const existing = completedLessons[lessonId];
    if (!existing) {
      completedLessons[lessonId] = rec;
    } else {
      completedLessons[lessonId] = {
        bestScore: Math.max(existing.bestScore, rec.bestScore),
        completedAt: existing.completedAt < rec.completedAt ? existing.completedAt : rec.completedAt
      };
    }
  }

  // Union tanggal belajar & hitung ulang streak secara lokal
  const studyDatesSet = new Set([...remote.streak.studyDates, ...local.streak.studyDates]);
  const studyDates = Array.from(studyDatesSet).sort();
  const lastStudyDate = studyDates.length > 0 ? studyDates[studyDates.length - 1] : null;

  // Gabung antrean Review Huruf Sulit berdasarkan lastSeen terbaru
  const missedItems: ProgressData['missedItems'] = { ...remote.missedItems };
  for (const [itemId, localItem] of Object.entries(local.missedItems)) {
    const remoteItem = missedItems[itemId];
    if (!remoteItem || localItem.lastSeen >= remoteItem.lastSeen) {
      missedItems[itemId] = localItem;
    }
  }

  const localIsNewer = local.updatedAt >= remote.updatedAt;

  return {
    version: 1,
    completedLessons,
    lastLessonId: localIsNewer ? local.lastLessonId : remote.lastLessonId,
    streak: {
      count: computeStreakCount(studyDates),
      lastStudyDate,
      studyDates
    },
    missedItems,
    settings: localIsNewer ? local.settings : remote.settings,
    updatedAt: new Date().toISOString()
  };
}
