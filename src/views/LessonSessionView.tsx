import React, { useEffect, useState } from 'react';
import { ArrowLeftIcon, CheckCircleIcon, VolumeIcon } from '../components/Icons';
import { TracingCanvas } from '../components/TracingCanvas';
import { useLearning } from '../context/LearningContext';
import { LESSONS } from '../data/curriculum';
import type { Lesson, LessonMode } from '../types/learning';
import { playAudio, subscribeAudioState } from '../utils/audio';

interface LessonSessionViewProps {
  lesson: Lesson;
  onBack: () => void;
  onOpenLesson: (lessonId: string) => void;
}

const MODE_TABS: { id: LessonMode; label: string }[] = [
  { id: 'materi', label: 'Materi' },
  { id: 'baca', label: 'Latihan Baca' },
  { id: 'quiz', label: 'Quiz Cepat' },
  { id: 'coret', label: 'Latihan Coret' }
];

export const LessonSessionView: React.FC<LessonSessionViewProps> = ({
  lesson,
  onBack,
  onOpenLesson
}) => {
  const { progress, markLessonComplete, recordQuizMistake, setLastLessonId } = useLearning();
  const [mode, setMode] = useState<LessonMode>('materi');
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [showLatin, setShowLatin] = useState<boolean>(progress.settings.showLatinDefault);

  // State untuk Quiz Cepat
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // State untuk Latihan Coret
  const [tracingIdx, setTracingIdx] = useState(0);

  useEffect(() => {
    setLastLessonId(lesson.id);
    setMode('materi');
    setQuizIdx(0);
    setSelectedOptId(null);
    setCorrectCount(0);
    setQuizFinished(false);
    setTracingIdx(0);
    setShowLatin(progress.settings.showLatinDefault);
  }, [lesson.id, progress.settings.showLatinDefault, setLastLessonId]);

  useEffect(() => subscribeAudioState(setActiveAudioId), []);

  const currentLessonIndex = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = currentLessonIndex >= 0 ? LESSONS[currentLessonIndex + 1] : undefined;

  const currentQuestion = lesson.quizQuestions[quizIdx];
  const currentTrace = lesson.tracingTargets[tracingIdx] ?? lesson.tracingTargets[0];

  const handleSelectOption = (optionId: string) => {
    if (selectedOptId !== null || !currentQuestion) return;
    setSelectedOptId(optionId);
    const isCorrect = optionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    } else {
      recordQuizMistake(currentQuestion.reviewItem);
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx + 1 < lesson.quizQuestions.length) {
      setQuizIdx((prev) => prev + 1);
      setSelectedOptId(null);
    } else {
      const total = Math.max(1, lesson.quizQuestions.length);
      const scorePercent = Math.round((correctCount / total) * 100);
      markLessonComplete(lesson.id, scorePercent);
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIdx(0);
    setSelectedOptId(null);
    setCorrectCount(0);
    setQuizFinished(false);
  };

  const handleAudio = (audioId: string, fallbackText?: string) => {
    void playAudio(audioId, fallbackText);
  };

  return (
    <div className="space-y-6">
      {/* Header sesi pelajaran */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-border-subtle bg-card px-3.5 text-sm font-semibold text-ink-primary hover:bg-subtle"
        >
          <ArrowLeftIcon size={18} />
          <span>Kembali ke Peta Belajar</span>
        </button>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emeraldBrand">
            Tahap {lesson.stageId}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-primary">
            {lesson.title}
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{lesson.conceptNote}</p>
        </div>
      </div>

      {/* Tab 4 langkah belajar */}
      <div
        role="tablist"
        aria-label="Mode belajar dalam sesi"
        className="grid grid-cols-2 gap-1.5 rounded-[12px] border border-border-subtle bg-subtle p-1.5 sm:grid-cols-4"
      >
        {MODE_TABS.map((tab) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(tab.id)}
              className={`min-h-[44px] rounded-[9px] px-3 text-sm font-semibold transition-colors ${
                active
                  ? 'bg-card text-emeraldBrand shadow-sm'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: MATERI ================= */}
      {mode === 'materi' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {lesson.studyCards.map((card) => {
              const playing = activeAudioId === card.audioId;
              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-card p-5 elevated-study"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-base font-bold text-ink-primary">{card.title}</h2>
                      <button
                        type="button"
                        onClick={() => handleAudio(card.audioId, card.arabic)}
                        aria-label={`Putar suara ${card.title}`}
                        className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[10px] border px-3 text-xs font-bold ${
                          playing
                            ? 'border-emeraldBrand bg-emeraldBrand text-emeraldBrand-on'
                            : 'border-border-control bg-card text-ink-primary hover:bg-subtle'
                        }`}
                      >
                        <VolumeIcon size={16} />
                        <span>{playing ? 'Berhenti' : 'Dengar'}</span>
                      </button>
                    </div>

                    <div className="my-4 flex flex-col items-center rounded-[12px] bg-subtle px-4 py-5 text-center">
                      <span
                        className="font-arabic-reading text-ink-primary"
                        lang="ar"
                        style={{ fontSize: card.arabic.length > 10 ? 'clamp(2.2rem, 5vw, 3rem)' : 'clamp(3.25rem, 7vw, 4.4rem)' }}
                      >
                        {card.arabic}
                      </span>
                      <span className="mt-1 text-base font-bold text-amberAccent">{card.latin}</span>
                    </div>

                    <p className="text-sm leading-relaxed text-ink-secondary">{card.tip}</p>

                    {card.confusedWith && (
                      <div className="mt-3 rounded-[10px] border border-amberAccent/30 bg-amberAccent-soft/60 px-3.5 py-2.5 text-xs leading-relaxed text-ink-primary">
                        <span className="font-bold text-amberAccent-ink">Perhatikan bedanya: </span>
                        {card.confusedWith}
                      </div>
                    )}
                  </div>

                  {card.forms && (
                    <div className="mt-4 border-t border-border-subtle pt-3.5">
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-semibold text-ink-secondary">Bentuk sambung</span>
                        {card.forms.nonConnector && (
                          <span className="rounded-md bg-amberAccent-soft px-2 py-0.5 text-[11px] font-bold text-amberAccent-ink">
                            Pemutus ke kiri
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center" dir="rtl">
                        {[
                          { label: 'Tunggal', glyph: card.forms.isolated },
                          { label: 'Awal', glyph: card.forms.initial },
                          { label: 'Tengah', glyph: card.forms.medial },
                          { label: 'Akhir', glyph: card.forms.final }
                        ].map((f) => (
                          <div key={f.label} className="rounded-[8px] border border-border-subtle bg-surface px-1 py-1.5">
                            <span className="font-arabic-reading block text-2xl leading-snug text-ink-primary" lang="ar">
                              {f.glyph}
                            </span>
                            <span className="block text-[11px] text-ink-secondary" dir="ltr">
                              {f.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setMode('baca')}
              className="min-h-[48px] rounded-[10px] bg-emeraldBrand px-6 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
            >
              Lanjut ke Latihan Baca
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 2: LATIHAN BACA (GAYA IQRO) ================= */}
      {mode === 'baca' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-border-subtle bg-card px-4 py-3.5">
            <p className="text-sm text-ink-secondary">
              Ketuk kotak mana saja dari kanan ke kiri untuk mendengar bacaannya.
            </p>
            <button
              type="button"
              role="switch"
              aria-checked={showLatin}
              onClick={() => setShowLatin((prev) => !prev)}
              className={`min-h-[44px] rounded-[10px] border px-4 text-sm font-semibold ${
                showLatin
                  ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                  : 'border-border-control bg-card text-ink-primary hover:bg-subtle'
              }`}
            >
              {showLatin ? 'Sembunyikan Teks Latin' : 'Tampilkan Teks Latin'}
            </button>
          </div>

          <div className="space-y-3">
            {lesson.iqroRows.map((row, rowIdx) => (
              <div
                key={`row-${rowIdx}`}
                className="rounded-[14px] border border-border-subtle bg-card p-3 sm:p-4"
              >
                <div
                  className="grid gap-2.5"
                  dir="rtl"
                  style={{
                    gridTemplateColumns:
                      row.length <= 2
                        ? 'repeat(auto-fit, minmax(220px, 1fr))'
                        : 'repeat(auto-fit, minmax(125px, 1fr))'
                  }}
                >
                  {row.map((item) => {
                    const playing = activeAudioId === item.audioId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAudio(item.audioId, item.arabic)}
                        className={`flex min-h-[104px] flex-col items-center justify-center rounded-[12px] border px-3 py-3 text-center transition-colors ${
                          playing
                            ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                            : 'border-border-subtle bg-surface text-ink-primary hover:border-emeraldBrand hover:bg-subtle'
                        }`}
                      >
                        <span
                          className="font-arabic-reading"
                          lang="ar"
                          style={{
                            fontSize: item.arabic.length > 14 ? 'clamp(1.75rem, 4.5vw, 2.3rem)' : 'clamp(2.35rem, 6vw, 3.2rem)',
                            lineHeight: 1.9
                          }}
                        >
                          {item.arabic}
                        </span>
                        {showLatin && (
                          <span className="mt-1 text-xs font-semibold text-ink-secondary" dir="ltr">
                            {item.latin}
                          </span>
                        )}
                        {item.note && (
                          <span className="mt-1 rounded bg-amberAccent-soft px-2 py-0.5 text-[11px] font-bold text-amberAccent-ink" dir="ltr">
                            {item.note}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => setMode('materi')}
              className="min-h-[48px] rounded-[10px] border border-border-control bg-card px-5 text-sm font-semibold text-ink-primary hover:bg-subtle"
            >
              Kembali ke Materi
            </button>
            <button
              type="button"
              onClick={() => setMode('quiz')}
              className="min-h-[48px] rounded-[10px] bg-emeraldBrand px-6 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
            >
              Mulai Quiz Cepat
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 3: QUIZ CEPAT ================= */}
      {mode === 'quiz' && (
        <div className="rounded-[14px] border border-border-subtle bg-card p-5 elevated-study sm:p-7">
          {quizFinished ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emeraldBrand-soft text-emeraldBrand-ink">
                <CheckCircleIcon size={28} />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold text-ink-primary">Sesi Selesai</h2>
                <p className="text-sm text-ink-secondary">
                  Kamu menjawab benar {correctCount} dari {lesson.quizQuestions.length} soal ({Math.round((correctCount / Math.max(1, lesson.quizQuestions.length)) * 100)}%).
                </p>
                {correctCount < lesson.quizQuestions.length && (
                  <p className="text-sm text-amberAccent-ink">
                    Soal yang belum tepat sudah masuk ke kartu Review Huruf Sulit di halaman Belajar.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="min-h-[46px] rounded-[10px] border border-border-control bg-card px-5 text-sm font-semibold text-ink-primary hover:bg-subtle"
                >
                  Ulangi Quiz
                </button>
                <button
                  type="button"
                  onClick={() => setMode('coret')}
                  className="min-h-[46px] rounded-[10px] border border-emeraldBrand bg-emeraldBrand-soft px-5 text-sm font-bold text-emeraldBrand-ink hover:opacity-90"
                >
                  Coba Latihan Coret
                </button>
                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(nextLesson.id)}
                    className="min-h-[46px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
                  >
                    Lanjut: {nextLesson.title}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBack}
                    className="min-h-[46px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
                  >
                    Kembali ke Peta Belajar
                  </button>
                )}
              </div>
            </div>
          ) : (
            currentQuestion && (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs font-semibold text-ink-secondary">
                  <span>
                    Soal {quizIdx + 1} dari {lesson.quizQuestions.length}
                  </span>
                  <span>Benar sementara: {correctCount}</span>
                </div>

                <div className="space-y-4 text-center">
                  <h2 className="text-lg font-bold text-ink-primary">{currentQuestion.prompt}</h2>

                  {currentQuestion.arabicDisplay && (
                    <div className="mx-auto max-w-md rounded-[12px] bg-subtle px-4 py-5">
                      <span
                        className="font-arabic-reading text-ink-primary"
                        lang="ar"
                        style={{
                          fontSize:
                            currentQuestion.arabicDisplay.length > 14
                              ? 'clamp(2rem, 5vw, 2.75rem)'
                              : 'clamp(3.25rem, 8vw, 4.5rem)'
                        }}
                      >
                        {currentQuestion.arabicDisplay}
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleAudio(currentQuestion.audioId, currentQuestion.reviewItem.arabic)}
                    className={`inline-flex min-h-[48px] items-center gap-2 rounded-[10px] border px-5 text-sm font-bold ${
                      activeAudioId === currentQuestion.audioId
                        ? 'border-emeraldBrand bg-emeraldBrand text-emeraldBrand-on'
                        : 'border-border-control bg-card text-ink-primary hover:bg-subtle'
                    }`}
                  >
                    <VolumeIcon size={18} />
                    <span>{activeAudioId === currentQuestion.audioId ? 'Memutar Suara...' : 'Putar Audio Soal'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = selectedOptId === opt.id;
                    const isCorrect = opt.id === currentQuestion.correctOptionId;
                    let cls = 'border-border-control bg-surface text-ink-primary hover:border-emeraldBrand hover:bg-subtle';
                    if (selectedOptId !== null) {
                      if (isCorrect) {
                        cls = 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink';
                      } else if (isSelected) {
                        cls = 'border-danger bg-danger-soft text-danger';
                      } else {
                        cls = 'border-border-subtle bg-surface text-ink-secondary opacity-70';
                      }
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={selectedOptId !== null}
                        onClick={() => handleSelectOption(opt.id)}
                        className={`flex min-h-[64px] flex-col items-center justify-center rounded-[12px] border px-4 py-3 text-center transition-colors ${cls}`}
                      >
                        {opt.arabic && (
                          <span className="font-arabic-reading text-3xl leading-snug" lang="ar">
                            {opt.arabic}
                          </span>
                        )}
                        <span className="text-sm font-bold">{opt.label}</span>
                        {opt.sublabel && <span className="text-xs opacity-85">{opt.sublabel}</span>}
                      </button>
                    );
                  })}
                </div>

                {selectedOptId !== null && (
                  <div
                    role="status"
                    className={`rounded-[12px] border p-4 text-sm leading-relaxed ${
                      selectedOptId === currentQuestion.correctOptionId
                        ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                        : 'border-danger bg-danger-soft text-ink-primary'
                    }`}
                  >
                    <p className="font-bold">
                      {selectedOptId === currentQuestion.correctOptionId
                        ? 'Benar.'
                        : 'Belum tepat. Huruf ini ditambahkan ke Review Huruf Sulit.'}
                    </p>
                    <p className="mt-1">{currentQuestion.explanation}</p>
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="min-h-[44px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
                      >
                        {quizIdx + 1 < lesson.quizQuestions.length ? 'Soal Berikutnya' : 'Lihat Hasil Quiz'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* ================= TAB 4: LATIHAN CORET ================= */}
      {mode === 'coret' && currentTrace && (
        <div className="space-y-4 rounded-[14px] border border-border-subtle bg-card p-5 sm:p-6">
          {lesson.tracingTargets.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {lesson.tracingTargets.map((target, idx) => (
                <button
                  key={target.label}
                  type="button"
                  aria-pressed={tracingIdx === idx}
                  onClick={() => setTracingIdx(idx)}
                  className={`min-h-[44px] rounded-[10px] border px-3.5 text-sm font-semibold ${
                    tracingIdx === idx
                      ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                      : 'border-border-subtle bg-surface text-ink-primary hover:bg-subtle'
                  }`}
                >
                  {target.label}
                </button>
              ))}
            </div>
          )}

          <TracingCanvas
            arabic={currentTrace.arabic}
            label={currentTrace.label}
            hint={currentTrace.hint}
            audioId={currentTrace.audioId}
          />
        </div>
      )}
    </div>
  );
};
