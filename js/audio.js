// Web Audio API tactile sound effects — no audio files, works offline.
let ctx = null;
let master = null;

function ensure() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq0, freq1, dur, { type = 'sine', vol = 0.18, delay = 0 } = {}) {
  const c = ensure();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq0, t0);
  if (freq1 !== freq0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq1), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g); g.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.03);
}

function noise(dur, { vol = 0.12, type = 'highpass', freq = 1200, freq1 = null, q = 0.8, delay = 0 } = {}) {
  const c = ensure();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(freq, t0);
  if (freq1) f.frequency.exponentialRampToValueAtTime(freq1, t0 + dur);
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t0);
}

const SOUNDS = {
  click() {
    noise(0.03, { vol: 0.07, type: 'bandpass', freq: 1800, q: 1.4 });
    tone(620, 420, 0.035, { type: 'square', vol: 0.035 });
  },
  page() {
    noise(0.16, { vol: 0.07, type: 'bandpass', freq: 900, freq1: 2400, q: 0.6 });
  },
  key() {
    // typewriter keystroke
    noise(0.028, { vol: 0.1, type: 'bandpass', freq: 2600, q: 1.2 });
    tone(150, 90, 0.045, { type: 'triangle', vol: 0.09 });
  },
  stamp() {
    // rubber stamp thud + a light chime
    tone(120, 46, 0.16, { type: 'sine', vol: 0.32 });
    noise(0.07, { vol: 0.1, type: 'lowpass', freq: 600, q: 0.5 });
    noise(0.12, { vol: 0.05, type: 'bandpass', freq: 1500, q: 0.7, delay: 0.02 });
  },
  thud() {
    tone(96, 42, 0.2, { type: 'sine', vol: 0.3 });
    tone(84, 38, 0.24, { type: 'sine', vol: 0.24, delay: 0.12 });
    noise(0.08, { vol: 0.08, type: 'lowpass', freq: 500, q: 0.5 });
  },
  envelope() {
    noise(0.22, { vol: 0.09, type: 'bandpass', freq: 700, freq1: 3200, q: 0.5 });
    noise(0.08, { vol: 0.06, type: 'highpass', freq: 2500, delay: 0.2 });
    tone(520, 780, 0.12, { type: 'sine', vol: 0.07, delay: 0.22 });
  },
  seal() {
    // solved: wax stamp + warm bell triad
    SOUNDS.stamp();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => tone(f, f, 0.6, { type: 'sine', vol: 0.11, delay: 0.12 + i * 0.11 }));
    tone(261.63, 261.63, 1.0, { type: 'triangle', vol: 0.07, delay: 0.12 });
  },
  chime() {
    tone(880, 880, 0.22, { type: 'sine', vol: 0.06 });
    tone(1174.7, 1174.7, 0.3, { type: 'sine', vol: 0.05, delay: 0.08 });
  },
};

export const Sfx = {
  enabled: true,
  unlock() { ensure(); },
  play(name) {
    if (!this.enabled) return;
    try {
      const fn = SOUNDS[name];
      if (fn) fn();
    } catch { /* audio is a nicety; never break the game */ }
  },
  setEnabled(v) { this.enabled = !!v; },
};
