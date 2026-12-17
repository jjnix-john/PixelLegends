import React, { useEffect, useState } from 'react';
import { BookMarked, Feather, Scale, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { PART5_COMPARATIVE } from '../data/part5To7AndArchive';
import { PixelArtFrame, PixelCard, SectionHeader } from '../components/PixelPrimitives';

export function Part5Themes({ onZoom, onPlaySfx }) {
  const [activeThemeTab, setActiveThemeTab] = useState('all'); // 'all' | 'overview' | 'family' | 'freedom' | 'synthesis'
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const text = PART5_COMPARATIVE.ekphrastic.stanzas
      .map((s) => `${s.numeral} ${s.lines.join(' ')}`)
      .join(' ');
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.9;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  const show = (k) => activeThemeTab === 'all' || activeThemeTab === k;

  return (
    <div className="space-y-10 animate-pixel-in">
      <SectionHeader
        partTag="PART 5 · THE UNIVERSAL HUMAN EXPERIENCE"
        title="Themes That Connect Us"
        subtitle="Comparative literary and thematic study of José García Villa's 'Footnote to Youth' (Philippines, 1933) and James Joyce's 'Eveline' (Ireland, 1914), followed by our original ekphrastic poem 'What the Dust Remembers.'"
        accentColor="#a855f7"
        icon={Sparkles}
      />

      {/* Visual Pairing Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <PixelCard className="p-4" accentTop="#f59e0b">
          <PixelArtFrame
            src="/images/art/adaptation-same-sun.png"
            alt="Footnote to Youth — Rural Philippine farming village at twilight"
            aspectClass="aspect-video"
            pixelated
            badge="PHILIPPINES · 1933"
            onZoom={onZoom}
          />
          <div className="mt-3">
            <h3 className="font-pixel-display text-2xl font-bold">&ldquo;Footnote to Youth&rdquo;</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              José García Villa · Dodong, 17 · Says <strong>yes too soon</strong>
            </p>
          </div>
        </PixelCard>

        <PixelCard className="p-4" accentTop="#38bdf8">
          <PixelArtFrame
            src={PART5_COMPARATIVE.ekphrastic.image}
            alt="Eveline — Rainy Dublin North Wall pier and departing steamship"
            aspectClass="aspect-video"
            pixelated={false}
            badge="IRELAND · 1914"
            onZoom={onZoom}
          />
          <div className="mt-3">
            <h3 className="font-pixel-display text-2xl font-bold">&ldquo;Eveline&rdquo;</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              James Joyce (Dubliners) · Eveline Hill, 19 · Says <strong>no too late</strong>
            </p>
          </div>
        </PixelCard>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'ALL SECTIONS' },
          { id: 'overview', label: 'OVERVIEW MATRIX' },
          { id: 'family', label: 'THEME 1: FAMILY' },
          { id: 'freedom', label: 'THEME 2: FREEDOM' },
          { id: 'synthesis', label: 'SYNTHESIS' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              onPlaySfx('click');
              setActiveThemeTab(tab.id);
            }}
            className={`pixel-btn px-3.5 py-2 text-[11px] ${
              activeThemeTab === tab.id ? 'bg-purple-400 text-slate-950 font-bold' : ''
            }`}
            style={
              activeThemeTab !== tab.id
                ? { backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }
                : undefined
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Matrix */}
      {show('overview') && (
        <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#a855f7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="pixel-tag bg-purple-400 text-slate-950 font-bold">
              <Scale className="w-3.5 h-3.5" />
              COMPARATIVE OVERVIEW
            </span>
            <span className="font-pixel-ui text-xs text-amber-400">
              CHOSEN THEMES: FAMILY &amp; BELONGING · FREEDOM &amp; OPPRESSION
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                  <th className="p-3 border-2 border-black font-pixel-ui text-purple-400">ELEMENT</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">FOOTNOTE TO YOUTH</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-sky-400">EVELINE</th>
                </tr>
              </thead>
              <tbody>
                {PART5_COMPARATIVE.overviewRows.map((r) => (
                  <tr key={r.label}>
                    <td className="p-3 border border-black/40 font-semibold">{r.label}</td>
                    <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {r.footnote}
                    </td>
                    <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {r.eveline}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 pixel-inset p-4 text-xs sm:text-sm">
            <span className="font-pixel-ui text-emerald-400">COMMON GROUND: </span>
            <span style={{ color: 'var(--text-secondary)' }}>{PART5_COMPARATIVE.commonGround}</span>
          </div>
        </PixelCard>
      )}

      {/* Themes 1 & 2 */}
      {PART5_COMPARATIVE.themes.map(
        (theme) =>
          show(theme.id) && (
            <PixelCard key={theme.id} className="p-5 sm:p-6 animate-pixel-in" accentTop={theme.accent}>
              <span
                className="pixel-tag text-slate-950 font-bold mb-2"
                style={{ backgroundColor: theme.accent }}
              >
                {theme.number}
              </span>
              <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mt-2">
                {theme.title}
              </h3>
              <p className="font-literary italic text-sm sm:text-base mt-1 mb-5" style={{ color: theme.accent }}>
                Main idea: {theme.mainIdea}
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                      <th className="p-3 border-2 border-black font-pixel-ui text-purple-300">GUIDE QUESTION</th>
                      <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">FOOTNOTE TO YOUTH</th>
                      <th className="p-3 border-2 border-black font-pixel-ui text-sky-400">EVELINE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {theme.rows.map((r) => (
                      <tr key={r.question}>
                        <td className="p-3 border border-black/40 font-semibold w-1/5">{r.question}</td>
                        <td className="p-3 border border-black/40 w-2/5" style={{ color: 'var(--text-secondary)' }}>
                          {r.footnote}
                        </td>
                        <td className="p-3 border border-black/40 w-2/5" style={{ color: 'var(--text-secondary)' }}>
                          {r.eveline}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div
                className="mt-4 pixel-inset p-4 border-l-4 text-xs sm:text-sm"
                style={{ borderLeftColor: theme.accent }}
              >
                <span className="font-pixel-ui" style={{ color: theme.accent }}>
                  TAKEAWAY:{' '}
                </span>
                <span className="font-medium">{theme.takeaway}</span>
              </div>
            </PixelCard>
          )
      )}

      {/* Synthesis and Conclusion */}
      {show('synthesis') && (
        <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#10b981">
          <span className="pixel-tag bg-emerald-400 text-slate-950 font-bold mb-2">
            SYNTHESIS &amp; CONCLUSION
          </span>
          <h3 className="font-pixel-display text-2xl sm:text-3xl font-bold mt-2">
            Two Sides of the Same Trap
          </h3>
          <p className="font-literary italic text-base mt-1 mb-5 text-emerald-300">
            {PART5_COMPARATIVE.synthesis.mainIdea}
          </p>

          <div className="overflow-x-auto mb-5">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                  <th className="p-3 border-2 border-black font-pixel-ui text-emerald-400">POINT OF COMPARISON</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">FOOTNOTE TO YOUTH</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-sky-400">EVELINE</th>
                </tr>
              </thead>
              <tbody>
                {PART5_COMPARATIVE.synthesis.rows.map((r) => (
                  <tr key={r.point}>
                    <td className="p-3 border border-black/40 font-semibold">{r.point}</td>
                    <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {r.footnote}
                    </td>
                    <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {r.eveline}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="font-pixel-ui text-xs text-amber-400 mb-3">
            WHAT BOTH STORIES SHOW ABOUT HUMAN NATURE
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PART5_COMPARATIVE.synthesis.humanNatureTruths.map((truth, idx) => (
              <div key={idx} className="pixel-inset p-4 border-t-4 border-emerald-400 text-sm">
                <div className="font-pixel-micro text-[10px] text-emerald-400 mb-2">TRUTH 0{idx + 1}</div>
                <p style={{ color: 'var(--text-secondary)' }}>{truth}</p>
              </div>
            ))}
          </div>
        </PixelCard>
      )}

      {/* Required Creative Component: Ekphrastic Interpretation */}
      <section className="space-y-6">
        <div className="pixel-divider" />

        <PixelCard className="overflow-hidden" accentTop="#38bdf8">
          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="pixel-tag bg-sky-400 text-slate-950 font-bold">
                <Feather className="w-3.5 h-3.5" />
                REQUIRED CREATIVE COMPONENT · EKPHRASTIC INTERPRETATION
              </span>
              <button
                type="button"
                onClick={toggleSpeak}
                className={`pixel-btn px-3.5 py-2 text-xs font-bold ${
                  speaking ? 'bg-rose-500 text-slate-950' : 'bg-emerald-400 text-slate-950'
                }`}
              >
                {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                {speaking ? 'STOP READING' : 'LISTEN TO POEM'}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-4">
                <PixelArtFrame
                  src={PART5_COMPARATIVE.ekphrastic.image}
                  alt="What the Dust Remembers — Eveline gripping the iron railing at North Wall pier"
                  caption="Original 16-bit pixel artwork illustrating 'What the Dust Remembers': Eveline frozen at the wet iron railing of Dublin's North Wall as the steamship departs."
                  aspectClass="aspect-video"
                  pixelated={false}
                  badge="EKPHRASTIC ARTWORK"
                  onZoom={onZoom}
                />

                <div className="pixel-inset p-4 text-xs sm:text-sm">
                  <div className="font-pixel-ui text-amber-400 mb-1.5 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5" />
                    SOURCE PASSAGE
                  </div>
                  <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {PART5_COMPARATIVE.ekphrastic.sourcePassage}
                  </p>
                </div>

                {/* Artist's Statement */}
                <div className="pixel-box-sm p-5 border-l-4 border-purple-400">
                  <div className="font-pixel-ui text-xs text-purple-400 mb-2">
                    ARTIST&apos;S STATEMENT
                  </div>
                  <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {PART5_COMPARATIVE.ekphrastic.artistStatement.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ekphrastic Poem Text */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h3 className="font-pixel-display text-3xl sm:text-4xl font-bold">
                    {PART5_COMPARATIVE.ekphrastic.title}
                  </h3>
                  <p className="font-literary italic text-base text-sky-400 mt-1">
                    {PART5_COMPARATIVE.ekphrastic.subtitle}
                  </p>
                  <p className="font-pixel-ui text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
                    {PART5_COMPARATIVE.ekphrastic.authorCredit}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {PART5_COMPARATIVE.ekphrastic.stanzas.map((st) => (
                    <div key={st.numeral} className="pixel-inset p-4 sm:p-5 border-l-4 border-sky-400">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-pixel-micro text-xs text-amber-400">{st.numeral}</span>
                        <span className="font-pixel-ui text-[10px] text-sky-400 uppercase">{st.motif}</span>
                      </div>
                      <div className="font-literary text-sm sm:text-[15px] leading-relaxed space-y-1">
                        {st.lines.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </PixelCard>
      </section>
    </div>
  );
}
