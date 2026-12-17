import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Feather,
  Flame,
  FolderArchive,
  Gamepad2,
  Home,
  Menu,
  Moon,
  ScrollText,
  Sparkles,
  Sun,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME', short: 'HOME', part: 'COVER', icon: Home },
  { id: 'part1', label: 'IDENTITIES', short: 'PART 1', part: 'PART 1', icon: Users },
  { id: 'part2', label: 'BORDERS', short: 'PART 2', part: 'PART 2', icon: Compass },
  { id: 'part3', label: 'ANALYSIS', short: 'PART 3', part: 'PART 3', icon: BookOpen },
  { id: 'part4', label: 'REIMAGINED', short: 'PART 4', part: 'PART 4', icon: Flame },
  { id: 'part5', label: 'THEMES', short: 'PART 5', part: 'PART 5', icon: Sparkles },
  { id: 'part6', label: 'REFLECTIONS', short: 'PART 6', part: 'PART 6', icon: Feather },
  { id: 'part7', label: 'FINALE', short: 'PART 7', part: 'PART 7', icon: ScrollText },
  { id: 'archive', label: 'ARCHIVE', short: 'DOCS', part: 'APPENDIX', icon: FolderArchive },
];

export function NavbarHUD({
  activeTab,
  onSelectTab,
  visitedTabs,
  theme,
  onToggleTheme,
  sfxEnabled,
  onToggleSfx,
  onOpenQuiz,
  quizBest,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const exploredCount = visitedTabs.size;
  const totalQuests = NAV_ITEMS.length;
  const xpPercent = Math.round((exploredCount / totalQuests) * 100);
  const readerLevel = Math.min(5, Math.floor((exploredCount / totalQuests) * 4) + 1);

  const handleNav = (id) => {
    onSelectTab(id);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderBottom: '3px solid var(--border-strong)',
          boxShadow: '0 4px 0 0 var(--shadow-pixel)',
        }}
      >
        {/* Top Utility & Quest Progress Bar */}
        <div
          className="border-b-2 px-3 sm:px-6 py-1.5"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-inset)' }}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <div className="flex items-center gap-3">
              <span className="font-pixel-micro text-amber-400 flex items-center gap-1.5">
                <Gamepad2 className="w-3.5 h-3.5" />
                LIT 101 · QUEST LOG
              </span>
              <div className="hidden sm:flex items-center gap-2">
                <span className="font-pixel-ui text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  LVL {readerLevel} READER
                </span>
                <div
                  className="w-28 h-2.5 border border-black/80 overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-page)' }}
                  title={`${exploredCount} of ${totalQuests} sections explored`}
                >
                  <div
                    className="h-full bg-emerald-400 transition-all duration-300"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
                <span className="font-pixel-ui text-[10px] text-emerald-400">
                  {exploredCount}/{totalQuests}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenQuiz}
                className="pixel-btn px-2 py-1 text-[10px] bg-amber-400 text-slate-950 font-bold"
                title="Test your Literature 101 lore!"
              >
                <Trophy className="w-3 h-3" />
                <span>LORE TRIAL{quizBest > 0 ? ` (${quizBest}/5)` : ''}</span>
              </button>

              <button
                type="button"
                onClick={onToggleSfx}
                className="pixel-btn px-2 py-1 text-[10px]"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
                aria-label={sfxEnabled ? 'Mute 8-bit sound effects' : 'Enable 8-bit sound effects'}
                title={sfxEnabled ? '8-Bit SFX: ON' : '8-Bit SFX: OFF'}
              >
                {sfxEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5 opacity-60" />}
                <span className="hidden md:inline">{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                className="pixel-btn px-2 py-1 text-[10px]"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
                aria-label="Switch color theme"
                title="Toggle Twilight Arcade / Warm Parchment theme"
              >
                {theme === 'twilight' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden md:inline">PARCHMENT</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-indigo-600" />
                    <span className="hidden md:inline">TWILIGHT</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 pixel-box-sm bg-amber-400 text-slate-950 flex items-center justify-center font-pixel-micro text-xs font-bold group-hover:scale-105 transition-transform">
              PL
            </div>
            <div>
              <div className="font-pixel-display text-lg sm:text-xl font-bold leading-none tracking-tight">
                PIXEL LEGENDS
              </div>
              <div className="font-pixel-ui text-[9px] tracking-wider uppercase mt-0.5" style={{ color: 'var(--accent-gold)' }}>
                THE WORLD BETWEEN THE PAGES
              </div>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <nav className="hidden xl:flex items-center gap-1.5" aria-label="Portfolio sections">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isVisited = visitedTabs.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`pixel-btn px-2.5 py-1.5 text-[11px] relative ${
                    isActive ? 'bg-amber-400 text-slate-950 font-bold' : ''
                  }`}
                  style={
                    !isActive
                      ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }
                      : undefined
                  }
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                  {isVisited && !isActive && (
                    <span className="w-1.5 h-1.5 bg-emerald-400 inline-block" title="Visited" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Tablet/Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="xl:hidden pixel-btn px-3 py-2 text-xs bg-amber-400 text-slate-950 font-bold"
            aria-expanded={drawerOpen}
            aria-label="Toggle navigation menu"
          >
            {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>QUEST MENU</span>
          </button>
        </div>

        {/* Mobile/Tablet Collapsible Pixel Drawer */}
        {drawerOpen && (
          <div
            className="xl:hidden border-t-2 px-4 py-4 animate-pixel-in"
            style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-inset)' }}
          >
            <div className="flex items-center justify-between mb-3 text-xs font-pixel-ui">
              <span style={{ color: 'var(--text-secondary)' }}>
                PROGRESS: LVL {readerLevel} ({exploredCount}/{totalQuests})
              </span>
              <span className="text-emerald-400">{xpPercent}% XP</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const isVisited = visitedTabs.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`pixel-btn px-3 py-2.5 text-left justify-start text-xs ${
                      isActive ? 'bg-amber-400 text-slate-950 font-bold' : ''
                    }`}
                    style={
                      !isActive
                        ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }
                        : undefined
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[9px] opacity-70 leading-none">{item.part}</div>
                      <div className="truncate leading-tight mt-0.5">{item.label}</div>
                    </div>
                    {isVisited && !isActive && (
                      <span className="ml-auto w-2 h-2 bg-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
