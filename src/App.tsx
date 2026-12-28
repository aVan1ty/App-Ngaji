import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import React, { useEffect, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { LearningProvider, useLearning } from './context/LearningContext';
import { LESSON_BY_ID } from './data/curriculum';
import type { AppTab } from './types/learning';
import { stopAudio } from './utils/audio';
import { BelajarView } from './views/BelajarView';
import { KamusView } from './views/KamusView';
import { LatihanView } from './views/LatihanView';
import { LessonSessionView } from './views/LessonSessionView';
import { PengaturanView } from './views/PengaturanView';
import { ReviewSessionView } from './views/ReviewSessionView';

const AppContent: React.FC = () => {
  const { activeReviewItems } = useLearning();
  const [activeTab, setActiveTab] = useState<AppTab>('belajar');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [inReviewMode, setInReviewMode] = useState(false);
  const [traceLetterFromKamus, setTraceLetterFromKamus] = useState<string | null>(null);
  const [exitToastVisible, setExitToastVisible] = useState(false);

  const navStateRef = useRef({ activeTab, activeLessonId, inReviewMode });
  navStateRef.current = { activeTab, activeLessonId, inReviewMode };
  const lastBackPressRef = useRef(0);
  const exitToastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const listenerPromise = CapApp.addListener('backButton', () => {
      // 1. Tutup modal yang sedang terbuka terlebih dahulu
      if (document.querySelector('[role="dialog"]')) {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        return;
      }

      const { activeTab: tab, activeLessonId: lessonId, inReviewMode: reviewing } = navStateRef.current;

      // 2. Keluar dari sesi pelajaran
      if (lessonId !== null) {
        stopAudio();
        setActiveLessonId(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      // 3. Keluar dari sesi review
      if (reviewing) {
        stopAudio();
        setInReviewMode(false);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      // 4. Kembali ke tab Belajar
      if (tab !== 'belajar') {
        stopAudio();
        setActiveTab('belajar');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      // 5. Sudah di beranda: tekan 2x dalam 2 detik untuk keluar aplikasi
      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        void CapApp.exitApp();
      } else {
        lastBackPressRef.current = now;
        setExitToastVisible(true);
        if (exitToastTimerRef.current !== null) {
          window.clearTimeout(exitToastTimerRef.current);
        }
        exitToastTimerRef.current = window.setTimeout(() => {
          setExitToastVisible(false);
        }, 2000);
      }
    });

    return () => {
      if (exitToastTimerRef.current !== null) {
        window.clearTimeout(exitToastTimerRef.current);
      }
      void listenerPromise.then((handle) => handle.remove());
    };
  }, []);

  const activeLesson = activeLessonId ? LESSON_BY_ID[activeLessonId] : null;

  const handleSelectTab = (tab: AppTab) => {
    stopAudio();
    setActiveLessonId(null);
    setInReviewMode(false);
    setTraceLetterFromKamus(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenLesson = (lessonId: string) => {
    stopAudio();
    setInReviewMode(false);
    setActiveLessonId(lessonId);
    setActiveTab('belajar');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStartReview = () => {
    stopAudio();
    setActiveLessonId(null);
    setInReviewMode(true);
    setActiveTab('belajar');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePracticeTraceLetter = (letterId: string) => {
    stopAudio();
    setActiveLessonId(null);
    setInReviewMode(false);
    setTraceLetterFromKamus(letterId);
    setActiveTab('latihan');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const hideBottomNav = Boolean(activeLesson || inReviewMode);

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      hideBottomNav={hideBottomNav}
    >
      {activeLesson ? (
        <LessonSessionView
          lesson={activeLesson}
          onBack={() => {
            stopAudio();
            setActiveLessonId(null);
          }}
          onOpenLesson={handleOpenLesson}
        />
      ) : inReviewMode ? (
        <ReviewSessionView
          items={activeReviewItems}
          onBack={() => {
            stopAudio();
            setInReviewMode(false);
          }}
        />
      ) : activeTab === 'belajar' ? (
        <BelajarView
          onOpenLesson={handleOpenLesson}
          onStartReview={handleStartReview}
        />
      ) : activeTab === 'kamus' ? (
        <KamusView onPracticeTraceLetter={handlePracticeTraceLetter} />
      ) : activeTab === 'latihan' ? (
        <LatihanView
          key={traceLetterFromKamus || 'default'}
          initialTraceLetterId={traceLetterFromKamus}
        />
      ) : (
        <PengaturanView />
      )}

      {exitToastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-[10px] border border-border-control bg-card px-4 py-2.5 text-xs font-semibold text-ink-primary elevated-study"
        >
          Tekan kembali sekali lagi untuk keluar
        </div>
      )}
    </AppShell>
  );
};

export function App() {
  return (
    <LearningProvider>
      <AppContent />
    </LearningProvider>
  );
}

export default App;
