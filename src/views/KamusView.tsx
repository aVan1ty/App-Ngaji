import React, { useEffect, useMemo, useState } from 'react';
import { CloseIcon, VolumeIcon } from '../components/Icons';
import { useLearning } from '../context/LearningContext';
import { HIJAIYAH_LETTERS } from '../data/hijaiyah';
import type { HijaiyahLetter } from '../types/learning';
import { playAudio, subscribeAudioState } from '../utils/audio';

interface KamusViewProps {
  onPracticeTraceLetter: (letterId: string) => void;
}

type FilterMode = 'all' | 'non_connector' | 'review';

export const KamusView: React.FC<KamusViewProps> = ({ onPracticeTraceLetter }) => {
  const { activeReviewItems } = useLearning();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selected, setSelected] = useState<HijaiyahLetter | null>(null);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  useEffect(() => subscribeAudioState(setActiveAudioId), []);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const reviewAudioIds = useMemo(() => new Set(activeReviewItems.map((i) => i.audioId)), [activeReviewItems]);

  const filteredLetters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HIJAIYAH_LETTERS.filter((letter) => {
      if (filter === 'non_connector' && !letter.forms.nonConnector) return false;
      if (filter === 'review') {
        const hasMatch =
          reviewAudioIds.has(letter.vowels.fathah.audioId) ||
          reviewAudioIds.has(letter.vowels.kasrah.audioId) ||
          reviewAudioIds.has(letter.vowels.dhammah.audioId);
        if (!hasMatch) return false;
      }
      if (!q) return true;
      return (
        letter.name.toLowerCase().includes(q) ||
        letter.vowels.fathah.latin.toLowerCase().includes(q) ||
        letter.isolated.includes(q)
      );
    });
  }, [query, filter, reviewAudioIds]);

  const handleOpenLetter = (letter: HijaiyahLetter) => {
    setSelected(letter);
    void playAudio(letter.vowels.fathah.audioId, letter.vowels.fathah.arabic);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
          Kamus 28 Huruf Hijaiyah
        </h1>
        <p className="text-sm text-ink-secondary">
          Ketuk huruf untuk mendengar bunyinya dan melihat bentuk sambung, variasi harakat, serta tips pengucapan.
        </p>
      </div>

      {/* Pencarian & filter */}
      <div className="flex flex-col gap-3 rounded-[14px] border border-border-subtle bg-card p-4 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1.5">
          <label htmlFor="kamus-search" className="block text-xs font-semibold text-ink-secondary">
            Cari nama huruf atau bunyi latin
          </label>
          <input
            id="kamus-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Contoh: Ba, Shad, atau kha"
            className="min-h-[44px] w-full rounded-[10px] border border-border-control bg-surface px-3.5 text-sm text-ink-primary placeholder:text-ink-secondary/70"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as FilterMode, label: 'Semua 28' },
            { id: 'non_connector' as FilterMode, label: '6 Pemutus' },
            { id: 'review' as FilterMode, label: 'Perlu Diulang' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`min-h-[44px] rounded-[10px] border px-3.5 text-xs font-bold ${
                filter === item.id
                  ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:bg-subtle hover:text-ink-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid huruf */}
      {filteredLetters.length === 0 ? (
        <div className="rounded-[14px] border border-border-subtle bg-card p-8 text-center">
          <p className="text-base font-bold text-ink-primary">Tidak ada huruf yang cocok</p>
          <p className="mt-1 text-sm text-ink-secondary">
            {filter === 'review'
              ? 'Belum ada huruf dalam antrean Review Huruf Sulit.'
              : 'Coba ubah kata kunci pencarian atau pilih filter Semua 28.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="mt-4 min-h-[44px] rounded-[10px] border border-border-control bg-card px-4 text-sm font-semibold text-ink-primary hover:bg-subtle"
          >
            Tampilkan Semua Huruf
          </button>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7"
          dir="rtl"
        >
          {filteredLetters.map((letter) => {
            const isPlaying = activeAudioId === letter.vowels.fathah.audioId;
            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => handleOpenLetter(letter)}
                className={`flex min-h-[112px] flex-col items-center justify-center rounded-[14px] border px-2 py-3 text-center transition-colors ${
                  isPlaying
                    ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                    : 'border-border-subtle bg-card hover:border-emeraldBrand hover:bg-subtle'
                }`}
              >
                <span className="font-arabic-reading text-4xl leading-snug text-ink-primary" lang="ar">
                  {letter.vowels.fathah.arabic}
                </span>
                <span className="mt-1 text-xs font-bold text-ink-primary" dir="ltr">
                  {letter.name}
                </span>
                <span className="text-[11px] font-medium text-ink-secondary" dir="ltr">
                  {letter.vowels.fathah.latin}
                </span>
                {letter.forms.nonConnector && (
                  <span className="mt-1 rounded bg-amberAccent-soft px-1.5 py-0.5 text-[10px] font-bold text-amberAccent-ink" dir="ltr">
                    Pemutus
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Modal detail huruf */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="letter-detail-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-[14px] border border-border-subtle bg-card p-6 elevated-study"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-ink-secondary">Huruf ke-{selected.order}</p>
                <h2 id="letter-detail-title" className="text-2xl font-bold text-ink-primary">
                  {selected.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup detail huruf"
                className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-border-subtle text-ink-secondary hover:bg-subtle hover:text-ink-primary"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {/* Variasi Harakat a / i / u */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {[
                { key: 'Fathah', variant: selected.vowels.fathah },
                { key: 'Kasrah', variant: selected.vowels.kasrah },
                { key: 'Dhammah', variant: selected.vowels.dhammah }
              ].map(({ key, variant }) => {
                const playing = activeAudioId === variant.audioId;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => void playAudio(variant.audioId, variant.arabic)}
                    className={`flex min-h-[108px] flex-col items-center justify-center rounded-[12px] border px-2 py-3 ${
                      playing
                        ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                        : 'border-border-subtle bg-subtle text-ink-primary hover:border-emeraldBrand'
                    }`}
                  >
                    <span className="font-arabic-reading text-4xl leading-snug" lang="ar">
                      {variant.arabic}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold">
                      <VolumeIcon size={14} />
                      {variant.latin}
                    </span>
                    <span className="text-[11px] text-ink-secondary">{key}</span>
                  </button>
                );
              })}
            </div>

            {/* Bentuk Sambung */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wide text-ink-secondary">
                  Bentuk Sambung
                </h3>
                {selected.forms.nonConnector && (
                  <span className="rounded-md bg-amberAccent-soft px-2 py-0.5 text-[11px] font-bold text-amberAccent-ink">
                    Tidak menyambung ke kiri
                  </span>
                )}
              </div>
              <div className="grid grid-cols-4 gap-2 text-center" dir="rtl">
                {[
                  { label: 'Tunggal', glyph: selected.forms.isolated },
                  { label: 'Awal', glyph: selected.forms.initial },
                  { label: 'Tengah', glyph: selected.forms.medial },
                  { label: 'Akhir', glyph: selected.forms.final }
                ].map((f) => (
                  <div key={f.label} className="rounded-[10px] border border-border-subtle bg-surface px-1 py-2">
                    <span className="font-arabic-reading block text-3xl leading-snug text-ink-primary" lang="ar">
                      {f.glyph}
                    </span>
                    <span className="block text-[11px] text-ink-secondary" dir="ltr">
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips Makhraj */}
            <div className="mt-5 space-y-3">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-ink-secondary">Cara Ucap</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-primary">{selected.makhrajTip}</p>
              </div>
              <div className="rounded-[10px] border border-amberAccent/30 bg-amberAccent-soft/60 px-3.5 py-3 text-sm leading-relaxed text-ink-primary">
                <span className="font-bold text-amberAccent-ink">Sering ketuker dengan: </span>
                {selected.confusedWith}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const id = selected.id;
                  setSelected(null);
                  onPracticeTraceLetter(id);
                }}
                className="min-h-[44px] rounded-[10px] bg-emeraldBrand px-4 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
              >
                Latih Menulis Huruf Ini
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
