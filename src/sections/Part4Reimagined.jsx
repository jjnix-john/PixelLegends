import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Columns2,
  Flame,
  Headphones,
  List,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MEMBERS } from '../data/part1And2';
import { PART4_ADAPTATION } from '../data/part3And4';
import { PixelArtFrame, PixelCard, SectionHeader } from '../components/PixelPrimitives';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function Part4Reimagined({ onZoom, onPlaySfx }) {
  const [poemMode, setPoemMode] = useState('recital'); // 'recital' | 'mirror'
  const [activeVoice, setActiveVoice] = useState('ALL_VOICES');

  // Mastered Voiceover Audio Player State
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(PART4_ADAPTATION.audioProduction.totalDuration);
  const [volume, setVolume] = useState(0.95);
  const [muted, setMuted] = useState(false);

  const memberMap = useMemo(
    () => Object.fromEntries(MEMBERS.map((m) => [m.id, m])),
    []
  );

  const audioProd = PART4_ADAPTATION.audioProduction;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const seekTo = (sec, autoPlay = true) => {
    const audio = audioRef.current;
    if (!audio) return;
    onPlaySfx('click');
    audio.currentTime = Math.max(0, Math.min(duration, sec));
    setCurrentTime(audio.currentTime);
    if (autoPlay) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const restartAudio = () => {
    seekTo(0, true);
  };

  // Detect currently active stanza & chorus line from playback timestamp
  const activeSegmentKey = useMemo(() => {
    if (currentTime <= 0.1 && !isPlaying) return null;
    for (const [key, seg] of Object.entries(audioProd.segments)) {
      if (currentTime >= seg.start - 0.35 && currentTime <= seg.end + 0.45) {
        return key;
      }
    }
    return null;
  }, [currentTime, isPlaying, audioProd.segments]);

  const activeChorusKey = useMemo(() => {
    if (activeSegmentKey !== 'VII') return null;
    for (const cl of audioProd.chorusLines) {
      if (currentTime >= cl.start - 0.15 && currentTime <= cl.end + 0.25) {
        return cl.key;
      }
    }
    return null;
  }, [activeSegmentKey, currentTime, audioProd.chorusLines]);

  const nowSpeaking = useMemo(() => {
    if (!activeSegmentKey) {
      if (isPlaying && currentTime < audioProd.segments.title.start) {
        return { label: 'Sunset Acoustic Intro', speaker: 'AMBIENCE', memberId: null };
      }
      if (isPlaying && currentTime > audioProd.segments.VII.end) {
        return { label: 'Sunset Acoustic Outro', speaker: 'FINALE', memberId: null };
      }
      return { label: 'Press Play to Hear All 5 Voices', speaker: 'READY', memberId: null };
    }
    if (activeSegmentKey === 'VII' && activeChorusKey) {
      const cl = audioProd.chorusLines.find((c) => c.key === activeChorusKey);
      if (cl) {
        return {
          label: `VII. Chorus — ${cl.speaker}`,
          speaker: cl.speaker,
          memberId: cl.memberId,
        };
      }
    }
    const seg = audioProd.segments[activeSegmentKey];
    return {
      label: seg.label,
      speaker: seg.voiceActor,
      memberId: seg.memberId,
    };
  }, [activeSegmentKey, activeChorusKey, isPlaying, currentTime, audioProd]);

  const stanzaById = (id) => PART4_ADAPTATION.stanzas.find((s) => s.id === id);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-10 animate-pixel-in">
      <SectionHeader
        partTag="PART 4 · LITERATURE REIMAGINED"
        title="Creative Transformation: &ldquo;The Same Sun&rdquo;"
        subtitle="Option D — Poetry Transformation & Oral Recital: A seven-part dramatic poem in five voices reimagining José García Villa's classic Filipino short story, 'Footnote to Youth.'"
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

      {/* Studio Audio Recital Player + Voice Cast */}
      <section className="space-y-5">
        <PixelCard className="p-5 sm:p-6" accentTop="#10b981">
          <audio
            ref={audioRef}
            src={audioProd.src}
            preload="metadata"
            onLoadedMetadata={(e) => {
              if (Number.isFinite(e.currentTarget.duration)) {
                setDuration(e.currentTarget.duration);
              }
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => setIsPlaying(false)}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pixel-tag bg-emerald-400 text-slate-950 font-bold">
                <Headphones className="w-3.5 h-3.5" />
                ORAL PRESENTATION · MASTERED 5-VOICE RECITAL
              </span>
              <span className="font-pixel-ui text-[10px]" style={{ color: 'var(--text-muted)' }}>
                AI TITLE + NORMALIZED CAST + SUNSET ACOUSTIC SCORE
              </span>
            </div>
            <span className="font-pixel-micro text-[10px] text-amber-400">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Now Speaking HUD + Transport Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pixel-inset p-4">
            <div className="lg:col-span-5 flex items-center gap-3">
              {nowSpeaking.memberId && nowSpeaking.memberId !== 'all' && memberMap[nowSpeaking.memberId] ? (
                <img
                  src={memberMap[nowSpeaking.memberId].avatar}
                  alt={nowSpeaking.speaker}
                  className="w-12 h-12 object-cover object-top border-2 border-amber-400 shrink-0"
                />
              ) : nowSpeaking.memberId === 'all' ? (
                <div className="flex -space-x-2 shrink-0">
                  {MEMBERS.map((m) => (
                    <img
                      key={m.id}
                      src={m.avatar}
                      alt={m.shortName}
                      className="w-8 h-8 object-cover object-top border-2 border-black"
                    />
                  ))}
                </div>
              ) : (
                <div className="w-12 h-12 pixel-box-sm bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" />
                </div>
              )}

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-pixel-micro text-[9px] text-emerald-400">
                    {isPlaying ? '● ON AIR' : '■ READY'} · {nowSpeaking.speaker}
                  </span>
                </div>
                <div className="font-pixel-display text-lg sm:text-xl font-bold truncate mt-0.5">
                  {nowSpeaking.label}
                </div>
              </div>
            </div>

            {/* Play / Pause / Restart / Volume */}
            <div className="lg:col-span-7 flex flex-wrap items-center justify-start lg:justify-end gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                className={`pixel-btn px-4 py-2.5 text-xs font-bold ${
                  isPlaying ? 'bg-rose-500 text-slate-950' : 'bg-emerald-400 text-slate-950'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? 'PAUSE RECITAL' : 'PLAY FULL RECITAL'}</span>
              </button>

              <button
                type="button"
                onClick={restartAudio}
                className="pixel-btn px-3 py-2.5 text-xs"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
                title="Restart from beginning"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">RESTART</span>
              </button>

              <div className="flex items-center gap-2 pixel-box-sm px-2.5 py-1.5">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className="cursor-pointer"
                  aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                >
                  {muted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-rose-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-amber-400" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    setMuted(false);
                    setVolume(Number(e.target.value));
                  }}
                  aria-label="Audio volume"
                  className="w-20 accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Interactive Seek Bar with Chapter Markers */}
          <div className="mt-4">
            <div
              className="relative h-5 pixel-inset cursor-pointer overflow-hidden"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                seekTo(ratio * duration, isPlaying);
              }}
              role="slider"
              aria-label="Seek audio timeline"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
            >
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-orange-400 to-emerald-400 transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
              {/* Chapter tick marks */}
              {Object.entries(audioProd.segments).map(([key, seg]) => (
                <div
                  key={key}
                  className="absolute top-0 bottom-0 w-0.5 bg-black/60 pointer-events-none"
                  style={{ left: `${(seg.start / duration) * 100}%` }}
                  title={`${seg.label} (${formatTime(seg.start)})`}
                />
              ))}
            </div>

            {/* Quick Chapter Jump Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {Object.entries(audioProd.segments).map(([key, seg]) => {
                const active = activeSegmentKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => seekTo(seg.start, true)}
                    className={`pixel-btn px-2.5 py-1 text-[10px] ${
                      active ? 'bg-amber-400 text-slate-950 font-bold' : ''
                    }`}
                    style={
                      !active
                        ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }
                        : undefined
                    }
                  >
                    <span>{key === 'title' ? 'TITLE (AI)' : `${key} · ${seg.voiceActor}`}</span>
                    <span className="opacity-70">{formatTime(seg.start)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Voice Cast Table (from Updated Google Doc) */}
          <div className="mt-5 pt-5 border-t border-white/10">
            <div className="font-pixel-ui text-xs text-amber-400 mb-3 flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5" />
              VOICE CAST · FIVE VOICES OF &ldquo;THE SAME SUN&rdquo;
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {PART4_ADAPTATION.voiceCast.map((vc) => {
                const m = memberMap[vc.memberId];
                const isSpeakingNow = nowSpeaking.memberId === vc.memberId || nowSpeaking.memberId === 'all';
                return (
                  <button
                    key={vc.memberId}
                    type="button"
                    onClick={() => seekTo(audioProd.segments[vc.firstStanza].start, true)}
                    className={`pixel-box-sm p-3 text-left flex items-center gap-3 transition-transform cursor-pointer hover:-translate-y-0.5 ${
                      isSpeakingNow && isPlaying ? 'ring-2 ring-emerald-400' : ''
                    }`}
                  >
                    {m && (
                      <img
                        src={m.avatar}
                        alt={vc.fullName}
                        className="w-11 h-11 object-cover object-top border-2 border-black shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="font-pixel-display text-lg font-bold leading-tight truncate">
                        {vc.member}
                      </div>
                      <div className="text-[11px] font-medium truncate" style={{ color: vc.color }}>
                        {vc.role}
                      </div>
                      <div className="font-pixel-micro text-[8px] opacity-70 mt-1">
                        ▶ JUMP TO {vc.firstStanza}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </PixelCard>
      </section>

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
              FULL RECITAL SCRIPT (I–VII)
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
        </div>

        {poemMode === 'recital' ? (
          <>
            {/* Voice Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel-ui text-[11px] mr-1" style={{ color: 'var(--text-muted)' }}>
                SPOTLIGHT VOICE:
              </span>
              {['ALL_VOICES', 'ELTON', 'MIGGY', 'AARON', 'ARGEE', 'JAYCEE', 'ALL'].map((voice) => (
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
                  {voice === 'ALL_VOICES' ? 'ALL VOICES' : voice === 'ALL' ? 'CHORUS (ALL)' : voice}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {PART4_ADAPTATION.stanzas.map((st) => {
                const dimmed =
                  activeVoice !== 'ALL_VOICES' &&
                  st.voiceActor !== activeVoice &&
                  !(st.id === 'VII' && activeVoice !== 'ALL_VOICES');
                const isCurrent = activeSegmentKey === st.id;
                const seg = audioProd.segments[st.id];
                const actorMember = st.memberId && st.memberId !== 'all' ? memberMap[st.memberId] : null;

                return (
                  <PixelCard
                    key={st.id}
                    className={`p-5 sm:p-6 transition-all ${
                      st.id === 'VII' ? 'md:col-span-2' : ''
                    } ${dimmed ? 'opacity-35' : 'opacity-100'} ${
                      isCurrent ? 'ring-2 ring-amber-400' : ''
                    }`}
                    accentTop={st.speakerColor}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        {actorMember && (
                          <img
                            src={actorMember.avatar}
                            alt={st.voiceActor}
                            className="w-8 h-8 object-cover object-top border-2 border-black shrink-0"
                          />
                        )}
                        <span
                          className="pixel-tag text-slate-950 font-bold text-[10px]"
                          style={{ backgroundColor: st.speakerColor }}
                        >
                          {st.roman}. {st.heading.toUpperCase()} ({st.voiceActor})
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-pixel-ui text-[9px] opacity-75 hidden sm:inline">
                          {st.mirrorLabel}
                        </span>
                        {seg && (
                          <button
                            type="button"
                            onClick={() => seekTo(seg.start, true)}
                            className={`pixel-btn px-2 py-1 text-[10px] ${
                              isCurrent && isPlaying
                                ? 'bg-emerald-400 text-slate-950 font-bold'
                                : 'bg-amber-400 text-slate-950 font-bold'
                            }`}
                            title={`Play ${st.roman}. ${st.heading} (${formatTime(seg.start)})`}
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>{isCurrent && isPlaying ? 'PLAYING' : formatTime(seg.start)}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {st.id !== 'VII' ? (
                      <div
                        className="font-literary text-sm sm:text-base leading-relaxed space-y-1 pl-3 border-l-2"
                        style={{ borderColor: st.speakerColor }}
                      >
                        {st.lines.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    ) : (
                      /* VII. Chorus with Per-Line Member Speaker Credits & Synced Audio Highlights */
                      <div className="space-y-2">
                        {audioProd.chorusLines.map((cl) => {
                          const lineActive = activeChorusKey === cl.key;
                          const lineDimmed =
                            activeVoice !== 'ALL_VOICES' &&
                            cl.speaker !== activeVoice &&
                            !cl.speaker.startsWith('ALL');
                          return (
                            <div
                              key={cl.key}
                              onClick={() => seekTo(cl.start, true)}
                              className={`pixel-inset p-3 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 cursor-pointer transition-all border-l-4 ${
                                lineActive ? 'ring-2 ring-emerald-400' : 'hover:opacity-95'
                              } ${lineDimmed ? 'opacity-35' : ''}`}
                              style={{ borderLeftColor: cl.color }}
                            >
                              <div className="flex items-center justify-between sm:justify-start gap-2 sm:w-32 shrink-0">
                                <span
                                  className="pixel-tag text-slate-950 font-bold text-[10px]"
                                  style={{ backgroundColor: cl.color }}
                                >
                                  {cl.speaker}:
                                </span>
                                <span className="font-pixel-micro text-[8px] opacity-70 sm:hidden">
                                  ▶ {formatTime(cl.start)}
                                </span>
                              </div>
                              <div className="font-literary text-sm sm:text-base leading-relaxed flex-1">
                                {cl.lines.map((ln, idx) => (
                                  <p key={idx} className={cl.speaker === 'ALL' ? 'font-semibold' : ''}>
                                    {ln}
                                  </p>
                                ))}
                              </div>
                              <span className="hidden sm:inline font-pixel-micro text-[8px] opacity-65 mt-1 shrink-0">
                                ▶ {formatTime(cl.start)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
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
              The structure of &ldquo;The Same Sun&rdquo; visually proves the generational trap: Part V (Blas — Elton)
              echoes Part I (Dodong, 17 — Elton) almost word for word, and Part VI (Dodong as Father — Jaycee) repeats
              Part II (The Father — Miggy).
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
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="font-pixel-ui text-xs" style={{ color: s.speakerColor }}>
                          {s.roman}. {s.heading} ({s.voiceActor})
                        </div>
                        <button
                          type="button"
                          onClick={() => seekTo(audioProd.segments[id].start, true)}
                          className="pixel-btn bg-amber-400 text-slate-950 px-2 py-0.5 text-[9px] font-bold"
                        >
                          ▶ PLAY
                        </button>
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
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="font-pixel-ui text-xs" style={{ color: s.speakerColor }}>
                          {s.roman}. {s.heading} ({s.voiceActor})
                        </div>
                        <button
                          type="button"
                          onClick={() => seekTo(audioProd.segments[id].start, true)}
                          className="pixel-btn bg-amber-400 text-slate-950 px-2 py-0.5 text-[9px] font-bold"
                        >
                          ▶ PLAY
                        </button>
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
