import React, { useState } from 'react';
import { Compass, Globe2, Map, Scroll, Sparkles } from 'lucide-react';
import { PART2_MAP_EXPLANATION, PART2_SUMMARIES, PART2_TIMELINE } from '../data/part1And2';
import { PixelArtFrame, PixelCard, SectionHeader } from '../components/PixelPrimitives';

export function Part2Borders({ onZoom, onPlaySfx }) {
  const [activeEraIdx, setActiveEraIdx] = useState(0);
  const [mapView, setMapView] = useState('map'); // 'map' | 'sheet' | 'both'

  const activeEra = PART2_TIMELINE[activeEraIdx];

  return (
    <div className="space-y-10 animate-pixel-in">
      <SectionHeader
        partTag="PART 2 · LITERATURE ACROSS BORDERS"
        title="A Journey Through World Literature"
        subtitle="Tracing three foundational literary traditions—Hebrew & Biblical, Greek, and English & American—across time, geography, and shared human questions."
        accentColor="#38bdf8"
        icon={Compass}
      />

      {/* Phase 1: Executive Summaries */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="pixel-tag bg-sky-400 text-slate-950 font-bold">
            <Scroll className="w-3.5 h-3.5" />
            PHASE 1 · LITERARY JOURNEY EXECUTIVE SUMMARIES
          </span>
          <span className="font-pixel-ui text-xs" style={{ color: 'var(--text-muted)' }}>
            3 REQUIRED LITERARY AREAS
          </span>
        </div>

        <div className="space-y-6">
          {PART2_SUMMARIES.map((trad) => (
            <PixelCard key={trad.id} className="overflow-hidden" accentTop={trad.accent}>
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Artwork & Metadata Side */}
                <div
                  className="lg:col-span-5 p-5 flex flex-col justify-between gap-4 border-b-2 lg:border-b-0 lg:border-r-2"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-inset)' }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className="pixel-tag text-slate-950 font-bold"
                        style={{ backgroundColor: trad.accent }}
                      >
                        SUMMARY {trad.number}
                      </span>
                      <span className="font-pixel-ui text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        {trad.era}
                      </span>
                    </div>

                    <PixelArtFrame
                      src={trad.image}
                      alt={`${trad.title} 16-bit pixel art scene`}
                      aspectClass="aspect-video"
                      pixelated
                      badge={trad.region.toUpperCase()}
                      onZoom={onZoom}
                    />
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div>
                      <span className="font-pixel-ui text-[10px] uppercase block" style={{ color: trad.accent }}>
                        NOTABLE FIGURES
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{trad.notableFigures}</span>
                    </div>
                    <div>
                      <span className="font-pixel-ui text-[10px] uppercase block" style={{ color: trad.accent }}>
                        FORMS &amp; THEMES
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{trad.formsAndThemes}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {trad.masterpieces.map((m) => (
                        <span
                          key={m}
                          className="pixel-tag text-[10px]"
                          style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Executive Summary Prose */}
                <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold">
                        {trad.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mb-5">
                      <div className="inline-flex items-center gap-2 pixel-inset px-3 py-1.5 text-xs">
                        <span className="font-pixel-ui text-amber-400">WRITTEN BY:</span>
                        <span className="font-semibold">{trad.author}</span>
                      </div>
                      {trad.reviewedBy && (
                        <div className="inline-flex items-center gap-2 pixel-inset px-3 py-1.5 text-xs">
                          <span className="font-pixel-ui text-emerald-400">REVIEWED BY:</span>
                          <span className="font-semibold">{trad.reviewedBy}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {trad.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-6 pt-4 border-t border-white/10 text-xs flex flex-wrap items-center justify-between gap-2"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span>INFLUENCES: {trad.influences}</span>
                  </div>
                </div>
              </div>
            </PixelCard>
          ))}
        </div>
      </section>

      {/* Phase 2: Interactive Pixel Timeline + Literary & Cultural Context Map */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="pixel-tag bg-amber-400 text-slate-950 font-bold">
            <Map className="w-3.5 h-3.5" />
            PHASE 2 · THE LITERARY AND CULTURAL CONTEXT MAP
          </span>

          <div className="flex items-center gap-2">
            {[
              { id: 'map', label: 'WORLD MAP' },
              { id: 'sheet', label: '3 TRADITIONS' },
              { id: 'both', label: 'SIDE BY SIDE' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  setMapView(opt.id);
                }}
                className={`pixel-btn px-3 py-1.5 text-[11px] ${
                  mapView === opt.id ? 'bg-amber-400 text-slate-950 font-bold' : ''
                }`}
                style={
                  mapView !== opt.id
                    ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }
                    : undefined
                }
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Clickable Timeline Explorer */}
        <PixelCard className="p-5 sm:p-6" accentTop="#f59e0b">
          <div className="flex items-center gap-2 font-pixel-ui text-xs text-amber-400 mb-4">
            <Globe2 className="w-4 h-4" />
            INTERACTIVE CHRONOLOGICAL QUEST TIMELINE (CLICK ANY ERA)
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-5">
            {PART2_TIMELINE.map((node, idx) => {
              const active = idx === activeEraIdx;
              return (
                <button
                  key={node.era}
                  type="button"
                  onClick={() => {
                    onPlaySfx('click');
                    setActiveEraIdx(idx);
                  }}
                  className="pixel-btn p-2.5 flex-col items-start text-left"
                  style={{
                    backgroundColor: active ? node.color : 'var(--bg-elevated)',
                    color: active ? '#090712' : 'var(--text-primary)',
                  }}
                >
                  <span className="font-pixel-micro text-[8px] opacity-85">{node.era}</span>
                  <span className="font-pixel-ui text-[11px] font-bold mt-1 leading-tight">
                    {node.tradition}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="pixel-inset p-4 sm:p-5 border-l-4 animate-pixel-in"
            style={{ borderLeftColor: activeEra.color }}
          >
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="pixel-tag text-slate-950 font-bold text-[10px]"
                style={{ backgroundColor: activeEra.color }}
              >
                {activeEra.era}
              </span>
              <span className="font-pixel-ui text-xs" style={{ color: 'var(--text-muted)' }}>
                {activeEra.region}
              </span>
            </div>
            <h4 className="font-pixel-display text-xl sm:text-2xl font-bold mb-1.5">
              {activeEra.landmark}
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {activeEra.note}
            </p>
          </div>
        </PixelCard>

        {/* Visual Map & Traditions Infographic Viewer */}
        <div className={`grid gap-6 ${mapView === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
          {(mapView === 'map' || mapView === 'both') && (
            <PixelArtFrame
              src={PART2_MAP_EXPLANATION.mapImage}
              alt="The World Between the Pages — Literary and Cultural Context Map & Timeline"
              caption="Visual World Literature Map & Timeline created by Pixel Legends (BSIT-4B). Click ZOOM to inspect routes, milestones, and dates in full resolution."
              aspectClass="aspect-[4/5] sm:aspect-auto"
              pixelated={false}
              badge="WORLD LITERATURE MAP"
              onZoom={onZoom}
            />
          )}

          {(mapView === 'sheet' || mapView === 'both') && (
            <PixelArtFrame
              src={PART2_MAP_EXPLANATION.traditionsImage}
              alt="The Three Traditions — Hebrew & Biblical, Greek, and English & American Overview"
              caption="Companion Infographic: Periods, Notable Figures, Masterpieces, Influences, and Literary Forms across the Three Traditions."
              aspectClass="aspect-[4/5] sm:aspect-auto"
              pixelated={false}
              badge="THREE TRADITIONS SHEET"
              onZoom={onZoom}
            />
          )}
        </div>

        {/* Group Explanation */}
        <PixelCard className="p-6 sm:p-8" accentTop="#38bdf8">
          <div className="flex items-center gap-2 mb-4">
            <span className="pixel-tag bg-sky-400 text-slate-950 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              GROUP EXPLANATION
            </span>
          </div>
          <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mb-4">
            How Three Literary Worlds Connect
          </h3>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed font-literary" style={{ color: 'var(--text-secondary)' }}>
            {PART2_MAP_EXPLANATION.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </PixelCard>
      </section>
    </div>
  );
}
