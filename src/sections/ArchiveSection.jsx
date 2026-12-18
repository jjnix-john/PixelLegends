import React, { useState } from 'react';
import {
  BookMarked,
  CheckSquare,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  FolderArchive,
  Handshake,
  Users,
} from 'lucide-react';
import { MEMBERS } from '../data/part1And2';
import { ARCHIVE_DATA } from '../data/part5To7AndArchive';
import { PixelCard, SectionHeader } from '../components/PixelPrimitives';

const ARCHIVE_TABS = [
  { id: 'checklist', label: 'CHECKLIST', icon: CheckSquare },
  { id: 'agreement', label: 'APPENDIX A: AGREEMENT', icon: Handshake },
  { id: 'log', label: 'APPENDIX B: LOG', icon: ClipboardList },
  { id: 'peer', label: 'APPENDIX C: PEER EVAL', icon: Users },
  { id: 'references', label: 'REFERENCES (APA 7TH)', icon: BookMarked },
];

export function ArchiveSection({ onPlaySfx }) {
  const [tab, setTab] = useState('checklist');
  const [selectedEvaluator, setSelectedEvaluator] = useState('jaycee');

  const memberById = Object.fromEntries(MEMBERS.map((m) => [m.id, m]));
  const evalData = ARCHIVE_DATA.peerEvaluations[selectedEvaluator] || ARCHIVE_DATA.peerEvaluations.jaycee;
  const evalMembers = evalData.order.map((id) => memberById[id]).filter(Boolean);
  const evaluator = evalMembers[0];
  const others = evalMembers.slice(1);

  return (
    <div className="space-y-8 animate-pixel-in">
      <SectionHeader
        partTag="ARCHIVE · DOCUMENTATION & REFERENCES"
        title="Checklist, Appendices &amp; Works Cited"
        subtitle="Complete collaboration documentation aligned with the Literature 101 Final Requirement: Required Content Checklist, Group Agreement, Contribution Log, Peer Evaluation Forms, and APA 7th Edition References."
        accentColor="#94a3b8"
        icon={FolderArchive}
      />

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {ARCHIVE_TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                onPlaySfx('click');
                setTab(t.id);
              }}
              className={`pixel-btn px-3.5 py-2 text-[11px] ${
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

      {/* Checklist */}
      {tab === 'checklist' && (
        <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#10b981">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="pixel-tag bg-emerald-400 text-slate-950 font-bold">
              <FileCheck2 className="w-3.5 h-3.5" />
              VII. REQUIRED CONTENT CHECKLIST
            </span>
            <span className="font-pixel-ui text-xs text-emerald-400">
              {ARCHIVE_DATA.checklist.length}/{ARCHIVE_DATA.checklist.length} COMPLETED (100%)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[580px]">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                  <th className="p-3 border-2 border-black font-pixel-ui text-emerald-400">STATUS</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">REQUIRED OUTPUT</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-sky-400">DATE</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-purple-400">MEMBER/S IN CHARGE</th>
                </tr>
              </thead>
              <tbody>
                {ARCHIVE_DATA.checklist.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-2.5 border border-black/40 font-pixel-ui text-emerald-400">✓ DONE</td>
                    <td className="p-2.5 border border-black/40 font-medium">{row.item}</td>
                    <td className="p-2.5 border border-black/40 font-pixel-ui text-xs" style={{ color: 'var(--text-muted)' }}>
                      {row.date}
                    </td>
                    <td className="p-2.5 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {row.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PixelCard>
      )}

      {/* Appendix A: Group Agreement */}
      {tab === 'agreement' && (
        <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#f59e0b">
          <span className="pixel-tag bg-amber-400 text-slate-950 font-bold mb-4">
            APPENDIX A · GROUP AGREEMENT
          </span>
          <div className="mt-4 space-y-3">
            {ARCHIVE_DATA.groupAgreement.map((row) => (
              <div key={row.item} className="pixel-inset p-4 grid grid-cols-1 md:grid-cols-12 gap-2">
                <div className="md:col-span-4 font-pixel-ui text-xs text-amber-400 uppercase">
                  {row.item}
                </div>
                <div className="md:col-span-8 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {row.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="font-pixel-ui text-xs text-sky-400 mb-3">
              MEMBER NAMES &amp; SIGNATURES (SIGNED 12/18/2026)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {ARCHIVE_DATA.signatories.map((sig) => (
                <div key={sig.memberId} className="pixel-box-sm p-3 text-center flex flex-col justify-between">
                  <div className="bg-white border-2 border-black h-16 flex items-center justify-center p-1.5 mb-2.5 overflow-hidden">
                    <img
                      src={sig.signature}
                      alt={`Signature of ${sig.name}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-pixel-ui text-[11px] font-bold leading-snug">
                      {sig.name}
                    </div>
                    <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {sig.role}
                    </div>
                    <div className="font-pixel-micro text-[8px] text-emerald-400 mt-1.5">
                      SIGNED {sig.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PixelCard>
      )}

      {/* Appendix B: Individual Contribution Log */}
      {tab === 'log' && (
        <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#38bdf8">
          <span className="pixel-tag bg-sky-400 text-slate-950 font-bold mb-4">
            APPENDIX B · INDIVIDUAL CONTRIBUTION LOG
          </span>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                  <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">DATE</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-sky-400">MEMBER</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-emerald-400">TASK OR CONTRIBUTION</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-purple-400">INITIALS</th>
                </tr>
              </thead>
              <tbody>
                {ARCHIVE_DATA.contributionLog.map((entry, idx) => (
                  <tr key={idx}>
                    <td className="p-3 border border-black/40 font-pixel-ui text-xs whitespace-nowrap">{entry.date}</td>
                    <td className="p-3 border border-black/40 font-medium whitespace-nowrap">{entry.member}</td>
                    <td className="p-3 border border-black/40" style={{ color: 'var(--text-secondary)' }}>
                      {entry.task}
                    </td>
                    <td className="p-3 border border-black/40 font-pixel-micro text-[10px] text-amber-400">
                      {entry.initials}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PixelCard>
      )}

      {/* Appendix C: Peer Evaluation Form */}
      {tab === 'peer' && (
        <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#a855f7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="pixel-tag bg-purple-400 text-slate-950 font-bold">
              APPENDIX C · PEER EVALUATION FORM
            </span>
            <span className="font-pixel-ui text-[10px]" style={{ color: 'var(--text-muted)' }}>
              SCALE: 4 ALWAYS · 3 OFTEN · 2 SOMETIMES · 1 RARELY
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="font-pixel-ui text-xs mr-1" style={{ color: 'var(--text-secondary)' }}>
              VIEW FORM FOR:
            </span>
            {MEMBERS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onPlaySfx('click');
                  setSelectedEvaluator(m.id);
                }}
                className="pixel-btn px-2.5 py-1.5 text-[11px]"
                style={{
                  backgroundColor: selectedEvaluator === m.id ? m.accent : 'var(--bg-elevated)',
                  color: selectedEvaluator === m.id ? '#090712' : 'var(--text-primary)',
                }}
              >
                {m.shortName}
              </button>
            ))}
          </div>

          <div className="pixel-inset p-4 mb-4 text-xs sm:text-sm space-y-1.5">
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              <div>
                <span className="font-pixel-ui text-amber-400">EVALUATOR (SELF): </span>
                <span className="font-semibold">{evalData.evaluatorName}</span>
              </div>
              <div>
                <span className="font-pixel-ui text-sky-400">GROUP: </span>
                <span className="font-semibold">Pixel Legends (BSIT-4B)</span>
              </div>
            </div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Legend: Self = {evaluator.name}
              {others.map((o, idx) => ` | M${idx + 2} = ${o.name}`).join('')}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                  <th className="p-3 border-2 border-black font-pixel-ui text-amber-400">CRITERIA</th>
                  <th className="p-3 border-2 border-black font-pixel-ui text-emerald-400 text-center">
                    SELF ({evaluator.shortName})
                  </th>
                  {others.map((o, idx) => (
                    <th key={o.id} className="p-3 border-2 border-black font-pixel-ui text-sky-400 text-center">
                      M{idx + 2} ({o.shortName})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ARCHIVE_DATA.peerEvalCriteria.map((crit) => (
                  <tr key={crit}>
                    <td className="p-3 border border-black/40">{crit}</td>
                    <td className="p-3 border border-black/40 text-center font-pixel-ui text-emerald-400">4</td>
                    {others.map((o) => (
                      <td key={o.id} className="p-3 border border-black/40 text-center font-pixel-ui text-sky-300">
                        4
                      </td>
                    ))}
                  </tr>
                ))}
                <tr style={{ backgroundColor: 'var(--bg-inset)' }}>
                  <td className="p-3 border-2 border-black font-pixel-ui text-amber-400">TOTAL (OUT OF 24)</td>
                  <td className="p-3 border-2 border-black text-center font-pixel-micro text-xs text-emerald-400">24/24</td>
                  {others.map((o) => (
                    <td key={o.id} className="p-3 border-2 border-black text-center font-pixel-micro text-xs text-amber-400">
                      24/24
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Evaluator's Qualitative Reflections */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="pixel-inset p-4 border-l-4 border-emerald-400">
              <div className="font-pixel-ui text-xs text-emerald-400 mb-2">
                1. MOST VALUABLE CONTRIBUTION OF EACH MEMBER
              </div>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {evalData.mostValuable}
              </p>
            </div>
            <div className="pixel-inset p-4 border-l-4 border-amber-400">
              <div className="font-pixel-ui text-xs text-amber-400 mb-2">
                2. CHALLENGES ENCOUNTERED &amp; HOW THEY WERE ADDRESSED
              </div>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {evalData.challenges}
              </p>
            </div>
          </div>
        </PixelCard>
      )}

      {/* Complete References (APA 7th) */}
      {tab === 'references' && (
        <PixelCard className="p-5 sm:p-6 animate-pixel-in" accentTop="#f59e0b">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span className="pixel-tag bg-amber-400 text-slate-950 font-bold">
              <BookMarked className="w-3.5 h-3.5" />
              COMPLETE REFERENCES (APA 7TH EDITION)
            </span>
            <span className="font-pixel-ui text-xs" style={{ color: 'var(--text-muted)' }}>
              {ARCHIVE_DATA.references.length} CITED SOURCES
            </span>
          </div>

          <ol className="space-y-3">
            {ARCHIVE_DATA.references.map((ref, idx) => (
              <li
                key={idx}
                className="pixel-inset p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex gap-3">
                  <span className="font-pixel-micro text-[10px] text-amber-400 mt-1 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-literary" style={{ color: 'var(--text-secondary)' }}>
                    {ref.citation}
                  </span>
                </div>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-btn bg-sky-400 text-slate-950 px-2.5 py-1 text-[10px] font-bold shrink-0 w-fit"
                  >
                    SOURCE <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </PixelCard>
      )}
    </div>
  );
}
