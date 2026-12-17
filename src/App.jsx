import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Sparkles } from 'lucide-react';
import { NavbarHUD, NAV_ITEMS } from './components/NavbarHUD';
import { LightboxModal } from './components/LightboxModal';
import { LoreQuizModal } from './components/LoreQuizModal';
import { HomeSection } from './sections/HomeSection';
import { Part1Identities } from './sections/Part1Identities';
import { Part2Borders } from './sections/Part2Borders';
import { Part3Analysis } from './sections/Part3Analysis';
import { Part4Reimagined } from './sections/Part4Reimagined';
import { Part5Themes } from './sections/Part5Themes';
import { Part6Reflections } from './sections/Part6Reflections';
import { Part7Finale } from './sections/Part7Finale';
import { ArchiveSection } from './sections/ArchiveSection';
import { PROJECT_META } from './data/part1And2';
import { playSfx } from './utils/sfx';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [visitedTabs, setVisitedTabs] = useState(() => new Set(['home']));
  const [theme, setTheme] = useState('twilight');
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizBest, setQuizBest] = useState(0);
  const [celebrationShown, setCelebrationShown] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handlePlaySfx = (type) => playSfx(type, sfxEnabled);

  const handleNavigate = (tabId, memberId = null) => {
    handlePlaySfx('nav');
    setActiveTab(tabId);
    if (memberId) setSelectedMemberId(memberId);
    setVisitedTabs((prev) => {
      const next = new Set(prev);
      next.add(tabId);
      if (next.size === NAV_ITEMS.length && !celebrationShown) {
        setCelebrationShown(true);
        playSfx('levelup', sfxEnabled);
      }
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = NAV_ITEMS.findIndex((item) => item.id === activeTab);
  const prevItem = currentIdx > 0 ? NAV_ITEMS[currentIdx - 1] : null;
  const nextItem = currentIdx < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIdx + 1] : null;

  return (
    <div className="min-h-screen flex flex-col">
      <NavbarHUD
        activeTab={activeTab}
        onSelectTab={(id) => handleNavigate(id)}
        visitedTabs={visitedTabs}
        theme={theme}
        onToggleTheme={() => {
          handlePlaySfx('click');
          setTheme((t) => (t === 'twilight' ? 'parchment' : 'twilight'));
        }}
        sfxEnabled={sfxEnabled}
        onToggleSfx={() => {
          const next = !sfxEnabled;
          setSfxEnabled(next);
          if (next) playSfx('levelup', true);
        }}
        onOpenQuiz={() => {
          handlePlaySfx('click');
          setQuizOpen(true);
        }}
        quizBest={quizBest}
      />

      {/* Full-Exploration Achievement Banner */}
      {celebrationShown && visitedTabs.size === NAV_ITEMS.length && (
        <div
          className="border-b-2 px-4 py-2 text-center font-pixel-ui text-xs bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <Sparkles className="w-4 h-4" />
          <span>ACHIEVEMENT UNLOCKED: GRAND PIXEL ARCHIVIST — ALL 9 SECTIONS EXPLORED!</span>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'home' && (
          <HomeSection
            onNavigate={handleNavigate}
            onZoom={(img) => {
              handlePlaySfx('click');
              setLightboxImage(img);
            }}
            onOpenQuiz={() => {
              handlePlaySfx('click');
              setQuizOpen(true);
            }}
            visitedTabs={visitedTabs}
          />
        )}

        {activeTab === 'part1' && (
          <Part1Identities
            initialMemberId={selectedMemberId}
            onZoom={(img) => {
              handlePlaySfx('click');
              setLightboxImage(img);
            }}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {activeTab === 'part2' && (
          <Part2Borders
            onZoom={(img) => {
              handlePlaySfx('click');
              setLightboxImage(img);
            }}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {activeTab === 'part3' && (
          <Part3Analysis
            onZoom={(img) => {
              handlePlaySfx('click');
              setLightboxImage(img);
            }}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {activeTab === 'part4' && (
          <Part4Reimagined
            onZoom={(img) => {
              handlePlaySfx('click');
              setLightboxImage(img);
            }}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {activeTab === 'part5' && (
          <Part5Themes
            onZoom={(img) => {
              handlePlaySfx('click');
              setLightboxImage(img);
            }}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {activeTab === 'part6' && <Part6Reflections onPlaySfx={handlePlaySfx} />}

        {activeTab === 'part7' && (
          <Part7Finale
            onZoom={(img) => {
              handlePlaySfx('click');
              setLightboxImage(img);
            }}
          />
        )}

        {activeTab === 'archive' && <ArchiveSection onPlaySfx={handlePlaySfx} />}

        {/* Chapter Stepper Bar */}
        <div className="mt-12 pt-6 border-t-2 flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--border-pixel)' }}>
          {prevItem ? (
            <button
              type="button"
              onClick={() => handleNavigate(prevItem.id)}
              className="pixel-btn px-4 py-2.5 text-xs"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {prevItem.part}: {prevItem.label}
              </span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="pixel-btn px-3 py-2 text-xs"
            style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}
          >
            <ArrowUp className="w-3.5 h-3.5" />
            TOP
          </button>

          {nextItem ? (
            <button
              type="button"
              onClick={() => handleNavigate(nextItem.id)}
              className="pixel-btn bg-amber-400 text-slate-950 font-bold px-4 py-2.5 text-xs"
            >
              <span>
                NEXT · {nextItem.part}: {nextItem.label}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="pixel-btn bg-emerald-400 text-slate-950 font-bold px-4 py-2.5 text-xs"
            >
              RETURN TO COVER
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>

      {/* Retro Pixel Footer */}
      <footer
        className="mt-10 border-t-3 px-4 py-6"
        style={{
          borderTop: '3px solid var(--border-strong)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="font-pixel-display text-lg font-bold text-amber-400">
              {PROJECT_META.groupName.toUpperCase()} · {PROJECT_META.section}
            </div>
            <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {PROJECT_META.title} · {PROJECT_META.course} · {PROJECT_META.school}
            </div>
          </div>
          <div className="font-pixel-ui text-[10px]" style={{ color: 'var(--text-secondary)' }}>
            PAQUIBOT · CUMAHIG · DIANO · CABANSAG · GEROMO · {PROJECT_META.term.toUpperCase()}
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
      <LoreQuizModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onPlaySfx={handlePlaySfx}
        onFinish={(score) => setQuizBest((b) => Math.max(b, score))}
      />
    </div>
  );
}
