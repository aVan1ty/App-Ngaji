import React, { useMemo, useState } from 'react';
import { CheckCircleIcon, VolumeIcon } from '../components/Icons';
import { TracingCanvas } from '../components/TracingCanvas';
import { useLearning } from '../context/LearningContext';
import { LESSONS } from '../data/curriculum';
import { HIJAIYAH_BY_ID, HIJAIYAH_LETTERS } from '../data/hijaiyah';
import type { QuizQuestion } from '../types/learning';
import { playAudio } from '../utils/audio';

interface LatihanViewProps {
  initialTraceLetterId?: string | null;
}

type PracticeTab = 'quiz' | 'coret';
type QuizScope = 'learned' | 'all_letters' | 'review';

function buildRandomQuiz(scope: QuizScope, completedIds: string[], reviewIds: string[]): QuizQuestion[] {
  let pool: QuizQuestion[] = [];

  if (scope === 'learned') {
    for (const lesson of LESSONS) {
      if (completedIds.includes(lesson.id)) {
        pool.push(...lesson.quizQuestions);
      }
    }
  } else if (scope === 'review') {
    const revSet = new Set(reviewIds);
    for (const lesson of LESSONS) {
      pool.push(...lesson.quizQuestions.filter((q) => revSet.has(q.reviewItem.id)));
    }
  }

  if (scope === 'all_letters' || pool.length === 0) {
    pool = HIJAIYAH_LETTERS.map((l, idx) => {
      const distractors = HIJAIYAH_LETTERS.filter((x) => x.id !== l.id)
        .slice((idx * 3) % 24, ((idx * 3) % 24) + 3);
      const opts = [l, ...distractors];
      const rotated = opts.map((_, i) => opts[(i + idx) % opts.length]);
      const isAudio = idx % 2 === 0;
      return {
        id: `free-${l.id}`,
        type: isAudio ? 'audio_to_arabic' : 'arabic_to_latin',
        prompt: isAudio
          ? 'Putar audio lalu pilih huruf yang sesuai.'
          : 'Bagaimana bunyi huruf Hijaiyah ini?',
        arabicDisplay: isAudio ? undefined : l.vowels.fathah.arabic,
        audioId: l.vowels.fathah.audioId,
        options: rotated.map((o) =>
          isAudio
            ? { id: o.id, label: o.name, arabic: o.vowels.fathah.arabic }
            : { id: o.id, label: o.vowels.fathah.latin, sublabel: o.name }
        ),
        correctOptionId: l.id,
        explanation: `${l.vowels.fathah.arabic} adalah huruf ${l.name}, dibaca "${l.vowels.fathah.latin}".`,
        reviewItem: {
          id: l.vowels.fathah.audioId,
          arabic: l.vowels.fathah.arabic,
          latin: l.vowels.fathah.latin,
          audioId: l.vowels.fathah.audioId,
          hint: l.makhrajTip
        }
      };
    });
  }

  // Acak urutan dengan Fisher-Yates
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 10);
}

export const LatihanView: React.FC<LatihanViewProps> = ({ initialTraceLetterId }) => {
  const { progress, activeReviewItems, recordQuizMistake } = useLearning();
  const [tab, setTab] = useState<PracticeTab>(initialTraceLetterId ? 'coret' : 'quiz');
  const [scope, setScope] = useState<QuizScope>('all_letters');
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const [traceLetterId, setTraceLetterId] = useState<string>(initialTraceLetterId || 'alif');
  const selectedLetter = HIJAIYAH_BY_ID[traceLetterId] ?? HIJAIYAH_LETTERS[0];

  const completedIds = useMemo(() => Object.keys(progress.completedLessons), [progress.completedLessons]);

  const startQuiz = (chosenScope: QuizScope) => {
    const built = buildRandomQuiz(
      chosenScope,
      completedIds,
      activeReviewItems.map((i) => i.id)
    );
    setScope(chosenScope);
    setQuestions(built);
    setQIdx(0);
    setSelectedId(null);
    setScore(0);
    setFinished(false);
  };

  const currentQuestion = questions ? questions[qIdx] : null;

  const handleAnswer = (optId: string) => {
    if (selectedId !== null || !currentQuestion) return;
    setSelectedId(optId);
    if (optId === currentQuestion.correctOptionId) {
      setScore((s) => s + 1);
    } else {
      recordQuizMistake(currentQuestion.reviewItem);
    }
  };

  const handleNext = () => {
    if (!questions) return;
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setSelectedId(null);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
          Latihan Bebas
        </h1>
        <p className="text-sm text-ink-secondary">
          Asah pendengaran dengan quiz acak atau biasakan tangan menulis seluruh 28 huruf Hijaiyah.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Jenis latihan bebas"
        className="grid max-w-md grid-cols-2 gap-1.5 rounded-[12px] border border-border-subtle bg-subtle p-1.5"
      >
        {[
          { id: 'quiz' as PracticeTab, label: 'Quiz Acak' },
          { id: 'coret' as PracticeTab, label: 'Coret Bebas 28 Huruf' }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`min-h-[44px] rounded-[9px] px-3 text-sm font-semibold ${
              tab === item.id ? 'bg-card text-emeraldBrand shadow-sm' : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'quiz' ? (
        !questions ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-card p-5">
              <div>
                <h2 className="text-base font-bold text-ink-primary">Semua 28 Huruf Dasar</h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  10 soal acak bunyi fathah dari Alif sampai Ya. Cocok untuk pemanasan harian.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startQuiz('all_letters')}
                className="mt-5 min-h-[44px] w-full rounded-[10px] bg-emeraldBrand px-4 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
              >
                Mulai 10 Soal Acak
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-card p-5">
              <div>
                <h2 className="text-base font-bold text-ink-primary">Materi Sudah Selesai</h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  {completedIds.length > 0
                    ? `Campuran soal dari ${completedIds.length} pelajaran yang sudah kamu selesaikan.`
                    : 'Belum ada pelajaran yang selesai. Jika dimulai sekarang, latihan memakai 28 huruf dasar.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => startQuiz('learned')}
                className="mt-5 min-h-[44px] w-full rounded-[10px] border border-border-control bg-card px-4 text-sm font-semibold text-ink-primary hover:bg-subtle"
              >
                Mulai Quiz Materi
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-[14px] border border-border-subtle bg-card p-5">
              <div>
                <h2 className="text-base font-bold text-ink-primary">Khusus Huruf Sulit</h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  {activeReviewItems.length > 0
                    ? `Fokus mengulang ${activeReviewItems.length} item yang sempat keliru di quiz.`
                    : 'Antrean kosong saat ini. Belum ada kesalahan yang tercatat.'}
                </p>
              </div>
              <button
                type="button"
                disabled={activeReviewItems.length === 0}
                onClick={() => startQuiz('review')}
                className="mt-5 min-h-[44px] w-full rounded-[10px] border border-amberAccent bg-amberAccent-soft px-4 text-sm font-bold text-amberAccent-ink hover:opacity-90"
              >
                Latih Huruf Sulit
              </button>
            </div>
          </div>
        ) : finished ? (
          <div className="space-y-4 rounded-[14px] border border-border-subtle bg-card p-6 text-center elevated-study">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emeraldBrand-soft text-emeraldBrand-ink">
              <CheckCircleIcon size={28} />
            </div>
            <h2 className="text-2xl font-bold text-ink-primary">Hasil Latihan Bebas</h2>
            <p className="text-sm text-ink-secondary">
              Benar {score} dari {questions.length} soal ({Math.round((score / Math.max(1, questions.length)) * 100)}%).
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startQuiz(scope)}
                className="min-h-[46px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
              >
                Mainkan Putaran Baru
              </button>
              <button
                type="button"
                onClick={() => setQuestions(null)}
                className="min-h-[46px] rounded-[10px] border border-border-control bg-card px-5 text-sm font-semibold text-ink-primary hover:bg-subtle"
              >
                Pilih Jenis Lain
              </button>
            </div>
          </div>
        ) : (
          currentQuestion && (
            <div className="space-y-6 rounded-[14px] border border-border-subtle bg-card p-5 elevated-study sm:p-7">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-secondary">
                <span>
                  Soal {qIdx + 1} / {questions.length}
                </span>
                <button
                  type="button"
                  onClick={() => setQuestions(null)}
                  className="text-xs font-semibold text-emeraldBrand hover:underline"
                >
                  Ganti mode quiz
                </button>
              </div>

              <div className="space-y-4 text-center">
                <h2 className="text-lg font-bold text-ink-primary">{currentQuestion.prompt}</h2>
                {currentQuestion.arabicDisplay && (
                  <div className="mx-auto max-w-md rounded-[12px] bg-subtle px-4 py-5">
                    <span className="font-arabic-reading text-5xl text-ink-primary" lang="ar">
                      {currentQuestion.arabicDisplay}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => void playAudio(currentQuestion.audioId, currentQuestion.reviewItem.arabic)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-border-control bg-card px-5 text-sm font-bold text-ink-primary hover:bg-subtle"
                >
                  <VolumeIcon size={18} />
                  <span>Putar Audio</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedId === opt.id;
                  const isCorrect = opt.id === currentQuestion.correctOptionId;
                  let cls = 'border-border-control bg-surface text-ink-primary hover:border-emeraldBrand';
                  if (selectedId !== null) {
                    if (isCorrect) cls = 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink';
                    else if (isSelected) cls = 'border-danger bg-danger-soft text-danger';
                    else cls = 'border-border-subtle bg-surface text-ink-secondary opacity-65';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={selectedId !== null}
                      onClick={() => handleAnswer(opt.id)}
                      className={`flex min-h-[64px] flex-col items-center justify-center rounded-[12px] border px-4 py-3 ${cls}`}
                    >
                      {opt.arabic && (
                        <span className="font-arabic-reading text-3xl leading-snug" lang="ar">
                          {opt.arabic}
                        </span>
                      )}
                      <span className="text-sm font-bold">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {selectedId !== null && (
                <div
                  role="status"
                  className={`rounded-[12px] border p-4 text-sm ${
                    selectedId === currentQuestion.correctOptionId
                      ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                      : 'border-danger bg-danger-soft text-ink-primary'
                  }`}
                >
                  <p className="font-bold">
                    {selectedId === currentQuestion.correctOptionId ? 'Benar.' : 'Belum tepat.'}
                  </p>
                  <p className="mt-1">{currentQuestion.explanation}</p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="mt-3 min-h-[44px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
                  >
                    {qIdx + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil'}
                  </button>
                </div>
              )}
            </div>
          )
        )
      ) : (
        <div className="space-y-5 rounded-[14px] border border-border-subtle bg-card p-5 sm:p-6">
          <div className="grid grid-cols-7 gap-1.5 lg:grid-cols-[repeat(14,minmax(0,1fr))]" dir="rtl">
            {HIJAIYAH_LETTERS.map((letter) => {
              const active = letter.id === selectedLetter.id;
              return (
                <button
                  key={letter.id}
                  type="button"
                  aria-label={`Pilih huruf ${letter.name}`}
                  aria-pressed={active}
                  onClick={() => setTraceLetterId(letter.id)}
                  className={`flex min-h-[44px] items-center justify-center rounded-[8px] border text-2xl transition-colors ${
                    active
                      ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                      : 'border-border-subtle bg-surface text-ink-primary hover:bg-subtle'
                  }`}
                >
                  <span className="font-arabic-reading leading-none" lang="ar">
                    {letter.isolated}
                  </span>
                </button>
              );
            })}
          </div>

          <TracingCanvas
            arabic={selectedLetter.isolated}
            label={`${selectedLetter.name} (${selectedLetter.vowels.fathah.latin})`}
            hint={selectedLetter.makhrajTip}
            audioId={selectedLetter.vowels.fathah.audioId}
          />
        </div>
      )}
    </div>
  );
};
