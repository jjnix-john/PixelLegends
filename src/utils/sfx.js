// Lightweight 8-bit retro Web Audio synthesizer (zero external audio dependencies)
let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

export function playSfx(type, enabled) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const beep = (freq, startOffset, duration, wave = 'square', gainVal = 0.05) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(gainVal, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration);
  };

  if (type === 'click') {
    beep(587.33, 0, 0.05, 'square', 0.04);
    beep(880, 0.035, 0.05, 'square', 0.03);
  } else if (type === 'nav') {
    beep(440, 0, 0.05, 'triangle', 0.06);
    beep(659.25, 0.05, 0.07, 'triangle', 0.05);
  } else if (type === 'levelup') {
    beep(523.25, 0, 0.08, 'square', 0.05);
    beep(659.25, 0.08, 0.08, 'square', 0.05);
    beep(783.99, 0.16, 0.08, 'square', 0.05);
    beep(1046.5, 0.24, 0.18, 'square', 0.06);
  } else if (type === 'wrong') {
    beep(220, 0, 0.1, 'sawtooth', 0.05);
    beep(164.81, 0.1, 0.14, 'sawtooth', 0.05);
  }
}
