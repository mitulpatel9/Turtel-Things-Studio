// Channel theme tune + character motifs, made 100% in code (our own music, no licence needed).
// Run from jungle-engine/:  node tools/theme.mjs
// Writes public/music/theme/*.wav:
//   theme-5s.wav       full 5-second channel theme (intro of long videos, end card)
//   theme-intro-2s.wav short 2-second sting for <Intro/>
//   theme-end-15s.wav  calm 15-second bed for <EndScreen/> (ends on the theme hit)
//   motif-<who>.wav    ~1.5–2.5 s signature for each character (play when they enter or do their thing)
import fs from 'node:fs';
const SR = 48000;
const OUT = 'public/music/theme';
fs.mkdirSync(OUT, {recursive: true});
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const buf = (sec) => new Float32Array(Math.ceil(sec * SR));
const put = (b, t, src, g = 1) => { const o = Math.round(t * SR); for (let i = 0; i < src.length && o + i < b.length; i++) if (o + i >= 0) b[o + i] += src[i] * g; };
const gen = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR, i); return a; };

// ---- instruments ----
const marimba = (m, d = 0.9) => { const f = mtof(m); return gen(d, (x) => (Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 0.32) + 0.35 * Math.sin(2 * Math.PI * 4 * f * x) * Math.exp(-x / 0.04)) * Math.min(1, x / 0.002)); };
const xylo = (m, d = 0.5) => { const f = mtof(m); return gen(d, (x) => (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * 3.01 * f * x) * Math.exp(-x / 0.05)) * Math.exp(-x / 0.18) * Math.min(1, x / 0.001)); };
const pluck = (m, d = 1.2, bright = 0.5) => { // Karplus-Strong string (ukulele)
  const f = mtof(m), N = Math.round(SR / f), ring = new Float32Array(N); for (let i = 0; i < N; i++) ring[i] = rnd() * 2 - 1;
  const out = new Float32Array(Math.round(d * SR)); let p = 0;
  for (let i = 0; i < out.length; i++) { const a = ring[p], b = ring[(p + 1) % N]; const v = (a + b) * 0.5 * 0.996; ring[p] = v * (1 - bright * 0.1) + a * bright * 0.1; out[i] = a; p = (p + 1) % N; }
  return out;
};
const strum = (notes, d = 1.2, spread = 0.018) => { const out = new Float32Array(Math.round((d + spread * notes.length) * SR)); notes.forEach((m, i) => { const s = pluck(m, d); const o = Math.round(i * spread * SR); for (let k = 0; k < s.length; k++) out[o + k] += s[k] * 0.5; }); return out; };
const saw = (m, d, {att = 0.04, rel = 0.15, cut0 = 600, cut1 = 2400, vib = 0, slide = 0} = {}) => { let ph = 0, lp = 0; return gen(d, (x) => { const f = mtof(m + slide * (x / d)) * (1 + vib * Math.sin(2 * Math.PI * 5.5 * x)); ph += f / SR; const s = 2 * (ph % 1) - 1; const env = Math.min(1, x / att) * Math.min(1, Math.max(0, d - x) / rel); const fc = cut0 + (cut1 - cut0) * Math.min(1, x / 0.12); const k = 1 - Math.exp(-2 * Math.PI * fc / SR); lp += k * (s - lp); return lp * env; }); };
const tri = (m, d, att = 0.08) => { let ph = 0; return gen(d, (x) => { ph += mtof(m) / SR; const s = 1 - 4 * Math.abs((ph % 1) - 0.5); return s * Math.min(1, x / att) * Math.min(1, Math.max(0, d - x) / 0.2); }); };
const whistle = (m, d, slide = 0) => { let ph = 0; return gen(d, (x) => { ph += mtof(m + slide * x / d) * (1 + 0.012 * Math.sin(2 * Math.PI * 6 * x)) / SR; return Math.sin(2 * Math.PI * ph) * Math.min(1, x / 0.03) * Math.min(1, Math.max(0, d - x) / 0.05) * 0.6; }); };
const kick = () => { let ph = 0; return gen(0.35, (x) => { ph += (50 + 110 * Math.exp(-x / 0.03)) / SR; return Math.sin(2 * Math.PI * ph) * Math.exp(-x / 0.16); }); };
const snare = () => gen(0.22, (x) => ((rnd() * 2 - 1) * 0.7 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.07));
const shaker = () => gen(0.08, (x) => (rnd() * 2 - 1) * Math.sin(Math.PI * x / 0.08) * 0.5);
const ding = (m) => gen(1.6, (x) => (Math.sin(2 * Math.PI * mtof(m) * x) + 0.4 * Math.sin(2 * Math.PI * 2.76 * mtof(m) * x) * Math.exp(-x / 0.2)) * Math.exp(-x / 0.6));
const boing = () => { let ph = 0; return gen(0.5, (x) => { ph += (300 + 500 * Math.sin(x * 25) * Math.exp(-x / 0.2)) / SR; return Math.sin(2 * Math.PI * ph) * Math.exp(-x / 0.18); }); };

function save(name, b, pk = 0.8) {
  let p = 0; for (const v of b) p = Math.max(p, Math.abs(v));
  const out = new Int16Array(b.length * 2);
  for (let i = 0; i < b.length; i++) { const x = i / SR, fade = Math.min(1, (b.length / SR - x) / 0.05); const v = Math.round(Math.max(-1, Math.min(1, b[i] * pk / (p || 1) * fade)) * 32767); out[2 * i] = v; out[2 * i + 1] = v; }
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + out.byteLength, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(out.byteLength, 40);
  fs.writeFileSync(`${OUT}/${name}.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
  console.log(name, (b.length / SR).toFixed(2) + 's');
}

// ---- the theme: C major, 120 bpm (one beat = 0.5 s) ----
const B = 0.5;
const C = [60, 64, 67, 72], F = [65, 69, 72, 77], G = [67, 71, 74, 79], Am = [69, 72, 76, 81];
const MEL = [[0, 79], [0.5, 76], [1, 79], [1.5, 84], [2, 81], [2.5, 79], [3, 76], [3.5, 72], [4, 77], [4.5, 81], [5, 79], [5.5, 76], [6, 74], [6.5, 76], [7, 79], [7.5, 83]]; // beats
function theme(len, {melody = MEL, chords = [[0, C], [2, Am], [4, F], [6, G]], hitAt = 8, drums = true} = {}) {
  const b = buf(len);
  for (const [bt, ch] of chords) for (let k = 0; k < 2; k++) put(b, (bt + k) * B, strum(ch, 1.1), 0.55);
  for (const [bt, m] of melody) put(b, bt * B, marimba(m), 0.5);
  if (drums) for (let bt = 0; bt < hitAt; bt++) { put(b, bt * B, kick(), bt % 2 ? 0.25 : 0.45); if (bt % 2) put(b, bt * B, snare(), 0.18); put(b, bt * B + B / 2, shaker(), 0.12); }
  // final hit: big C chord + ding + boing
  put(b, hitAt * B, strum([48, 60, 64, 67, 72, 76], 1.6, 0.008), 0.8); put(b, hitAt * B, marimba(84, 1.2), 0.55); put(b, hitAt * B, ding(96), 0.25); put(b, hitAt * B, kick(), 0.5); put(b, hitAt * B + 0.05, boing(), 0.18);
  return b;
}
save('theme-5s', theme(5.2));
// 2-second sting: just the hook (4 notes) and the hit
save('theme-intro-2s', theme(2.1, {melody: [[0, 72], [0.5, 76], [1, 79], [1.5, 84]], chords: [[0, C]], hitAt: 2, drums: true}));
// 15-second calm end-screen bed: soft strums + light melody, ends on the hit
(() => {
  const b = buf(15.2), Bs = 0.6;
  const prog = [C, Am, F, G, C, Am, F, G, C, F, G, G];
  prog.forEach((ch, i) => { put(b, i * 2 * Bs, strum(ch, 1.3), 0.45); put(b, (i * 2 + 1) * Bs, strum(ch.slice(1), 1.0), 0.3); });
  const mel = [79, 76, 77, 74, 76, 72, 74, 71, 79, 81, 79, 74];
  mel.forEach((m, i) => put(b, i * 2 * Bs + 0.3, marimba(m, 1.0), 0.3));
  put(b, 24 * Bs, strum([48, 60, 64, 67, 72, 76], 1.6, 0.008), 0.7); put(b, 24 * Bs, ding(96), 0.2);
  save('theme-end-15s', b, 0.6);
})();

// ---- character motifs ----
(() => { const b = buf(2.2); put(b, 0, strum(C, 1.2), 0.6); put(b, 0.6, strum(G, 1.0), 0.5); put(b, 1.2, strum(C, 1.0), 0.6); put(b, 1.2, marimba(72), 0.4); save('motif-turtel', b); })();
(() => { const b = buf(1.4); [72, 74, 76, 79, 84, 88, 91, 96].forEach((m, i) => put(b, i * 0.07, xylo(m), 0.5)); [91, 88, 84].forEach((m, i) => put(b, 0.7 + i * 0.09, xylo(m), 0.45)); save('motif-zip', b); })();
(() => { const b = buf(1.8); [[0, 67], [0.15, 72], [0.45, 67], [0.6, 76], [0.9, 74], [1.05, 72]].forEach(([t, m]) => put(b, t, marimba(m, 0.7), 0.6)); put(b, 1.2, boing(), 0.3); save('motif-mango', b); })();
(() => { const b = buf(1.6); put(b, 0, whistle(91, 0.18, 3), 0.6); put(b, 0.22, whistle(94, 0.14), 0.6); put(b, 0.42, whistle(91, 0.14), 0.6); put(b, 0.7, whistle(96, 0.5, -2), 0.6); save('motif-pip', b); })();
(() => { const b = buf(2.4); [[0, 52, 0.7], [0.7, 55, 0.6], [1.3, 48, 1.0]].forEach(([t, m, d]) => put(b, t, tri(m, d), 0.7)); save('motif-ellie', b); })();
(() => { const b = buf(2.8); put(b, 0, saw(43, 0.9, {cut0: 300, cut1: 700, vib: 0.01}), 0.7); put(b, 1.0, saw(41, 0.8, {cut0: 300, cut1: 600}), 0.7); put(b, 1.85, saw(36, 0.9, {cut0: 250, cut1: 500, slide: -2}), 0.7); save('motif-snooze', b); })();
(() => { const b = buf(2.2); [[0, 60, 0.25], [0.28, 64, 0.25], [0.56, 67, 0.25], [0.84, 72, 1.2]].forEach(([t, m, d]) => { put(b, t, saw(m, d, {cut0: 800, cut1: 3200, vib: d > 1 ? 0.008 : 0}), 0.6); put(b, t, saw(m - 12, d, {cut0: 500, cut1: 1500}), 0.35); }); put(b, 0.84, kick(), 0.4); save('motif-leo', b); })();
fs.writeFileSync(`${OUT}/README.txt`, 'Made in code by tools/theme.mjs (Turtel Things Studio original). Free to use in all our videos.\n');
