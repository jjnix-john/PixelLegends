import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Eye,
  Globe,
  Layers,
  List,
  Palette,
  Quote,
  Sparkles,
} from 'lucide-react';
import { PART3_ANALYSES } from '../data/part3And4';
import { PixelArtFrame, PixelCard, SectionHeader } from '../components/PixelPrimitives';

const SUB_TABS = [
  { id: 'all', label: 'ALL 6 SECTIONS', icon: List },
  { id: 'background', label: '1. BACKGROUND', icon: BookOpen },
  { id: 'elements', label: '2. ELEMENTS', icon: Layers },
  { id: 'aesthetics', label: '3. AESTHETICS', icon: Palette },
  { id: 'critical', label: '4. CRITICAL LENS', icon: Eye },
  { id: 'cultural', label: '5. CULTURAL', icon: Globe },
  { id: 'evaluation', label: '6. EVALUATION', icon: Award },
];

export function Part3Analysis({ onZoom, onPlaySfx }) {
  const [workId, setWorkId] = useState(PART3_ANALYSES[0].id);
  const [subTab, setSubTab] = useState('all');

  const work = PART3_ANALYSES.find((w) => w.id === workId) || PART3_ANALYSES[0];
  const show = (section) => subTab === 'all' || subTab === section;

  return (
    <div className="space-y-8 animate-pixel-in">
      <SectionHeader
        partTag="PART 3 · BEYOND THE STORY"
        title="Critical Literary Analysis"
        subtitle="Going beyond plot summary: examining Homer's The Iliad and Edgar Allan Poe's 'The Cask of Amontillado' through Formalism, Archetypal Criticism, Psychoanalytic Criticism, and Unreliable Narrator Deconstruction."
        accentColor="#fb7185"
        icon={BookOpen}
      />

      {/* Dual Work Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PART3_ANALYSES.map((item) => {
          const isActive = item.id === work.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setWorkId(item.id);
              }}
              className={`pixel-box p-4 text-left flex items-center gap-4 transition-transform cursor-pointer ${
                isActive ? 'ring-2 ring-amber-400 -translate-y-0.5' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-16 object-cover pixelated border-2 border-black shrink-0"
              />
              <div className="min-w-0 flex-1">
                <span
                  className="pixel-tag text-slate-950 font-bold text-[9px]"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.badge}
                </span>
                <h3 className="font-pixel-display text-xl sm:text-2xl font-bold mt-1.5 truncate">
                  {item.title}
                </h3>
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  by {item.author} · {item.period}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Work Banner */}
      <PixelCard className="overflow-hidden" accentTop={work.accent}>
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-4 sm:p-5" style={{ backgroundColor: 'var(--bg-inset)' }}>
            <PixelArtFrame
              src={work.image}
              alt={`${work.title} by ${work.author} — 16-bit pixel art illustration`}
              aspectClass="aspect-video"
              pixelated
              badge={work.period.toUpperCase()}
              onZoom={onZoom}
            />
          </div>
          <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-center">
            <span
              className="pixel-tag text-slate-950 font-bold w-fit mb-2"
              style={{ backgroundColor: work.accent }}
            >
              {work.badge}
            </span>
            <h3 className="font-pixel-display text-3xl sm:text-4xl font-bold">
              {work.title}
            </h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {work.tradition}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {work.lenses.map((lens) => (
                <span
                  key={lens}
                  className="pixel-tag text-[10px] bg-amber-400/15 text-amber-300"
                >
                  <Sparkles className="w-3 h-3" />
                  {lens}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PixelCard>

      {/* Section Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {SUB_TABS.map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setSubTab(t.id);
              }}
              className={`pixel-btn px-3 py-2 text-[11px] ${
                active ? 'bg-amber-400 text-slate-950 font-bold' : ''
              }`}
              style={!active ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' } : undefined}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Analysis Content Panels */}
      <div className="space-y-6">
        {/* 1. Literary Background */}
        {show('background') && (
          <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop={work.accent}>
            <h4 className="font-pixel-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="pixel-tag text-slate-950 font-bold text-xs" style={{ backgroundColor: work.accent }}>
                01
              </span>
              Literary Background
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-amber-400 mb-1">TITLE &amp; AUTHOR</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.background.titleAndAuthor}</p>
              </div>
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-sky-400 mb-1">COUNTRY / LITERARY TRADITION</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.background.tradition}</p>
              </div>
              <div className="pixel-inset p-4 md:col-span-2">
                <div className="font-pixel-ui text-xs text-emerald-400 mb-1">HISTORICAL &amp; CULTURAL BACKGROUND</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.background.historicalContext}</p>
              </div>
              <div className="pixel-inset p-4 md:col-span-2">
                <div className="font-pixel-ui text-xs text-purple-400 mb-1">BRIEF SUMMARY</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.background.summary}</p>
              </div>
            </div>
          </PixelCard>
        )}

        {/* 2. Literary Elements */}
        {show('elements') && (
          <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#38bdf8">
            <h4 className="font-pixel-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="pixel-tag bg-sky-400 text-slate-950 font-bold text-xs">02</span>
              Literary Elements
            </h4>

            <div className="space-y-4 text-sm leading-relaxed">
              <div>
                <div className="font-pixel-ui text-xs text-amber-400 mb-2">CHARACTERS &amp; CHARACTERIZATION</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {work.elements.characters.map((ch) => (
                    <div key={ch.name} className="pixel-inset p-4">
                      <div className="font-pixel-display text-lg font-bold mb-1" style={{ color: work.accent }}>
                        {ch.name}
                      </div>
                      <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {ch.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="pixel-inset p-4">
                  <div className="font-pixel-ui text-xs text-sky-400 mb-1">SETTING</div>
                  <p style={{ color: 'var(--text-secondary)' }}>{work.elements.setting}</p>
                </div>
                <div className="pixel-inset p-4">
                  <div className="font-pixel-ui text-xs text-emerald-400 mb-1">PLOT OR STRUCTURE</div>
                  <p style={{ color: 'var(--text-secondary)' }}>{work.elements.plotStructure}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {work.elements.conflicts.map((cf) => (
                  <div key={cf.type} className="pixel-inset p-4 border-l-4 border-rose-500">
                    <div className="font-pixel-ui text-xs text-rose-400 mb-1">{cf.type.toUpperCase()}</div>
                    <p style={{ color: 'var(--text-secondary)' }}>{cf.desc}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="pixel-inset p-4">
                  <div className="font-pixel-ui text-xs text-amber-400 mb-1">THEME</div>
                  <p style={{ color: 'var(--text-secondary)' }}>{work.elements.theme}</p>
                </div>
                <div className="pixel-inset p-4">
                  <div className="font-pixel-ui text-xs text-purple-400 mb-1">POINT OF VIEW</div>
                  <p style={{ color: 'var(--text-secondary)' }}>{work.elements.pointOfView}</p>
                </div>
              </div>
            </div>
          </PixelCard>
        )}

        {/* 3. Aesthetic Analysis */}
        {show('aesthetics') && (
          <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#a855f7">
            <h4 className="font-pixel-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="pixel-tag bg-purple-400 text-slate-950 font-bold text-xs">03</span>
              Aesthetic Analysis
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed mb-5">
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-amber-400 mb-1">LANGUAGE &amp; WRITING STYLE</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.aesthetics.style}</p>
              </div>
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-purple-400 mb-1">TONE &amp; MOOD</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.aesthetics.toneMood}</p>
              </div>
              <div className="pixel-inset p-4 md:col-span-2">
                <div className="font-pixel-ui text-xs text-sky-400 mb-1">IMAGERY &amp; SYMBOLISM</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.aesthetics.imagerySymbolism}</p>
              </div>
              <div className="pixel-inset p-4 md:col-span-2">
                <div className="font-pixel-ui text-xs text-emerald-400 mb-1">LITERARY DEVICES</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.aesthetics.devices}</p>
              </div>
            </div>

            <div>
              <div className="font-pixel-ui text-xs text-amber-400 mb-3 flex items-center gap-1.5">
                <Quote className="w-4 h-4" />
                SIGNIFICANT PASSAGES &amp; INTERPRETATIONS
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {work.aesthetics.passages.map((p) => (
                  <div key={p.title} className="pixel-box-sm p-4 border-l-4 border-amber-400">
                    <div className="font-literary font-bold text-base mb-2">{p.title}</div>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {p.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </PixelCard>
        )}

        {/* 4. Critical Interpretation */}
        {show('critical') && (
          <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#f59e0b">
            <h4 className="font-pixel-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="pixel-tag bg-amber-400 text-slate-950 font-bold text-xs">04</span>
              Critical Interpretation
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {work.critical.approaches.map((app) => (
                <div key={app.name} className="pixel-box-sm p-4 border-t-4 border-amber-400">
                  <div className="font-pixel-ui text-xs text-amber-400 mb-2">{app.name}</div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {app.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="pixel-inset p-4">
              <div className="font-pixel-ui text-xs text-emerald-400 mb-1">
                AUTHOR&apos;S MESSAGE &amp; SIGNIFICANCE
              </div>
              <p className="text-sm leading-relaxed font-literary" style={{ color: 'var(--text-secondary)' }}>
                {work.critical.message}
              </p>
            </div>
          </PixelCard>
        )}

        {/* 5. Cultural and Historical Interpretation */}
        {show('cultural') && (
          <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#10b981">
            <h4 className="font-pixel-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="pixel-tag bg-emerald-400 text-slate-950 font-bold text-xs">05</span>
              Cultural and Historical Interpretation
            </h4>
            <div className="space-y-4 text-sm leading-relaxed">
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-emerald-400 mb-1">CULTURAL &amp; HISTORICAL REFLECTION</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.cultural.reflection}</p>
              </div>
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-sky-400 mb-1">BELIEFS, TRADITIONS &amp; SOCIAL CONDITIONS</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.cultural.beliefs}</p>
              </div>
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-amber-400 mb-1">CROSS-CULTURAL READER INTERPRETATION</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.cultural.crossCultural}</p>
              </div>
            </div>
          </PixelCard>
        )}

        {/* 6. Group Evaluation */}
        {show('evaluation') && (
          <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#fb7185">
            <h4 className="font-pixel-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="pixel-tag bg-rose-400 text-slate-950 font-bold text-xs">06</span>
              Group Evaluation
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm leading-relaxed">
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-amber-400 mb-1.5">WHAT MAKES IT MEANINGFUL</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.evaluation.meaningful}</p>
              </div>
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-emerald-400 mb-1.5">RELEVANT LESSONS TODAY</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.evaluation.lessons}</p>
              </div>
              <div className="pixel-inset p-4">
                <div className="font-pixel-ui text-xs text-sky-400 mb-1.5">RELATABLE ASPECTS</div>
                <p style={{ color: 'var(--text-secondary)' }}>{work.evaluation.relatable}</p>
              </div>
            </div>
          </PixelCard>
        )}
      </div>
    </div>
  );
}
