import React from 'react';
import { Quote, ScrollText, Sparkles } from 'lucide-react';
import { MEMBERS } from '../data/part1And2';
import { PART7_FINALE } from '../data/part5To7AndArchive';
import { PixelCard, SectionHeader } from '../components/PixelPrimitives';

export function Part7Finale({ onZoom }) {
  const memberMap = Object.fromEntries(MEMBERS.map((m) => [m.id, m]));

  return (
    <div className="space-y-10 animate-pixel-in">
      <SectionHeader
        partTag="PART 7 · FINAL REFLECTION"
        title="The Stories We Carry With Us"
        subtitle="Our collaborative synthesis of Literature 101 and each Pixel Legend's closing statement on how world literature reshaped our view of humanity."
        accentColor="#eab308"
        icon={ScrollText}
      />

      {/* A. Group Synthesis */}
      <PixelCard className="p-6 sm:p-8" accentTop="#eab308">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="pixel-tag bg-amber-400 text-slate-950 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            A. GROUP SYNTHESIS
          </span>
          <span className="font-pixel-ui text-xs" style={{ color: 'var(--text-muted)' }}>
            PIXEL LEGENDS COLLABORATIVE EPILOGUE
          </span>
        </div>

        <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mb-5">
          From Writing Code to Reading Humanity
        </h3>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed font-literary" style={{ color: 'var(--text-secondary)' }}>
          {PART7_FINALE.synthesis.map((para, idx) => (
            <p
              key={idx}
              className={idx === 0 ? 'first-letter:text-4xl first-letter:font-bold first-letter:text-amber-400' : ''}
            >
              {para}
            </p>
          ))}
        </div>
      </PixelCard>

      {/* B. Individual Closing Statements */}
      <section className="space-y-6">
        <div className="pixel-inset p-5 border-l-4 border-amber-400">
          <div className="font-pixel-ui text-xs text-amber-400 mb-1.5">
            B. INDIVIDUAL CLOSING STATEMENTS · PROMPT
          </div>
          <p className="font-literary italic text-sm sm:text-base">{PART7_FINALE.closingPrompt}</p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {PART7_FINALE.closingStatements.map((cs) => {
            const member = memberMap[cs.memberId];
            return (
              <PixelCard key={cs.memberId} className="p-5 sm:p-6" accentTop={member?.accent || '#f59e0b'}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  <div className="md:col-span-3 flex md:flex-col items-center md:items-start gap-3">
                    {member && (
                      <div
                        className="w-16 h-16 md:w-28 md:h-28 pixel-box-sm overflow-hidden shrink-0 cursor-zoom-in"
                        onClick={() =>
                          onZoom({
                            src: member.avatar,
                            alt: cs.name,
                            caption: `${cs.name} — ${member.role}`,
                          })
                        }
                      >
                        <img
                          src={member.avatar}
                          alt={cs.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}
                    <div>
                      <div className="font-pixel-display text-xl font-bold">{cs.name}</div>
                      {member && (
                        <span
                          className="pixel-tag text-slate-950 font-bold text-[10px] mt-1"
                          style={{ backgroundColor: member.accent }}
                        >
                          {member.role}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-9 space-y-3">
                    <div
                      className="pixel-inset px-4 py-3 flex items-start gap-2.5 border-l-4"
                      style={{ borderLeftColor: member?.accent || '#f59e0b' }}
                    >
                      <Quote className="w-4 h-4 shrink-0 mt-0.5" style={{ color: member?.accent }} />
                      <span className="font-literary italic font-semibold text-sm sm:text-base">
                        &ldquo;{cs.takeaway}&rdquo;
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed font-literary" style={{ color: 'var(--text-secondary)' }}>
                      {cs.statement}
                    </p>
                  </div>
                </div>
              </PixelCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
