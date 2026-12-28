import React, { useRef, useState } from 'react';
import { ConfirmModal } from '../components/ConfirmModal';
import { MoonIcon, SunIcon, SyncIcon } from '../components/Icons';
import { useLearning } from '../context/LearningContext';

export const PengaturanView: React.FC = () => {
  const {
    progress,
    gistAuth,
    syncState,
    syncMessage,
    setTheme,
    setShowLatinDefault,
    syncWithGist,
    disconnectGist,
    importProgressJson,
    resetAllProgress
  } = useLearning();

  const [tokenInput, setTokenInput] = useState(gistAuth.token);
  const [gistIdInput, setGistIdInput] = useState(gistAuth.gistId);
  const [showToken, setShowToken] = useState(false);
  const [backupNotice, setBackupNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleConnectSync = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await syncWithGist(tokenInput, gistIdInput);
    if (res.ok) {
      // Ambil gistId terbaru dari localStorage setelah sync sukses
      try {
        const raw = localStorage.getItem('n1tyhalal_gist_auth_v1');
        if (raw) {
          const parsed = JSON.parse(raw) as { gistId?: string };
          if (parsed.gistId) setGistIdInput(parsed.gistId);
        }
      } catch {
        // abaikan
      }
    }
  };

  const handleExport = () => {
    try {
      const json = JSON.stringify(progress, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `n1tyhalal-backup-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setBackupNotice({ ok: true, text: 'File backup JSON berhasil diunduh.' });
    } catch {
      setBackupNotice({ ok: false, text: 'Gagal membuat file backup di perangkat ini.' });
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importProgressJson(text);
      setBackupNotice({ ok: result.ok, text: result.message });
    } catch {
      setBackupNotice({ ok: false, text: 'Tidak dapat membaca file yang dipilih.' });
    } finally {
      e.target.value = '';
    }
  };

  const formattedLastSync = gistAuth.lastSyncedAt
    ? new Date(gistAuth.lastSyncedAt).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : null;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
          Pengaturan
        </h1>
        <p className="text-sm text-ink-secondary">
          Sesuaikan tampilan belajar, atur sinkronisasi progress antara HP dan laptop, atau simpan backup manual.
        </p>
      </div>

      {/* Tampilan & Belajar */}
      <section aria-labelledby="pref-heading" className="space-y-4 rounded-[14px] border border-border-subtle bg-card p-5 sm:p-6">
        <h2 id="pref-heading" className="text-lg font-bold text-ink-primary">
          Tampilan & Belajar
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-ink-primary">Tema Layar</p>
            <p className="text-xs text-ink-secondary">Pilih kertas hangat untuk siang hari atau slate gelap untuk belajar malam.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:w-[260px]">
            <button
              type="button"
              aria-pressed={progress.settings.theme === 'light'}
              onClick={() => setTheme('light')}
              className={`flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border text-sm font-semibold ${
                progress.settings.theme === 'light'
                  ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:bg-subtle'
              }`}
            >
              <SunIcon size={16} />
              <span>Terang</span>
            </button>
            <button
              type="button"
              aria-pressed={progress.settings.theme === 'dark'}
              onClick={() => setTheme('dark')}
              className={`flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border text-sm font-semibold ${
                progress.settings.theme === 'dark'
                  ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:bg-subtle'
              }`}
            >
              <MoonIcon size={16} />
              <span>Gelap</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border-subtle pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-ink-primary">Tampilkan Teks Latin secara Default</p>
            <p className="text-xs text-ink-secondary">Bantuan pelafalan Latin di tab Latihan Baca. Tetap bisa dimatikan kapan saja per sesi.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={progress.settings.showLatinDefault}
            onClick={() => setShowLatinDefault(!progress.settings.showLatinDefault)}
            className={`min-h-[44px] shrink-0 rounded-[10px] border px-4 text-sm font-bold ${
              progress.settings.showLatinDefault
                ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                : 'border-border-control bg-surface text-ink-primary hover:bg-subtle'
            }`}
          >
            {progress.settings.showLatinDefault ? 'Aktif' : 'Disembunyikan'}
          </button>
        </div>
      </section>

      {/* Sinkronisasi Secret GitHub Gist */}
      <section aria-labelledby="sync-heading" className="space-y-4 rounded-[14px] border border-border-subtle bg-card p-5 sm:p-6">
        <div>
          <h2 id="sync-heading" className="text-lg font-bold text-ink-primary">
            Sinkronisasi HP & Laptop (Secret GitHub Gist)
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
            Progress belajar disimpan lokal terlebih dahulu (tetap jalan saat offline), lalu otomatis disatukan ke 1 file Secret Gist di akun GitHub pribadimu.
          </p>
        </div>

        <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-ink-secondary">
          <li>Buka GitHub, masuk ke Settings, Developer settings, Personal access tokens, Tokens (classic).</li>
          <li>Klik Generate new token, beri nama misalnya N1tyHalal, dan centang hanya izin gist.</li>
          <li>Tempel token itu di HP dan Laptop. Kolom Gist ID boleh dikosongkan agar dicari atau dibuat otomatis.</li>
        </ol>

        <form onSubmit={handleConnectSync} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="gist-token" className="block text-xs font-semibold text-ink-primary">
              GitHub Personal Access Token (izin gist)
            </label>
            <div className="flex gap-2">
              <input
                id="gist-token"
                type={showToken ? 'text' : 'password'}
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="Tempel token ghp_..."
                autoComplete="off"
                className="min-h-[44px] min-w-0 flex-1 rounded-[10px] border border-border-control bg-surface px-3.5 text-sm text-ink-primary placeholder:text-ink-secondary/70"
              />
              <button
                type="button"
                onClick={() => setShowToken((prev) => !prev)}
                className="min-h-[44px] shrink-0 rounded-[10px] border border-border-control bg-card px-3.5 text-xs font-semibold text-ink-primary hover:bg-subtle"
              >
                {showToken ? 'Sembunyi' : 'Lihat'}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="gist-id" className="block text-xs font-semibold text-ink-primary">
              Gist ID (opsional)
            </label>
            <input
              id="gist-id"
              type="text"
              value={gistIdInput}
              onChange={(e) => setGistIdInput(e.target.value)}
              placeholder="Kosongkan untuk deteksi atau buat otomatis"
              className="min-h-[44px] w-full rounded-[10px] border border-border-control bg-surface px-3.5 text-sm text-ink-primary placeholder:text-ink-secondary/70"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="submit"
              disabled={syncState === 'syncing'}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-emeraldBrand px-4 text-sm font-bold text-emeraldBrand-on hover:bg-emeraldBrand-hover"
            >
              <SyncIcon size={16} />
              <span>{syncState === 'syncing' ? 'Menyinkronkan...' : gistAuth.token ? 'Sinkronkan Sekarang' : 'Hubungkan & Sinkronkan'}</span>
            </button>

            {gistAuth.token && (
              <button
                type="button"
                onClick={() => {
                  disconnectGist();
                  setTokenInput('');
                  setGistIdInput('');
                }}
                className="min-h-[44px] rounded-[10px] border border-border-control bg-card px-4 text-sm font-semibold text-ink-primary hover:bg-subtle"
              >
                Putuskan Token
              </button>
            )}
          </div>
        </form>

        <div
          role="status"
          className={`rounded-[10px] border px-3.5 py-2.5 text-xs leading-relaxed ${
            syncState === 'error'
              ? 'border-danger bg-danger-soft text-danger'
              : syncState === 'success'
                ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                : 'border-border-subtle bg-subtle text-ink-secondary'
          }`}
        >
          <p className="font-semibold">
            {syncMessage ||
              (gistAuth.token
                ? `Terhubung ke Secret Gist. Terakhir sinkron: ${formattedLastSync ?? 'belum tercatat'}.`
                : 'Belum terhubung. Progress tersimpan lokal di perangkat ini.')}
          </p>
        </div>
      </section>

      {/* Cadangan Manual & Reset */}
      <section aria-labelledby="backup-heading" className="space-y-4 rounded-[14px] border border-border-subtle bg-card p-5 sm:p-6">
        <h2 id="backup-heading" className="text-lg font-bold text-ink-primary">
          Cadangan Manual & Data
        </h2>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[44px] rounded-[10px] border border-border-control bg-card px-4 text-sm font-semibold text-ink-primary hover:bg-subtle"
          >
            Unduh Backup (.json)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] rounded-[10px] border border-border-control bg-card px-4 text-sm font-semibold text-ink-primary hover:bg-subtle"
          >
            Muat Backup (.json)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            aria-label="Pilih file backup JSON"
            onChange={handleImportFile}
            className="sr-only"
          />

          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="min-h-[44px] rounded-[10px] border border-danger/50 bg-danger-soft px-4 text-sm font-semibold text-danger hover:opacity-90"
          >
            Atur Ulang Progress
          </button>
        </div>

        {backupNotice && (
          <div
            role="status"
            className={`rounded-[10px] border px-3.5 py-2.5 text-xs font-semibold ${
              backupNotice.ok
                ? 'border-emeraldBrand bg-emeraldBrand-soft text-emeraldBrand-ink'
                : 'border-danger bg-danger-soft text-danger'
            }`}
          >
            {backupNotice.text}
          </div>
        )}
      </section>

      {/* Panduan Pasang HP & Laptop */}
      <section aria-labelledby="install-heading" className="space-y-2 rounded-[14px] border border-border-subtle bg-card p-5 sm:p-6">
        <h2 id="install-heading" className="text-lg font-bold text-ink-primary">
          Pasang di Laptop (PWA) & HP Android (.apk)
        </h2>
        <p className="text-sm leading-relaxed text-ink-secondary">
          Di laptop (Chrome atau Edge), klik ikon install di bilah alamat browser agar N1tyHalal berjalan sebagai aplikasi desktop offline.
        </p>
        <p className="text-sm leading-relaxed text-ink-secondary">
          Untuk HP Android, buka tab Actions di repository GitHub privatmu, pilih workflow Build Android APK terbaru, lalu unduh artifact N1tyHalal-android-apk dan pasang file app-debug.apk.
        </p>
      </section>

      <ConfirmModal
        open={resetModalOpen}
        title="Atur ulang seluruh progress?"
        description="Tindakan ini menghapus daftar pelajaran yang selesai, streak harian, dan antrean review huruf sulit di perangkat ini. Sebaiknya unduh backup JSON terlebih dahulu."
        confirmLabel="Ya, Atur Ulang"
        danger
        onCancel={() => setResetModalOpen(false)}
        onConfirm={() => {
          resetAllProgress();
          setResetModalOpen(false);
          setBackupNotice({ ok: true, text: 'Seluruh progress telah diatur ulang ke awal.' });
        }}
      />
    </div>
  );
};
