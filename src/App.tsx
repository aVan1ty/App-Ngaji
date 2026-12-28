import React, { useState } from 'react';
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
