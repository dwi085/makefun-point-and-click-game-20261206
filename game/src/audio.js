// audio.js — tiny WebAudio sounds, all synthesized in code.
// No audio files: every blip is an oscillator, so the game loads
// nothing over the network.

let ctx = null;

function audioContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

// Play one short note: frequency in Hz, length in seconds, wave shape.
export function playTone(freq, seconds, type = 'sine', volume = 0.08) {
  const ac = audioContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + seconds);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + seconds);
}

export function playClick() {
  playTone(660, 0.07, 'triangle', 0.05);
}

export function playPickup() {
  playTone(523, 0.09, 'sine', 0.07);
  setTimeout(() => playTone(784, 0.12, 'sine', 0.07), 80);
}

export function playUnlock() {
  playTone(392, 0.1, 'square', 0.04);
  setTimeout(() => playTone(587, 0.14, 'square', 0.04), 110);
}

// A soft two-note chime when the lamp is lit.
export function playLampLit() {
  playTone(440, 0.25, 'sine', 0.07);
  setTimeout(() => playTone(660, 0.4, 'sine', 0.07), 180);
  setTimeout(() => playTone(880, 0.5, 'sine', 0.05), 360);
}

export function playPurr() {
  playTone(110, 0.35, 'sawtooth', 0.03);
}

// A gentle win arpeggio when the night is won.
export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => {
    setTimeout(() => playTone(f, 0.35, 'sine', 0.07), i * 140);
  });
}
