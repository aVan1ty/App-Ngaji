import React, { useState } from 'react';
import { CheckCircleIcon, ChevronDownIcon } from '../components/Icons';
import { useLearning } from '../context/LearningContext';
import { LESSON_BY_ID, LESSONS, STAGES } from '../data/curriculum';

interface BelajarViewProps {
  onOpenLesson: (lessonId: string) => void;
  onStartReview: () => void;
}

export const BelajarView: React.FC<BelajarViewProps> = ({ onOpenLesson, onStartReview }) => {
  const { progress, activeReviewItems } = useLearning();
  const totalLessons = LESSONS.length;
  const completedCount = Object.keys(progress.completedLessons).filter((id) => Boolean(LESSON_BY_ID[id])).length;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Tentukan pelajaran yang disarankan berikutnya
  const nextUnfinished = LESSONS.find((l) => !progress.completedLessons[l.id]) ?? LESSONS[0];
  const lastLesson = LESSON_BY_ID[progress.lastLessonId] ?? nextUnfinished;
  const primaryLesson = progress.completedLessons[lastLesson.id] ? nextUnfinished : lastLesson;

  // Tahap yang dibuka secara default: tahap dari pelajaran utama
  const [openStageIds, setOpenStageIds] = useState<Record<number, boolean>>(() => ({
    [primaryLesson.stageId]: true
  }));

  const toggleStage = (stageId: number) => {
    setOpenStageIds((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const primaryCtaText =
    completedCount === 0
      ? `Mulai Pelajaran Pertama: ${primaryLesson.title}`
      : `Lanjut Belajar: ${primaryLesson.title}`;

  return (
    <div className="space-y-8">
      {/* Fokus utama: Kartu Ringkasan Mushaf */}
      <section aria-labelledby="belajar-heading" className="mushaf-frame elevated-study p-6 sm:p-8">
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 space-y-2.5">
            <h1 id="belajar-heading" className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Peta Belajar Mengaji
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              Mulai dari huruf tunggal sampai membaca potongan surat pendek dengan audio offline dan latihan bertahap.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-4 border-t border-border-subtle pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <div>
              <p className="text-xs font-medium text-ink-secondary">Selesai</p>
              <p className="text-xl font-bold text-ink-primary">
                {completedCount}
                <span className="text-sm font-medium text-ink-secondary"> / {totalLessons}</span>
              </p>
            </div>
            <div className="h-9 w-px bg-border-subtle" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-ink-secondary">Streak Harian</p>
              <p className="text-xl font-bold text-amberAccent">
                {progress.streak.count}
                <span className="text-sm font-medium text-ink-secondary"> hari</span>
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-6 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-ink-secondary">
              <span>Progres kurikulum</span>
              <span>{percent}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres keseluruhan kurikulum"
              className="h-2.5 w-full overflow-hidden rounded-full bg-subtle"
            >
              <div
                className="h-full rounded-full bg-emeraldBrand transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenLesson(primaryLesson.id)}
              className="min-h-[48px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
            >
              {primaryCtaText}
            </button>
          </div>
        </div>
      </section>

      {/* Kartu Antrean Review Huruf Sulit (Smart Review) */}
      <section aria-labelledby="review-heading" className="rounded-[14px] border border-border-subtle bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="review-heading" className="text-lg font-bold text-ink-primary">
                Review Huruf Sulit
              </h2>
              {activeReviewItems.length > 0 && (
                <span className="rounded-md bg-amberAccent-soft px-2 py-0.5 text-xs font-bold text-amberAccent-ink">
                  {activeReviewItems.length} perlu diulang
                </span>
              )}
            </div>
            {activeReviewItems.length > 0 ? (
              <p className="text-sm text-ink-secondary">
                Huruf atau kata yang sempat keliru di quiz otomatis terkumpul di sini. Jawab benar 2 kali berturut-turut untuk menyelesaikannya.
              </p>
            ) : (
              <p className="text-sm text-ink-secondary">
                Belum ada antrean huruf sulit. Setiap jawaban quiz yang belum tepat akan masuk ke sini agar mudah kamu ulangi nanti.
              </p>
            )}
          </div>

          {activeReviewItems.length > 0 && (
            <button
              type="button"
              onClick={onStartReview}
              className="min-h-[44px] shrink-0 rounded-[10px] border border-amberAccent bg-amberAccent-soft px-4 text-sm font-bold text-amberAccent-ink hover:opacity-90"
            >
              Latih Ulang Sekarang
            </button>
          )}
        </div>

        {activeReviewItems.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2" dir="rtl">
            {activeReviewItems.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center rounded-[10px] border border-border-subtle bg-subtle px-3.5 py-2"
                dir="ltr"
              >
                <span className="font-arabic-reading text-2xl leading-relaxed text-ink-primary" lang="ar">
                  {item.arabic}
                </span>
                <span className="text-xs font-semibold text-ink-secondary">{item.latin}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Daftar 6 Tahap Kurikulum */}
      <section aria-labelledby="stages-heading" className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="stages-heading" className="text-lg font-bold text-ink-primary">
            6 Tahap Pembelajaran
          </h2>
          <span className="text-xs font-medium text-ink-secondary">Semua tahap dapat dibuka bebas</span>
        </div>

        <div className="space-y-3">
          {STAGES.map((stage) => {
            const stageLessons = LESSONS.filter((l) => l.stageId === stage.id);
            const stageDone = stageLessons.filter((l) => Boolean(progress.completedLessons[l.id])).length;
            const isOpen = Boolean(openStageIds[stage.id]);

            return (
              <div
                key={stage.id}
                className="overflow-hidden rounded-[14px] border border-border-subtle bg-card"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleStage(stage.id)}
                  className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-subtle/60"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-ink-primary">{stage.title}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                          stageDone === stageLessons.length
                            ? 'bg-emeraldBrand-soft text-emeraldBrand-ink'
                            : 'bg-subtle text-ink-secondary'
                        }`}
                      >
                        {stageDone}/{stageLessons.length}
                      </span>
                    </div>
                    <p className="text-sm text-ink-secondary">{stage.description}</p>
                  </div>
                  <ChevronDownIcon
                    size={20}
                    className={`shrink-0 text-ink-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className="divide-y divide-border-subtle border-t border-border-subtle">
                    {stageLessons.map((lesson) => {
                      const record = progress.completedLessons[lesson.id];
                      const isSuggested = lesson.id === primaryLesson.id && !record;

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => onOpenLesson(lesson.id)}
                          className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-subtle/50"
                        >
                          <div className="flex min-w-0 items-start gap-3.5">
                            <span
                              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                                record
                                  ? 'bg-emeraldBrand-soft text-emeraldBrand-ink'
                                  : isSuggested
                                    ? 'bg-amberAccent-soft text-amberAccent-ink'
                                    : 'bg-subtle text-ink-secondary'
                              }`}
                            >
                              {record ? <CheckCircleIcon size={16} /> : `${stage.id}.${lesson.order}`}
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-ink-primary">{lesson.title}</span>
                                {isSuggested && (
                                  <span className="rounded-md bg-amberAccent-soft px-2 py-0.5 text-[11px] font-bold text-amberAccent-ink">
                                    Berikutnya
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                                {lesson.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="shrink-0 text-right">
                            {record ? (
                              <span className="text-xs font-semibold text-emeraldBrand">
                                Skor {record.bestScore}%
                              </span>
                            ) : (
                              <span className="text-xs font-medium text-ink-secondary">
                                {lesson.estimatedMinutes} mnt
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
