import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, Trophy, X, XCircle } from 'lucide-react';
import { LORE_QUIZ } from '../data/part5To7AndArchive';

export function LoreQuizModal({ open, onClose, onPlaySfx, onFinish }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const current = LORE_QUIZ[index];

  const handleChoose = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const correct = optIdx === current.answer;
    if (correct) {
      setScore((s) => s + 1);
      onPlaySfx('levelup');
    } else {
      onPlaySfx('wrong');
    }
  };

  const handleNext = () => {
    onPlaySfx('click');
    if (index + 1 < LORE_QUIZ.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setDone(true);
      onFinish(score);
    }
  };

  const handleReset = () => {
    onPlaySfx('click');
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-pixel-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Literature 101 Lore Trial Quiz"
    >
      <div
        className="pixel-box max-w-2xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between px-4 py-3 border-b-2"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-elevated)' }}
        >
          <div className="flex items-center gap-2 font-pixel-ui text-xs sm:text-sm text-amber-400">
            <Trophy className="w-4 h-4" />
            <span>PIXEL LEGENDS · BOSS LORE TRIAL</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-rose-500 text-slate-950 px-2.5 py-1 text-xs"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {!done ? (
            <>
              <div className="flex items-center justify-between text-xs font-pixel-ui mb-4">
                <span className="pixel-tag bg-sky-400 text-slate-950">
                  QUESTION {index + 1} / {LORE_QUIZ.length}
                </span>
                <span className="text-amber-400">SCORE: {score}</span>
              </div>

              <h3 className="font-pixel-display text-xl sm:text-2xl font-bold leading-snug mb-5">
                {current.q}
              </h3>

              <div className="space-y-2.5">
                {current.options.map((opt, i) => {
                  const isChosen = selected === i;
                  const isCorrect = i === current.answer;
                  let bg = 'var(--bg-elevated)';
                  let textCol = 'var(--text-primary)';
                  if (selected !== null) {
                    if (isCorrect) {
                      bg = '#10b981';
                      textCol = '#090712';
                    } else if (isChosen && !isCorrect) {
                      bg = '#f43f5e';
                      textCol = '#090712';
                    }
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={selected !== null}
                      onClick={() => handleChoose(i)}
                      className="w-full pixel-btn justify-start text-left px-4 py-3 text-xs sm:text-sm font-sans font-medium"
                      style={{ backgroundColor: bg, color: textCol }}
                    >
                      <span className="font-pixel-micro text-[10px] mr-2 shrink-0">
                        {String.fromCharCode(65 + i)}.
                      </span>
                      <span className="flex-1">{opt}</span>
                      {selected !== null && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {selected !== null && isChosen && !isCorrect && <XCircle className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="mt-5 pixel-inset p-4 animate-pixel-in">
                  <div className="font-pixel-ui text-xs text-amber-400 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    LITERARY CODEX NOTE
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {current.fact}
                  </p>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="pixel-btn bg-amber-400 text-slate-950 px-4 py-2 text-xs font-bold"
                    >
                      {index + 1 < LORE_QUIZ.length ? 'NEXT QUESTION →' : 'VIEW RESULTS →'}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-4 animate-pixel-in">
              <div className="w-16 h-16 mx-auto mb-4 pixel-box-sm bg-amber-400 text-slate-950 flex items-center justify-center animate-pixel-float">
                <Trophy className="w-8 h-8" />
              </div>
              <div className="font-pixel-micro text-xs text-emerald-400 mb-2">TRIAL COMPLETE!</div>
              <h3 className="font-pixel-display text-3xl font-bold mb-2">
                YOU SCORED {score} / {LORE_QUIZ.length}
              </h3>
              <p className="text-sm max-w-md mx-auto mb-6" style={{ color: 'var(--text-secondary)' }}>
                {score === LORE_QUIZ.length
                  ? 'Grand Pixel Scholar! You mastered every literary insight across Homer, Poe, Villa, and Joyce.'
                  : score >= 3
                  ? 'Seasoned World Reader! Explore the portfolio chapters to uncover every literary lens.'
                  : 'Apprentice Archivist! Dive into Parts 2–5 and challenge the Lore Trial again.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="pixel-btn bg-sky-400 text-slate-950 px-4 py-2 text-xs font-bold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  PLAY AGAIN
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="pixel-btn bg-amber-400 text-slate-950 px-4 py-2 text-xs font-bold"
                >
                  BACK TO PORTFOLIO
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
