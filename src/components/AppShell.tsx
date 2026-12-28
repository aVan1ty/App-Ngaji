import React from 'react';
import { useLearning } from '../context/LearningContext';
import type { AppTab } from '../types/learning';
import { BrandLogo } from './BrandLogo';
import { BookOpenIcon, GridLettersIcon, MoonIcon, PenDrillIcon, SlidersIcon, SunIcon } from './Icons';

interface AppShellProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  hideBottomNav?: boolean;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: React.FC<{ size?: number; className?: string }> }[] = [
  { id: 'belajar', label: 'Belajar', icon: BookOpenIcon },
  { id: 'kamus', label: 'Kamus Huruf', icon: GridLettersIcon },
  { id: 'latihan', label: 'Latihan', icon: PenDrillIcon },
  { id: 'pengaturan', label: 'Pengaturan', icon: SlidersIcon }
];

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  hideBottomNav = false,
  children
}) => {
  const { progress, toggleTheme, syncState, gistAuth } = useLearning();
  const isDark = progress.settings.theme === 'dark';

  const syncLabel = !gistAuth.token
    ? 'Lokal saja'
    : syncState === 'syncing'
      ? 'Menyinkronkan...'
      : syncState === 'error'
        ? 'Sync perlu dicek'
        : 'Gist terhubung';

  return (
    <div className="flex min-h-[100dvh] bg-surface text-ink-primary">
      {/* Rail navigasi kiri untuk desktop */}
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-border-subtle bg-card lg:flex">
        <div className="flex items-center gap-3 border-b border-border-subtle px-5 py-5">
          <BrandLogo size={38} />
          <div>
            <p className="text-base font-bold tracking-tight text-ink-primary">N1tyHalal</p>
            <p className="text-xs text-ink-secondary">Belajar mengaji dari nol</p>
          </div>
        </div>

        <nav aria-label="Navigasi utama" className="flex-1 space-y-1.5 px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className={`relative flex min-h-[46px] w-full items-center gap-3 rounded-[10px] px-3.5 text-left text-sm transition-colors ${
                  active
                    ? 'bg-emeraldBrand-soft font-bold text-emeraldBrand-ink'
                    : 'font-medium text-ink-secondary hover:bg-subtle hover:text-ink-primary'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r bg-emeraldBrand"
                  />
                )}
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-border-subtle p-4">
          <div className="flex items-center justify-between rounded-[10px] border border-border-subtle bg-subtle px-3 py-2 text-xs">
            <span className="text-ink-secondary">Status sync</span>
            <span
              className={`font-semibold ${
                syncState === 'error'
                  ? 'text-danger'
                  : gistAuth.token
                    ? 'text-emeraldBrand'
                    : 'text-ink-primary'
              }`}
            >
              {syncLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-border-control bg-card px-3 text-sm font-semibold text-ink-primary hover:bg-subtle"
          >
            {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            <span>{isDark ? 'Mode Kertas Terang' : 'Mode Malam Gelap'}</span>
          </button>
        </div>
      </aside>

      {/* Kolom konten utama */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header ringkas untuk mobile & tablet */}
        <header
          className="sticky top-0 z-30 flex items-center justify-between border-b border-border-subtle bg-card/95 px-4 pb-2.5 backdrop-blur-sm lg:hidden"
          style={{ paddingTop: 'max(0.625rem, env(safe-area-inset-top))' }}
        >
          <div className="flex items-center gap-2.5">
            <BrandLogo size={32} />
            <span className="text-base font-bold tracking-tight text-ink-primary">N1tyHalal</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amberAccent-soft px-2.5 py-1 text-xs font-bold text-amberAccent-ink">
              {progress.streak.count} hari
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-border-subtle bg-card text-ink-primary hover:bg-subtle"
            >
              {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
          </div>
        </header>

        <main
          className={`mx-auto w-full max-w-4xl flex-1 px-4 pt-5 sm:px-6 sm:pt-7 lg:px-8 lg:py-8 ${
            hideBottomNav ? 'pb-10' : 'pb-28 lg:pb-10'
          }`}
        >
          {children}
        </main>
      </div>

      {/* Navigasi bawah 4 tab khusus mobile & tablet */}
      {!hideBottomNav && (
        <nav
          aria-label="Navigasi bawah"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-card/95 backdrop-blur-sm lg:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="mx-auto grid max-w-xl grid-cols-4 gap-1 px-2 py-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-[10px] px-1 text-xs transition-colors ${
                    active
                      ? 'bg-emeraldBrand-soft font-bold text-emeraldBrand-ink'
                      : 'font-medium text-ink-secondary hover:bg-subtle hover:text-ink-primary'
                  }`}
                >
                  <Icon size={20} />
                  <span className="truncate">{item.id === 'kamus' ? 'Kamus' : item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};
