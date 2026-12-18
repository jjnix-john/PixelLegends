import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Feather,
  Flame,
  FolderArchive,
  Play,
  ScrollText,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { MEMBERS, PROJECT_META } from '../data/part1And2';
import { PixelArtFrame } from '../components/PixelPrimitives';

const QUEST_CHAPTERS = [
  {
    id: 'part1',
    part: 'PART 01',
    title: 'Our Literary Identities',
    desc: 'Meet the five Pixel Legends of BSIT-4B, our group profile, RPG character sheets, and shared reading manifesto.',
    icon: Users,
    color: '#f59e0b',
  },
  {
    id: 'part2',
    part: 'PART 02',
    title: 'Literature Across Borders',
    desc: 'Executive summaries of Hebrew & Biblical, Greek, and English & American literature plus our interactive World Context Map.',
    icon: Compass,
    color: '#38bdf8',
  },
  {
    id: 'part3',
    part: 'PART 03',
    title: 'Beyond the Story',
    desc: 'Deep critical analyses of Homer\'s The Iliad and Edgar Allan Poe\'s "The Cask of Amontillado" across four critical lenses.',
    icon: BookOpen,
    color: '#fb7185',
  },
  {
    id: 'part4',
    part: 'PART 04',
    title: 'Literature Reimagined',
    desc: 'Our original seven-part poem in five voices, "The Same Sun," reimagining José García Villa\'s "Footnote to Youth."',
    icon: Flame,
    color: '#f97316',
  },
  {
    id: 'part5',
    part: 'PART 05',
    title: 'Universal Human Experience',
    desc: 'Comparative thematic study of "Footnote to Youth" & "Eveline" plus our ekphrastic poem "What the Dust Remembers."',
    icon: Sparkles,
    color: '#a855f7',
  },
  {
    id: 'part6',
    part: 'PART 06',
    title: 'Reflections Between Lines',
    desc: '15 individual reflections from all five members spanning identity, morality, love, faith, language, and modern tech.',
    icon: Feather,
    color: '#10b981',
  },
  {
    id: 'part7',
    part: 'PART 07',
    title: 'Final Reflection & Finale',
    desc: 'Collaborative group synthesis and five personal closing statements on the stories we carry forward.',
    icon: ScrollText,
    color: '#eab308',
  },
  {
    id: 'archive',
    part: 'ARCHIVE',
    title: 'Appendices & References',
    desc: 'Required Content Checklist, Group Agreement, Contribution Log, Peer Evaluation Forms, and 32 APA 7th references.',
    icon: FolderArchive,
    color: '#94a3b8',
  },
];

export function HomeSection({ onNavigate, onZoom, onOpenQuiz, visitedTabs }) {
  return (
    <div className="space-y-10 animate-pixel-in">
      {/* Hero Title Screen */}
      <section className="pixel-box overflow-hidden">
        <div className="relative">
          <div className="relative h-72 sm:h-96 lg:h-[440px] w-full overflow-hidden bg-slate-950">
            <img
              src={PROJECT_META.heroImage}
              alt="Enchanted pixel-art world library floating under a starry night sky"
              className="w-full h-full object-cover pixelated"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110f1f] via-[#110f1f]/65 to-[#110f1f]/25" />

            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="pixel-tag bg-amber-400 text-slate-950 font-bold">
                  {PROJECT_META.course}
                </span>
                <span className="pixel-tag bg-slate-950/90 text-emerald-300">
                  {PROJECT_META.groupName.toUpperCase()} · {PROJECT_META.section}
                </span>
              </div>

              <h1 className="font-pixel-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#fff8e7] leading-[1.05] drop-shadow-[3px_3px_0_#090712]">
                {PROJECT_META.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base lg:text-lg text-amber-100/90 max-w-3xl font-literary italic">
                {PROJECT_META.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('part1')}
                  className="pixel-btn bg-amber-400 text-slate-950 px-5 py-3 text-xs sm:text-sm font-bold"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>PRESS START · ENTER ARCHIVE</span>
                  <span className="animate-pixel-blink">▶</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('part4')}
                  className="pixel-btn bg-slate-900/95 text-amber-200 px-4 py-3 text-xs sm:text-sm"
                >
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span>READ &ldquo;THE SAME SUN&rdquo;</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="pixel-btn bg-emerald-400 text-slate-950 px-4 py-3 text-xs sm:text-sm font-bold"
                >
                  <Trophy className="w-4 h-4" />
                  <span>LORE TRIAL</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RPG Quick Stats Strip */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t-3"
          style={{ borderTop: '3px solid var(--border-strong)', backgroundColor: 'var(--bg-inset)' }}
        >
          {[
            { num: '05', label: 'BSIT-4B READERS', color: 'text-amber-400' },
            { num: '03', label: 'WORLD TRADITIONS', color: 'text-sky-400' },
            { num: '02', label: 'CRITICAL ANALYSES', color: 'text-rose-400' },
            { num: '02', label: 'ORIGINAL POEMS', color: 'text-orange-400' },
            { num: '15', label: 'REFLECTIONS', color: 'text-emerald-400' },
            { num: '32', label: 'APA REFERENCES', color: 'text-purple-400' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-3.5 text-center ${idx !== 0 ? 'border-l border-white/10' : ''}`}
            >
              <div className={`font-pixel-micro text-lg sm:text-xl ${stat.color}`}>{stat.num}</div>
              <div className="font-pixel-ui text-[10px] mt-1 tracking-wide" style={{ color: 'var(--text-secondary)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Party Roster Preview + Group Photo */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 pixel-box p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="pixel-tag bg-amber-400 text-slate-950 font-bold">
              PARTY ROSTER · UCLM BSIT-4B
            </span>
            <button
              type="button"
              onClick={() => onNavigate('part1')}
              className="font-pixel-ui text-xs text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              FULL PROFILES <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
            We are <strong style={{ color: 'var(--text-primary)' }}>Pixel Legends</strong>, five BSIT-4B builders
            from the {PROJECT_META.school}. By day we engineer software systems; through Literature 101, we explore how
            stories across cultures are structured, lived, and reimagined.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {MEMBERS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigate('part1', m.id)}
                className="pixel-box-sm p-2 text-center hover:-translate-y-1 transition-transform cursor-pointer group"
              >
                <div className="aspect-square overflow-hidden border-2 border-black bg-slate-900 mb-2">
                  <img
                    src={m.avatar}
                    alt={m.displayName}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="font-pixel-ui text-[11px] font-bold truncate">{m.shortName}</div>
                <div className="text-[10px] truncate mt-0.5" style={{ color: m.accent }}>
                  {m.rpgClass}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <PixelArtFrame
            src={PROJECT_META.groupPhoto}
            alt="Pixel Legends BSIT-4B Group Photograph"
            caption="Pixel Legends — BSIT-4B Collaborative World Literature Team (University of Cebu Lapu-Lapu and Mandaue)"
            aspectClass="aspect-[4/3]"
            pixelated={false}
            badge="GROUP PHOTO"
            onZoom={onZoom}
          />
        </div>
      </section>

      {/* Interactive Quest Map (All 7 Parts + Archive) */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <span className="font-pixel-micro text-[10px] text-amber-400">SELECT YOUR CHAPTER</span>
            <h2 className="font-pixel-display text-2xl sm:text-3xl font-bold mt-1">
              PORTFOLIO QUEST MAP
            </h2>
          </div>
          <span className="font-pixel-ui text-xs" style={{ color: 'var(--text-muted)' }}>
            ALL 7 REQUIRED PARTS + APPENDICES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUEST_CHAPTERS.map((ch) => {
            const Icon = ch.icon;
            const visited = visitedTabs.has(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                className="pixel-box text-left p-4 flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="pixel-tag text-slate-950 font-bold text-[10px]"
                      style={{ backgroundColor: ch.color }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {ch.part}
                    </span>
                    {visited && (
                      <span className="font-pixel-micro text-[8px] text-emerald-400">✓ VISITED</span>
                    )}
                  </div>
                  <h3 className="font-pixel-display text-xl font-bold leading-snug group-hover:text-amber-400 transition-colors">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {ch.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-pixel-ui text-[11px] text-amber-400">
                  <span>ENTER CHAPTER</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Epigraph Quote Banner */}
      <section className="pixel-box p-6 sm:p-8 text-center">
        <div className="font-pixel-micro text-[10px] text-amber-400 mb-3">★ COURSE EPIGRAPH ★</div>
        <blockquote className="font-literary italic text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          &ldquo;{PROJECT_META.epigraph}&rdquo;
        </blockquote>
        <div className="mt-3 font-pixel-ui text-xs" style={{ color: 'var(--text-muted)' }}>
          — LITERATURE 101 · LITERATURES OF THE WORLD · {PROJECT_META.term.toUpperCase()}
        </div>
      </section>
    </div>
  );
}
