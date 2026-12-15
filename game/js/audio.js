// Pasar Malam Twins — WebAudio synth sounds, no audio assets to load.
'use strict';

let audioCtx = null;
let soundMuted = false;

function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function tone(freq, start, dur, type, gain) {
  const ctx = ensureAudio(); if (!ctx || soundMuted) return;
  const osc = ctx.createOscillator(), amp = ctx.createGain();
  osc.type = type || 'sine'; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain || 0.16, ctx.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
  osc.connect(amp); amp.connect(ctx.destination);
  osc.start(ctx.currentTime + start); osc.stop(ctx.currentTime + start + dur + 0.02);
}
function playFoundChime(combo) {
  const base = 660 + Math.min(combo, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.12);
}
function playWrongBuzz() { tone(160, 0, 0.22, 'sawtooth', 0.09); tone(118, 0.05, 0.26, 'sawtooth', 0.08); }
function playHintShimmer() { tone(1180, 0, 0.3, 'sine', 0.1); tone(1560, 0.1, 0.36, 'sine', 0.09); }
function playWinFanfare() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.17));
}
function toggleMute() {
  soundMuted = !soundMuted;
  document.getElementById('mute-button').textContent = soundMuted ? '🔇' : '🔊';
  return soundMuted;
}
