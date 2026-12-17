import React, { useEffect, useState } from 'react';
import {
  Camera,
  Columns2,
  Flame,
  List,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PART4_ADAPTATION } from '../data/part3And4';
import { PixelArtFrame, PixelCard, SectionHeader } from '../components/PixelPrimitives';

export function Part4Reimagined({ onZoom, onPlaySfx }) {
  const [poemMode, setPoemMode] = useState('recital'); // 'recital' | 'mirror'
  const [activeVoice, setActiveVoice] = useState('ALL_VOICES');
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const fullText = PART4_ADAPTATION.stanzas
      .map((s) => `Part ${s.roman}, ${s.heading}. ${s.lines.join(' ')}`)
      .join(' ');
    const utter = new SpeechSynthesisUtterance(fullText);
    utter.rate = 0.92;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  const stanzaById = (id) => PART4_ADAPTATION.stanzas.find((s) => s.id === id);

  return (
    <div className="space-y-10 animate-pixel-in">
      <SectionHeader
        partTag="PART 4 · LITERATURE REIMAGINED"
        title="Creative Transformation: &ldquo;The Same Sun&rdquo;"
        subtitle="Option D — Poetry Transformation: A seven-part dramatic poem in five voices reimagining José García Villa's classic Filipino short story, 'Footnote to Youth.'"
        accentColor="#f97316"
        icon={Flame}
      />

      {/* Featured Adaptation Header Banner */}
      <PixelCard className="overflow-hidden" accentTop="#f97316">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-4 sm:p-5" style={{ backgroundColor: 'var(--bg-inset)' }}>
            <PixelArtFrame
              src={PART4_ADAPTATION.heroImage}
              alt="The Same Sun — 16-bit pixel art Philippine rice fields at ripe-mango sunset"
              caption="16-bit pixel art visualization of 'The Same Sun': ripe-mango twilight over rural Philippine rice paddies, carabao, nipa hut, and wooden plow."
              aspectClass="aspect-video"
              pixelated
              badge="ORIGINAL ADAPTATION"
              onZoom={onZoom}
            />
          </div>
          <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-center">
            <span className="pixel-tag bg-orange-400 text-slate-950 font-bold w-fit mb-3">
              {PART4_ADAPTATION.optionType}
            </span>
            <h3 className="font-pixel-display text-4xl sm:text-5xl font-bold leading-none">
              {PART4_ADAPTATION.title}
            </h3>
            <p className="font-literary italic text-base sm:text-lg mt-2 text-amber-300">
              {PART4_ADAPTATION.subtitle}
            </p>
            <div className="pixel-inset p-3.5 mt-5 text-xs sm:text-sm space-y-1">
              <div>
                <span className="font-pixel-ui text-amber-400">ORIGINAL WORK: </span>
                <span>{PART4_ADAPTATION.originalTitle}</span>
              </div>
              <div>
                <span className="font-pixel-ui text-sky-400">AUTHOR: </span>
                <span style={{ color: 'var(--text-secondary)' }}>{PART4_ADAPTATION.originalAuthor}</span>
              </div>
            </div>
          </div>
        </div>
      </PixelCard>

      {/* Interactive Poem Stage */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setPoemMode('recital');
              }}
              className={`pixel-btn px-3.5 py-2 text-xs ${
                poemMode === 'recital' ? 'bg-amber-400 text-slate-950 font-bold' : ''
              }`}
              style={poemMode !== 'recital' ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' } : undefined}
            >
              <List className="w-3.5 h-3.5" />
              FULL RECITAL (I–VII)
            </button>
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setPoemMode('mirror');
              }}
              className={`pixel-btn px-3.5 py-2 text-xs ${
                poemMode === 'mirror' ? 'bg-amber-400 text-slate-950 font-bold' : ''
              }`}
              style={poemMode !== 'mirror' ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' } : undefined}
            >
              <Columns2 className="w-3.5 h-3.5" />
              MIRROR-CYCLE COMPARE
            </button>
          </div>

          <button
            type="button"
            onClick={toggleReadAloud}
            className={`pixel-btn px-3.5 py-2 text-xs ${
              speaking ? 'bg-rose-500 text-slate-950 font-bold' : 'bg-emerald-400 text-slate-950 font-bold'
            }`}
          >
            {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            {speaking ? 'STOP RECITAL AUDIO' : 'LISTEN TO POEM'}
          </button>
        </div>

        {poemMode === 'recital' ? (
          <>
            {/* Voice Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel-ui text-[11px] mr-1" style={{ color: 'var(--text-muted)' }}>
                SPOTLIGHT VOICE:
              </span>
              {['ALL_VOICES', 'DODONG', 'FATHER', 'TEANG', 'BLAS', 'ALL'].map((voice) => (
                <button
                  key={voice}
                  type="button"
                  onClick={() => {
                    onPlaySfx('click');
                    setActiveVoice(voice);
                  }}
                  className={`pixel-btn px-2.5 py-1 text-[10px] ${
                    activeVoice === voice ? 'bg-orange-400 text-slate-950 font-bold' : ''
                  }`}
                  style={
                    activeVoice !== voice
                      ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }
                      : undefined
                  }
                >
                  {voice === 'ALL_VOICES' ? 'ALL VOICES' : voice === 'ALL' ? 'CHORUS' : voice}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {PART4_ADAPTATION.stanzas.map((st) => {
                const dimmed = activeVoice !== 'ALL_VOICES' && st.speaker !== activeVoice;
                return (
                  <PixelCard
                    key={st.id}
                    className={`p-5 sm:p-6 transition-opacity ${
                      st.id === 'VII' ? 'md:col-span-2' : ''
                    } ${dimmed ? 'opacity-35' : 'opacity-100'}`}
                    accentTop={st.speakerColor}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="pixel-tag text-slate-950 font-bold text-[10px]"
                          style={{ backgroundColor: st.speakerColor }}
                        >
                          {st.roman}. {st.heading.toUpperCase()}
                        </span>
                        <span className="font-pixel-micro text-[9px]" style={{ color: st.speakerColor }}>
                          {st.speaker}:
                        </span>
                      </div>
                      <span className="font-pixel-ui text-[9px] opacity-75">{st.mirrorLabel}</span>
                    </div>

                    <div className="font-literary text-sm sm:text-base leading-relaxed space-y-1 pl-3 border-l-2" style={{ borderColor: st.speakerColor }}>
                      {st.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </PixelCard>
                );
              })}
            </div>
          </>
        ) : (
          /* Mirror-Cycle Compare Mode */
          <div className="space-y-6 animate-pixel-in">
            <div className="pixel-inset p-4 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-pixel-ui text-amber-400">WHY MIRRORED STANZAS? </span>
              The structure of &ldquo;The Same Sun&rdquo; visually proves the generational trap: Part V (Blas) echoes
              Part I (Dodong, 17) almost word for word, and Part VI (Dodong as Father) repeats Part II (His Father&apos;s
              silence).
            </div>

            {/* Mirror Pair 1: I vs V */}
            <PixelCard className="p-5" accentTop="#f59e0b">
              <div className="font-pixel-ui text-xs text-amber-400 mb-4">
                MIRROR PAIR A · THE SON&apos;S ANNOUNCEMENT (GENERATION 1 ↔ GENERATION 2)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {['I', 'V'].map((id) => {
                  const s = stanzaById(id);
                  return (
                    <div key={id} className="pixel-inset p-4 border-t-4" style={{ borderTopColor: s.speakerColor }}>
                      <div className="font-pixel-ui text-xs mb-2" style={{ color: s.speakerColor }}>
                        {s.roman}. {s.heading} ({s.speaker})
                      </div>
                      <div className="font-literary text-sm space-y-1">
                        {s.lines.map((l, idx) => (
                          <p key={idx}>{l}</p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </PixelCard>

            {/* Mirror Pair 2: II vs VI */}
            <PixelCard className="p-5" accentTop="#a855f7">
              <div className="font-pixel-ui text-xs text-purple-400 mb-4">
                MIRROR PAIR B · THE FATHER&apos;S SILENCE (GENERATION 1 ↔ GENERATION 2)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {['II', 'VI'].map((id) => {
                  const s = stanzaById(id);
                  return (
                    <div key={id} className="pixel-inset p-4 border-t-4" style={{ borderTopColor: s.speakerColor }}>
                      <div className="font-pixel-ui text-xs mb-2" style={{ color: s.speakerColor }}>
                        {s.roman}. {s.heading} ({s.speaker})
                      </div>
                      <div className="font-literary text-sm space-y-1">
                        {s.lines.map((l, idx) => (
                          <p key={idx}>{l}</p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </PixelCard>
          </div>
        )}
      </section>

      {/* Required Documentation: Summary, Cultural Background & Concept */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PixelCard className="p-5 sm:p-6" accentTop="#38bdf8">
          <span className="pixel-tag bg-sky-400 text-slate-950 font-bold mb-3">
            SUMMARY &amp; CULTURAL BACKGROUND
          </span>
          <p className="text-sm leading-relaxed mt-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
            {PART4_ADAPTATION.summary}
          </p>
          <div className="space-y-2.5">
            {PART4_ADAPTATION.culturalBackground.map((c) => (
              <div key={c.label} className="pixel-inset p-3 text-xs sm:text-sm">
                <span className="font-pixel-ui text-amber-400">{c.label}: </span>
                <span style={{ color: 'var(--text-secondary)' }}>{c.text}</span>
              </div>
            ))}
          </div>
        </PixelCard>

        <PixelCard className="p-5 sm:p-6" accentTop="#10b981">
          <span className="pixel-tag bg-emerald-400 text-slate-950 font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            CREATIVE CONCEPT &amp; OBJECTIVES
          </span>
          <p className="text-sm leading-relaxed mt-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
            {PART4_ADAPTATION.concept}
          </p>
          <div className="font-pixel-ui text-xs text-emerald-400 mb-2">ADAPTATION OBJECTIVES</div>
          <ul className="space-y-2 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            {PART4_ADAPTATION.objectives.map((obj, idx) => (
              <li key={idx} className="pixel-inset p-3 flex gap-2.5">
                <span className="font-pixel-micro text-[10px] text-emerald-400 mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </PixelCard>
      </section>

      {/* Changes Made to Original Work */}
      <PixelCard className="p-5 sm:p-6" accentTop="#f59e0b">
        <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mb-4">
          Changes Made to the Original Work
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">ORIGINAL STORY</th>
                <th className="p-3 border-2 border-black font-pixel-ui text-sky-400">OUR POEM</th>
                <th className="p-3 border-2 border-black font-pixel-ui text-emerald-400">WHY WE CHANGED IT</th>
              </tr>
            </thead>
            <tbody>
              {PART4_ADAPTATION.changesTable.map((row, idx) => (
                <tr key={idx} className="border-b border-white/10">
                  <td className="p-3 border border-black/40 font-medium">{row.original}</td>
                  <td className="p-3 border border-black/40 text-amber-200/95">{row.ours}</td>
                  <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                    {row.why}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PixelCard>

      {/* Themes Preserved & Reinterpreted */}
      <PixelCard className="p-5 sm:p-6" accentTop="#a855f7">
        <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mb-4">
          Themes Preserved and Reinterpreted
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">THEME</th>
                <th className="p-3 border-2 border-black font-pixel-ui text-sky-400">ORIGINAL STORY</th>
                <th className="p-3 border-2 border-black font-pixel-ui text-purple-400">IN OUR POEM</th>
                <th className="p-3 border-2 border-black font-pixel-ui text-emerald-400">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {PART4_ADAPTATION.themesTable.map((row, idx) => {
                const isReinterpreted = row.status.toLowerCase().startsWith('reinterpreted');
                return (
                  <tr key={idx}>
                    <td className="p-3 border border-black/40 font-semibold">{row.theme}</td>
                    <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {row.original}
                    </td>
                    <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {row.ours}
                    </td>
                    <td className="p-3 border border-black/40">
                      <span
                        className={`pixel-tag text-[10px] text-slate-950 font-bold ${
                          isReinterpreted ? 'bg-purple-400' : 'bg-emerald-400'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </PixelCard>

      {/* Creative Process Documentation & Group Responsibilities */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="pixel-tag bg-rose-400 text-slate-950 font-bold">
            <Camera className="w-3.5 h-3.5" />
            CREATIVE PROCESS DOCUMENTATION
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PART4_ADAPTATION.processDocs.map((doc) => (
            <PixelArtFrame
              key={doc.title}
              src={doc.image}
              alt={doc.title}
              caption={doc.caption}
              aspectClass="aspect-video"
              pixelated={false}
              badge="PROCESS PROOF"
              onZoom={onZoom}
            />
          ))}
        </div>

        <PixelCard className="p-5 sm:p-6" accentTop="#f59e0b">
          <div className="flex items-center gap-2 font-pixel-ui text-xs text-amber-400 mb-4">
            <Users className="w-4 h-4" />
            GROUP MEMBERS &amp; ADAPTATION RESPONSIBILITIES
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PART4_ADAPTATION.responsibilities.map((r) => (
              <div key={r.member} className="pixel-inset p-3.5">
                <div className="font-pixel-display text-lg font-bold text-amber-300">{r.member}</div>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {r.role}
                </p>
              </div>
            ))}
          </div>
        </PixelCard>
      </section>
    </div>
  );
}
