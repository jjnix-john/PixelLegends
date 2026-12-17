import React, { useMemo, useState } from 'react';
import { BookOpen, Feather, HelpCircle, Search } from 'lucide-react';
import { MEMBERS } from '../data/part1And2';
import { PART6_REFLECTIONS } from '../data/part5To7AndArchive';
import { PixelCard, SectionHeader } from '../components/PixelPrimitives';

export function Part6Reflections({ onPlaySfx }) {
  const [selectedMember, setSelectedMember] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [query, setQuery] = useState('');

  const topics = useMemo(
    () => Array.from(new Set(PART6_REFLECTIONS.map((r) => r.topic))),
    []
  );

  const memberMap = useMemo(
    () => Object.fromEntries(MEMBERS.map((m) => [m.id, m])),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PART6_REFLECTIONS.filter((r) => {
      if (selectedMember !== 'all' && r.memberId !== selectedMember) return false;
      if (selectedTopic !== 'all' && r.topic !== selectedTopic) return false;
      if (q) {
        const hay = `${r.author} ${r.topic} ${r.works} ${r.guideQuestion} ${r.paragraphs.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedMember, selectedTopic, query]);

  return (
    <div className="space-y-8 animate-pixel-in">
      <SectionHeader
        partTag="PART 6 · REFLECTIONS BETWEEN THE LINES"
        title="Our Individual Literary Journeys"
        subtitle="15 original personal reflections (3 per member) exploring faith, morality, love, society, the beauty of language, and literature's enduring place in the digital world."
        accentColor="#10b981"
        icon={Feather}
      />

      {/* Interactive Filter Console */}
      <PixelCard className="p-4 sm:p-5 space-y-4" accentTop="#10b981">
        {/* Member Filter Row */}
        <div>
          <div className="font-pixel-ui text-[11px] mb-2" style={{ color: 'var(--text-muted)' }}>
            FILTER BY AUTHOR ({filtered.length} OF {PART6_REFLECTIONS.length} REFLECTIONS SHOWN)
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setSelectedMember('all');
              }}
              className={`pixel-btn px-3 py-1.5 text-xs ${
                selectedMember === 'all' ? 'bg-emerald-400 text-slate-950 font-bold' : ''
              }`}
              style={
                selectedMember !== 'all'
                  ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }
                  : undefined
              }
            >
              ALL 5 MEMBERS (15)
            </button>

            {MEMBERS.map((m) => {
              const active = selectedMember === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onPlaySfx('click');
                    setSelectedMember(m.id);
                  }}
                  className="pixel-btn px-2.5 py-1.5 text-xs"
                  style={{
                    backgroundColor: active ? m.accent : 'var(--bg-elevated)',
                    color: active ? '#090712' : 'var(--text-primary)',
                  }}
                >
                  <img
                    src={m.avatar}
                    alt={m.shortName}
                    className="w-5 h-5 object-cover object-top border border-black"
                  />
                  <span>{m.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Topic Filter + Search */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-3 border-t border-white/10">
          <div className="lg:col-span-8 flex flex-wrap gap-1.5 items-center">
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setSelectedTopic('all');
              }}
              className={`pixel-btn px-2.5 py-1 text-[10px] ${
                selectedTopic === 'all' ? 'bg-amber-400 text-slate-950 font-bold' : ''
              }`}
              style={
                selectedTopic !== 'all'
                  ? { backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }
                  : undefined
              }
            >
              ALL TOPICS
            </button>
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  setSelectedTopic(t);
                }}
                className={`pixel-btn px-2.5 py-1 text-[10px] ${
                  selectedTopic === t ? 'bg-amber-400 text-slate-950 font-bold' : ''
                }`}
                style={
                  selectedTopic !== t
                    ? { backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }
                    : undefined
                }
              >
                {t}
              </button>
            ))}
          </div>

          <div className="lg:col-span-4 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search work, author, or theme..."
              className="w-full pixel-inset pl-9 pr-3 py-2 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-amber-400"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>
        </div>
      </PixelCard>

      {/* Reflections Feed */}
      {filtered.length === 0 ? (
        <PixelCard className="p-10 text-center">
          <p className="font-pixel-ui text-sm text-amber-400">NO MATCHING REFLECTIONS FOUND</p>
          <button
            type="button"
            onClick={() => {
              setSelectedMember('all');
              setSelectedTopic('all');
              setQuery('');
            }}
            className="mt-4 pixel-btn bg-amber-400 text-slate-950 px-4 py-2 text-xs font-bold"
          >
            RESET FILTERS
          </button>
        </PixelCard>
      ) : (
        <div className="space-y-6">
          {filtered.map((ref) => {
            const member = memberMap[ref.memberId];
            return (
              <PixelCard key={ref.id} className="p-5 sm:p-6 animate-pixel-in" accentTop={member?.accent || '#10b981'}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    {member && (
                      <img
                        src={member.avatar}
                        alt={ref.author}
                        className="w-12 h-12 object-cover object-top border-2 border-black shrink-0"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-pixel-display text-xl font-bold">{ref.author}</span>
                        <span
                          className="pixel-tag text-slate-950 font-bold text-[10px]"
                          style={{ backgroundColor: member?.accent || '#10b981' }}
                        >
                          REFLECTION {ref.number}
                        </span>
                      </div>
                      <div className="font-pixel-ui text-xs text-amber-400 mt-0.5">{ref.topic}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 text-xs">
                  <div className="pixel-inset p-3 flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-pixel-ui text-sky-400 block mb-0.5">WORKS REFERENCED</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{ref.works}</span>
                    </div>
                  </div>
                  <div className="pixel-inset p-3 flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-pixel-ui text-emerald-400 block mb-0.5">GUIDE QUESTION</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{ref.guideQuestion}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed font-literary" style={{ color: 'var(--text-secondary)' }}>
                  {ref.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </PixelCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
