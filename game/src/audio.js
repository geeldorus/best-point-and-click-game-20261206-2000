// audio.js — every sound is synthesized with WebAudio: gull cries, lantern
// flames, clock ticks, the dawn bell. No audio files, no network.

let ctx = null;
let master = null;
let enabled = true;

export function setSoundEnabled(on) { enabled = on; }
export function soundEnabled() { return enabled; }

function ensureContext() {
  if (ctx) { if (ctx.state === "suspended") ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.16, slideTo = null, delay = 0) {
  if (!enabled || !ensureContext()) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g); g.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, filterFreq, gain = 0.1, delay = 0) {
  if (!enabled || !ensureContext()) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass"; filter.frequency.value = filterFreq; filter.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(filter); filter.connect(g); g.connect(master);
  src.start(t0);
}

export const sfx = {
  click() { tone(660, 0.07, "triangle", 0.08); },
  step() { noiseBurst(0.05, 300, 0.03); },
  pickup() { tone(523, 0.12, "triangle", 0.14); tone(784, 0.18, "triangle", 0.14, null, 0.08); },
  unlock() { tone(220, 0.1, "square", 0.06); tone(440, 0.16, "square", 0.06, null, 0.1); noiseBurst(0.08, 2400, 0.06, 0.05); },
  denied() { tone(196, 0.22, "sawtooth", 0.05, 147); },
  flame() { noiseBurst(0.5, 900, 0.12); tone(392, 0.4, "sine", 0.08, 587, 0.05); },
  gull() { tone(1180, 0.28, "sawtooth", 0.045, 760); tone(1240, 0.22, "sawtooth", 0.04, 820, 0.3); },
  cat() { tone(720, 0.32, "sine", 0.1, 980); },
  gear() { for (let i = 0; i < 5; i++) noiseBurst(0.06, 1500 + i * 220, 0.09, i * 0.11); },
  tick() { noiseBurst(0.03, 3200, 0.07); },
  chime() { [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.5, "sine", 0.1, null, i * 0.13)); },
  achievement() { [523, 659, 784].forEach((f, i) => tone(f, 0.35, "triangle", 0.12, null, i * 0.1)); },
  bell() {
    [196, 294, 392, 587].forEach((f, i) => tone(f, 2.6 - i * 0.3, "sine", 0.16 / (i + 1)));
    noiseBurst(0.12, 2800, 0.05);
  },
  dawn() {
    [262, 330, 392, 523, 659, 784].forEach((f, i) => tone(f, 1.1, "triangle", 0.11, null, i * 0.22));
  },
};
