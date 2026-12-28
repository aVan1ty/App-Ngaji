import React, { useCallback, useEffect, useRef, useState } from 'react';
import { playAudio } from '../utils/audio';
import { VolumeIcon } from './Icons';

interface TracingCanvasProps {
  arabic: string;
  label: string;
  hint: string;
  audioId?: string;
}

export const TracingCanvas: React.FC<TracingCanvasProps> = ({ arabic, label, hint, audioId }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const [strokeSize, setStrokeSize] = useState<number>(10);
  const [hasInk, setHasInk] = useState(false);

  const resizeAndPrepare = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(240, Math.floor(rect.width));
    const height = Math.max(220, Math.floor(rect.height));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
    setHasInk(false);
  }, []);

  useEffect(() => {
    resizeAndPrepare();
    window.addEventListener('resize', resizeAndPrepare);
    return () => window.removeEventListener('resize', resizeAndPrepare);
  }, [arabic, resizeAndPrepare]);

  const getPointerCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPointerCoords(e);
    lastPointRef.current = pt;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      const isDark = document.documentElement.classList.contains('dark');
      ctx.strokeStyle = isDark ? '#2DD4BF' : '#0F766E';
      ctx.fillStyle = isDark ? '#2DD4BF' : '#0F766E';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, strokeSize / 2, 0, Math.PI * 2);
      ctx.fill();
      setHasInk(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getPointerCoords(e);
    const isDark = document.documentElement.classList.contains('dark');
    ctx.strokeStyle = isDark ? '#2DD4BF' : '#0F766E';
    ctx.lineWidth = strokeSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
    setHasInk(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-ink-primary">{label}</h3>
          <p className="text-sm text-ink-secondary">{hint}</p>
        </div>
        {audioId && (
          <button
            type="button"
            onClick={() => void playAudio(audioId, arabic)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-border-control bg-card px-4 text-sm font-semibold text-ink-primary hover:bg-subtle"
          >
            <VolumeIcon size={18} />
            <span>Putar Suara</span>
          </button>
        )}
      </div>

      <div className="relative overflow-hidden rounded-[14px] border border-border-control bg-card">
        {/* Garis dasar bantu penulisan halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-[64%] border-t border-dashed border-border-subtle"
        />

        {/* Huruf panduan bayangan */}
        {showGuide && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex select-none items-center justify-center px-4"
          >
            <span
              className="font-arabic-reading text-ink-secondary/25 dark:text-ink-secondary/20"
              style={{
                fontSize: arabic.length > 4 ? 'clamp(4rem, 11vw, 6.2rem)' : 'clamp(6.5rem, 18vw, 9.5rem)',
                lineHeight: 1.4
              }}
            >
              {arabic}
            </span>
          </div>
        )}

        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`Area latihan menulis huruf ${label}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative z-10 block h-[270px] w-full touch-none sm:h-[310px]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={showGuide}
            onClick={() => setShowGuide((prev) => !prev)}
            className={`min-h-[44px] rounded-[10px] border px-3.5 text-sm font-semibold ${
              showGuide
                ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                : 'border-border-control bg-card text-ink-primary hover:bg-subtle'
            }`}
          >
            {showGuide ? 'Sembunyikan Panduan' : 'Tampilkan Panduan'}
          </button>

          <div className="inline-flex min-h-[44px] items-center gap-1 rounded-[10px] border border-border-subtle bg-subtle p-1">
            {[
              { label: 'Tipis', size: 6 },
              { label: 'Sedang', size: 10 },
              { label: 'Tebal', size: 15 }
            ].map((opt) => (
              <button
                key={opt.size}
                type="button"
                aria-pressed={strokeSize === opt.size}
                onClick={() => setStrokeSize(opt.size)}
                className={`min-h-[36px] rounded-[8px] px-3 text-xs font-semibold ${
                  strokeSize === opt.size
                    ? 'bg-card text-ink-primary shadow-sm'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={!hasInk}
          onClick={clearCanvas}
          className="min-h-[44px] rounded-[10px] border border-border-control bg-card px-4 text-sm font-semibold text-ink-primary hover:bg-subtle"
        >
          Bersihkan Kanvas
        </button>
      </div>
    </div>
  );
};
