import React, { useEffect, useState } from 'react';
import { BookHeart, Grid, Shield, Sparkles, Target, User, Users } from 'lucide-react';
import { GROUP_INTRODUCTION, MEMBERS, PROJECT_META } from '../data/part1And2';
import { PixelArtFrame, PixelCard, PixelStatBar, SectionHeader } from '../components/PixelPrimitives';

export function Part1Identities({ initialMemberId, onZoom, onPlaySfx }) {
  const [selectedId, setSelectedId] = useState(initialMemberId || MEMBERS[0].id);
  const [viewMode, setViewMode] = useState('rpg'); // 'rpg' | 'all'

  useEffect(() => {
    if (initialMemberId) {
      setSelectedId(initialMemberId);
      setViewMode('rpg');
    }
  }, [initialMemberId]);

  const activeMember = MEMBERS.find((m) => m.id === selectedId) || MEMBERS[0];

  return (
    <div className="space-y-10 animate-pixel-in">
      <SectionHeader
        partTag="PART 1 · OUR LITERARY IDENTITIES"
        title="The Readers Behind the Pages"
        subtitle="Introducing the five BSIT-4B members of Pixel Legends, our assigned roles, our personal journeys with literature, and what unites us as readers and builders."
        accentColor="#f59e0b"
        icon={Users}
      />

      {/* A. Group Profile */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <PixelCard className="lg:col-span-7 p-5 sm:p-6" accentTop="#f59e0b">
          <div className="flex items-center gap-2 mb-4">
            <span className="pixel-tag bg-amber-400 text-slate-950 font-bold">
              A. GROUP PROFILE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            <div className="pixel-inset p-3.5">
              <div className="font-pixel-micro text-[9px] text-amber-400">GROUP NAME</div>
              <div className="font-pixel-display text-2xl font-bold mt-1">{PROJECT_META.groupName}</div>
            </div>
            <div className="pixel-inset p-3.5">
              <div className="font-pixel-micro text-[9px] text-sky-400">PROGRAM &amp; SECTION</div>
              <div className="font-pixel-display text-2xl font-bold mt-1">{PROJECT_META.section}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {PROJECT_META.school}
              </div>
            </div>
          </div>

          <h3 className="font-pixel-ui text-xs uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
            Assigned Group Roles
          </h3>

          <div className="space-y-2">
            {MEMBERS.map((m) => (
              <div
                key={m.id}
                onClick={() => {
                  onPlaySfx('click');
                  setSelectedId(m.id);
                }}
                className="pixel-box-sm px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 cursor-pointer hover:border-amber-400 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={m.avatar}
                    alt={m.displayName}
                    className="w-9 h-9 object-cover object-top border-2 border-black shrink-0"
                  />
                  <div>
                    <div className="font-semibold text-sm">{m.displayName}</div>
                    <div className="font-pixel-ui text-[10px]" style={{ color: m.accent }}>
                      {m.rpgClass}
                    </div>
                  </div>
                </div>
                <span
                  className="pixel-tag text-slate-950 font-bold text-[10px]"
                  style={{ backgroundColor: m.accent }}
                >
                  {m.role}
                </span>
              </div>
            ))}
          </div>
        </PixelCard>

        <div className="lg:col-span-5">
          <PixelArtFrame
            src={PROJECT_META.groupPhoto}
            alt="Pixel Legends BSIT-4B Group Photograph"
            caption="Group Photograph — Pixel Legends (BSIT-4B, University of Cebu Lapu-Lapu and Mandaue). Click to enlarge."
            aspectClass="aspect-[4/3]"
            pixelated={false}
            badge="GROUP PHOTOGRAPH"
            onZoom={onZoom}
          />
        </div>
      </section>

      {/* B. Individual Literary Profiles */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="pixel-tag bg-sky-400 text-slate-950 font-bold mb-2">
              B. INDIVIDUAL LITERARY PROFILES
            </span>
            <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mt-2">
              Select a Party Member
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setViewMode('rpg');
              }}
              className={`pixel-btn px-3 py-2 text-xs ${
                viewMode === 'rpg' ? 'bg-amber-400 text-slate-950 font-bold' : ''
              }`}
              style={viewMode !== 'rpg' ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' } : undefined}
            >
              <User className="w-3.5 h-3.5" />
              RPG SHEET
            </button>
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setViewMode('all');
              }}
              className={`pixel-btn px-3 py-2 text-xs ${
                viewMode === 'all' ? 'bg-amber-400 text-slate-950 font-bold' : ''
              }`}
              style={viewMode !== 'all' ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' } : undefined}
            >
              <Grid className="w-3.5 h-3.5" />
              VIEW ALL 5
            </button>
          </div>
        </div>

        {viewMode === 'rpg' ? (
          <div className="space-y-5">
            {/* Character Select Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {MEMBERS.map((m) => {
                const isSelected = m.id === activeMember.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onPlaySfx('click');
                      setSelectedId(m.id);
                    }}
                    className={`pixel-btn p-2.5 flex-col items-stretch text-left ${
                      isSelected ? 'ring-2 ring-amber-400' : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: isSelected ? m.accent : 'var(--bg-elevated)',
                      color: isSelected ? '#090712' : 'var(--text-primary)',
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={m.avatar}
                        alt={m.displayName}
                        className="w-10 h-10 object-cover object-top border-2 border-black shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-pixel-ui text-xs font-bold truncate">{m.shortName}</div>
                        <div className="text-[10px] opacity-80 truncate">{m.rpgClass}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active RPG Character Sheet */}
            <PixelCard className="p-5 sm:p-7 animate-pixel-in" accentTop={activeMember.accent}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Portrait & Stats */}
                <div className="lg:col-span-4 space-y-4">
                  <div
                    className="pixel-box-sm overflow-hidden cursor-zoom-in group"
                    onClick={() =>
                      onZoom({
                        src: activeMember.avatar,
                        alt: activeMember.displayName,
                        caption: `${activeMember.displayName} — ${activeMember.role} (${activeMember.rpgClass})`,
                      })
                    }
                  >
                    <div className="aspect-[4/5] bg-slate-950 overflow-hidden">
                      <img
                        src={activeMember.avatar}
                        alt={activeMember.displayName}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3 border-t-2 border-black flex items-center justify-between" style={{ backgroundColor: 'var(--bg-inset)' }}>
                      <span className="font-pixel-micro text-[9px]" style={{ color: activeMember.accent }}>
                        {activeMember.rpgClass}
                      </span>
                      <span className="font-pixel-micro text-[9px] text-emerald-400">{activeMember.level}</span>
                    </div>
                  </div>

                  <div className="pixel-inset p-4 space-y-3">
                    <div className="font-pixel-ui text-xs flex items-center gap-1.5" style={{ color: activeMember.accent }}>
                      <Shield className="w-3.5 h-3.5" />
                      READER ATTRIBUTES
                    </div>
                    {activeMember.stats.map((st) => (
                      <PixelStatBar key={st.label} label={st.label} value={st.value} color={activeMember.accent} />
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeMember.tags.map((tag) => (
                      <span
                        key={tag}
                        className="pixel-tag text-[10px]"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Literary Profile Bio */}
                <div className="lg:col-span-8 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-4 border-b-2" style={{ borderColor: 'var(--border-pixel)' }}>
                    <div>
                      <div className="font-pixel-ui text-xs uppercase" style={{ color: activeMember.accent }}>
                        {activeMember.role}
                      </div>
                      <h4 className="font-pixel-display text-3xl sm:text-4xl font-bold mt-1">
                        {activeMember.name}
                      </h4>
                    </div>
                    <span
                      className="pixel-tag text-slate-950 font-bold"
                      style={{ backgroundColor: activeMember.accent }}
                    >
                      BSIT-4B · UCLM
                    </span>
                  </div>

                  <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed">
                    <div>
                      <h5 className="font-pixel-ui text-xs text-amber-400 mb-1.5">INTRODUCTION</h5>
                      <p style={{ color: 'var(--text-secondary)' }}>{activeMember.introduction}</p>
                    </div>

                    <div>
                      <h5 className="font-pixel-ui text-xs text-sky-400 mb-1.5">PERSONAL INTEREST</h5>
                      <p style={{ color: 'var(--text-secondary)' }}>{activeMember.personalInterest}</p>
                    </div>

                    <div className="pixel-inset p-4 border-l-4" style={{ borderLeftColor: activeMember.accent }}>
                      <div className="flex items-center gap-1.5 font-pixel-ui text-xs mb-1" style={{ color: activeMember.accent }}>
                        <BookHeart className="w-4 h-4" />
                        {activeMember.favoriteLabel.toUpperCase()}
                      </div>
                      <div className="font-literary font-semibold text-base sm:text-lg mb-2">
                        {activeMember.favoriteSummary}
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {activeMember.explanation}
                      </p>
                    </div>

                    <div>
                      <h5 className="font-pixel-ui text-xs text-emerald-400 mb-1.5 flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5" />
                        EXPECTATIONS FROM LITERATURE 101
                      </h5>
                      <p style={{ color: 'var(--text-secondary)' }}>{activeMember.expectations}</p>
                    </div>
                  </div>
                </div>
              </div>
            </PixelCard>
          </div>
        ) : (
          /* View All 5 Full Cards */
          <div className="space-y-6">
            {MEMBERS.map((m) => (
              <PixelCard key={m.id} className="p-5 sm:p-6" accentTop={m.accent}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-3">
                    <div
                      className="pixel-box-sm overflow-hidden cursor-zoom-in"
                      onClick={() => onZoom({ src: m.avatar, alt: m.displayName, caption: `${m.displayName} — ${m.role}` })}
                    >
                      <img
                        src={m.avatar}
                        alt={m.displayName}
                        className="w-full aspect-[4/5] object-cover object-top"
                      />
                    </div>
                    <div className="mt-2.5 text-center">
                      <div className="font-pixel-display text-lg font-bold">{m.displayName}</div>
                      <span
                        className="pixel-tag text-slate-950 font-bold text-[10px] mt-1"
                        style={{ backgroundColor: m.accent }}
                      >
                        {m.role}
                      </span>
                    </div>
                  </div>
                  <div className="md:col-span-9 space-y-3 text-sm leading-relaxed">
                    <div>
                      <span className="font-pixel-ui text-[11px] text-amber-400">INTRODUCTION: </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{m.introduction}</span>
                    </div>
                    <div>
                      <span className="font-pixel-ui text-[11px] text-sky-400">PERSONAL INTEREST: </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{m.personalInterest}</span>
                    </div>
                    <div className="pixel-inset p-3.5">
                      <div className="font-pixel-ui text-[11px] mb-1" style={{ color: m.accent }}>
                        {m.favoriteLabel.toUpperCase()}: {m.favoriteSummary}
                      </div>
                      <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {m.explanation}
                      </p>
                    </div>
                    <div>
                      <span className="font-pixel-ui text-[11px] text-emerald-400">EXPECTATIONS: </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{m.expectations}</span>
                    </div>
                  </div>
                </div>
              </PixelCard>
            ))}
          </div>
        )}
      </section>

      {/* C. Group Introduction */}
      <section>
        <PixelCard className="p-6 sm:p-8" accentTop="#34d399">
          <div className="flex items-center gap-2 mb-4">
            <span className="pixel-tag bg-emerald-400 text-slate-950 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              C. GROUP INTRODUCTION
            </span>
          </div>
          <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mb-5">
            Five Builders, Five Reading Worlds, One Shared Quest
          </h3>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed font-literary" style={{ color: 'var(--text-secondary)' }}>
            {GROUP_INTRODUCTION.map((para, i) => (
              <p key={i} className={i === 0 ? 'first-letter:text-3xl first-letter:font-bold first-letter:text-amber-400' : ''}>
                {para}
              </p>
            ))}
          </div>
        </PixelCard>
      </section>
    </div>
  );
}
