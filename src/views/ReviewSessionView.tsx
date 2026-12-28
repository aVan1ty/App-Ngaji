import React, { useMemo, useState } from 'react';
import { ArrowLeftIcon, CheckCircleIcon, VolumeIcon } from '../components/Icons';
import { useLearning } from '../context/LearningContext';
import { HIJAIYAH_LETTERS } from '../data/hijaiyah';
import type { MissedItemRecord } from '../types/learning';
import { playAudio } from '../utils/audio';

interface ReviewSessionViewProps {
  items: MissedItemRecord[];
  onBack: () => void;
}

export const ReviewSessionView: React.FC<ReviewSessionViewProps> = ({ items, onBack }) => {
  const { recordReviewResult } = useLearning();
  const [sessionItems] = useState<MissedItemRecord[]>(() => items.slice(0, 10));
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const current = sessionItems[index];

  const options = useMemo(() => {
    if (!current) return [];
    const pool = HIJAIYAH_LETTERS.map((l) => ({
      id: l.vowels.fathah.audioId,
      arabic: l.vowels.fathah.arabic,
      latin: l.vowels.fathah.latin
    })).filter((p) => p.latin !== current.latin);

    const distractors = pool.slice(index % 12, (index % 12) + 3);
    const merged = [
      { id: current.id, arabic: current.arabic, latin: current.latin },
      ...distractors
    ];
    return merged.map((_, i) => merged[(i + index) % merged.length]);
  }, [current, index]);

  if (sessionItems.length === 0) {
    return (
      <div className="space-y-4 rounded-[14px] border border-border-subtle bg-card p-6 text-center">
        <h1 className="text-xl font-bold text-ink-primary">Antrean Review Kosong</h1>
        <p className="text-sm text-ink-secondary">
          Semua huruf sulit sudah selesai dilatih. Kembali ke Peta Belajar untuk lanjut ke pelajaran berikutnya.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
        >
          Kembali ke Peta Belajar
        </button>
      </div>
    );
  }

  const handleChoose = (optId: string) => {
    if (selectedId !== null || !current) return;
    setSelectedId(optId);
    const ok = optId === current.id;
    recordReviewResult(current.id, ok);
    if (ok) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    if (index + 1 < sessionItems.length) {
      setIndex((i) => i + 1);
      setSelectedId(null);
    } else {
      setDone(true);
    }
  };

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-border-subtle bg-card px-3.5 text-sm font-semibold text-ink-primary hover:bg-subtle"
      >
        <ArrowLeftIcon size={18} />
        <span>Kembali ke Peta Belajar</span>
      </button>

      <div className="rounded-[14px] border border-border-subtle bg-card p-6 elevated-study">
        {done ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emeraldBrand-soft text-emeraldBrand-ink">
              <CheckCircleIcon size={28} />
            </div>
            <h1 className="text-2xl font-bold text-ink-primary">Latihan Ulang Selesai</h1>
            <p className="text-sm text-ink-secondary">
              Kamu menjawab benar {correctCount} dari {sessionItems.length} item review.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[46px] rounded-[10px] bg-emeraldBrand px-6 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
            >
              Kembali ke Peta Belajar
            </button>
          </div>
        ) : (
          current && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-secondary">
                <span>Review Huruf Sulit</span>
                <span>
                  {index + 1} / {sessionItems.length}
                </span>
              </div>

              <div className="space-y-4 text-center">
                <h1 className="text-xl font-bold text-ink-primary">Apa bacaan huruf atau kata ini?</h1>
                <div className="mx-auto max-w-md rounded-[12px] bg-subtle px-4 py-5">
                  <span className="font-arabic-reading text-5xl text-ink-primary" lang="ar">
                    {current.arabic}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void playAudio(current.audioId, current.arabic)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-border-control bg-card px-5 text-sm font-bold text-ink-primary hover:bg-subtle"
                >
                  <VolumeIcon size={18} />
                  <span>Dengar Audio</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {options.map((opt) => {
                  const isSelected = selectedId === opt.id;
                  const isCorrect = opt.id === current.id;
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
                      onClick={() => handleChoose(opt.id)}
                      className={`min-h-[56px] rounded-[12px] border px-4 text-base font-bold ${cls}`}
                    >
                      {opt.latin}
                    </button>
                  );
                })}
              </div>

              {selectedId !== null && (
                <div
                  role="status"
                  className={`rounded-[12px] border p-4 text-sm ${
                    selectedId === current.id
                      ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                      : 'border-danger bg-danger-soft text-ink-primary'
                  }`}
                >
                  <p className="font-bold">
                    {selectedId === current.id ? 'Benar.' : `Belum tepat. Jawaban benar: ${current.latin}.`}
                  </p>
                  <p className="mt-1">{current.hint}</p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="mt-3 min-h-[44px] rounded-[10px] bg-emeraldBrand px-5 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
                  >
                    {index + 1 < sessionItems.length ? 'Lanjut' : 'Selesai'}
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};
