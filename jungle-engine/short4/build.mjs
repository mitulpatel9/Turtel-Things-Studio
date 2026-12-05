// Glue of the Friend Group Short: TTS (fixed times) -> word timings -> lo-fi beat + SFX -> mix. Run from jungle-engine/
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('short4/script.json', 'utf8'));
const SR = 48000, OUT = 'public/short4';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/short4', {recursive: true});
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
async function tts(dir, voice, opts, text) {
  if (fs.existsSync(`${dir}/audio.mp3`) && fs.existsSync(`${dir}/metadata.json`)) return;
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 6; a++) {
    const t = new MsEdgeTTS();
    try { await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: true}); await t.toFile(dir, text, opts); t.close(); return; }
    catch (e) { t.close(); await new Promise((r) => setTimeout(r, 1500 * a)); }
  }
  throw new Error('TTS failed ' + text);
}
const decode = (f) => new Float32Array(new Uint8Array(spawnSync(ffmpeg, ['-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 28}).stdout).buffer);
const trim = (a) => { let e = a.length - 1; while (e > 0 && Math.abs(a[e]) < 0.01) e--; return a.subarray(0, Math.min(a.length, e + Math.round(0.08 * SR))); };

const lines = [], words = [], pcms = [];
for (const [who, text, at] of S.lines) {
  const [voice, opts] = S.voices[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  for (const m of JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    words.push({w, n: norm(w), who, s: +(at + m.Data.Offset / 1e7).toFixed(3), e: +(at + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3)});
  }
  lines.push({who, text, s: at, e: +(at + pcm.length / SR).toFixed(3)});
  pcms.push({t: at, pcm});
  console.log(who.padEnd(7), at.toFixed(1), '->', (at + pcm.length / SR).toFixed(2), text);
}
const duration = S.duration;
fs.writeFileSync('src/short4/tl.json', JSON.stringify({duration, lines, words}));

// ---- mix ----
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) { const o = Math.round(p.t * SR); for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i]; }
let pk = 0; for (const v of voice) pk = Math.max(pk, Math.abs(v));
for (let i = 0; i < N; i++) voice[i] *= 0.82 / pk;
let seed = 4; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR); return a; };
const lpN = (d, f0, f1, env, g) => { let l = 0; return mk(d, (x) => { const p = x / d, fc = f0 + (f1 - f0) * p, k = 1 - Math.exp(-2 * Math.PI * fc / SR); l += k * ((rnd() * 2 - 1) - l); return l * env(p) * g; }); };
const FX = {
  slowmo: (() => { let ph = 0; return mk(1.6, (x) => { ph += 2 * Math.PI * (300 * Math.pow(0.25, x / 1.6)) / SR; return Math.sin(ph) * Math.exp(-x / 0.9) * 0.3 + (rnd() * 2 - 1) * 0.05 * Math.exp(-x / 0.5); }); })(),
  whoosh: lpN(0.9, 400, 5000, (p) => Math.sin(Math.PI * p) ** 2, 1.4),
  crash: mk(0.9, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.15) * 0.9 + Math.sin(2 * Math.PI * 70 * x) * Math.exp(-x / 0.2)) * 0.8),
  bonk: (() => { let ph = 0; return mk(0.5, (x) => { ph += 2 * Math.PI * (900 * Math.exp(-x / 0.08) + 300) / SR; return Math.sin(ph) * Math.exp(-x / 0.12) * 0.5; }); })(),
  aura: mk(1.4, (x) => [784, 988, 1175, 1568].reduce((a, f, i) => a + (x > i * 0.07 ? Math.sin(2 * Math.PI * f * (x - i * 0.07)) * Math.exp(-(x - i * 0.07) / 0.5) : 0), 0) * 0.12),
  bass: (() => { let ph = 0; return mk(1.8, (x) => { ph += 2 * Math.PI * (40 + 70 * Math.exp(-x / 0.05)) / SR; return Math.sin(ph) * Math.exp(-x / 0.6) * 0.9; }); })(),
  squawk: mk(0.5, (x) => Math.sign(Math.sin(2 * Math.PI * (900 + 400 * Math.sin(x * 40)) * x)) * Math.exp(-x / 0.2) * 0.12),
  wink: mk(0.3, (x) => Math.sin(2 * Math.PI * (2000 + 2000 * x) * x) * Math.exp(-x / 0.08) * 0.2),
  scratch: lpN(0.5, 3000, 600, (p) => (1 - p) * (Math.floor(p * 18) % 2 ? 1 : 0.3), 1.0),
  bwomp: (() => { let ph = 0; return mk(1.2, (x) => { ph += 2 * Math.PI * (220 * Math.pow(0.5, x / 0.6)) / SR; return (Math.sign(Math.sin(ph)) * 0.3 + Math.sin(ph) * 0.7) * Math.exp(-x / 0.6) * 0.25; }); })(),
  thud: (() => { let ph = 0; return mk(0.45, (x) => { ph += 2 * Math.PI * (45 + 70 * Math.exp(-x / 0.06)) / SR; return Math.sin(ph) * Math.exp(-x / 0.14) * 0.9; }); })(),
  click: mk(0.25, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.01) * 0.8 + Math.sin(2 * Math.PI * 3000 * x) * Math.exp(-x / 0.02) * 0.3)),
  pop: (() => { let ph = 0; return mk(0.12, (x) => { ph += 2 * Math.PI * (300 + 600 * Math.exp(-x / 0.02)) / SR; return Math.sin(ph) * Math.exp(-x / 0.035) * 0.5; }); })(),
  slice: lpN(0.25, 6000, 2000, (p) => Math.exp(-p * 6), 1.2),
  fight: mk(3.4, (x) => ((rnd() * 2 - 1) * (Math.floor(x * 9) % 2 ? 0.5 : 0.15) + Math.sin(2 * Math.PI * (90 + 40 * Math.sin(x * 20)) * x) * 0.3 * (Math.floor(x * 6) % 2)) * 0.6),
  laugh: mk(1.2, (x) => Math.sin(2 * Math.PI * (500 + 80 * Math.sin(x * 50)) * x) * (Math.floor(x * 8) % 2 ? 0.12 : 0.02) * Math.exp(-x / 0.8)),
};
const fx = new Float32Array(N);
const add = (n, at, g = 1) => { const a = FX[n], o = Math.round(at * SR); for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) fx[o + i] += a[i] * g; };
// cue sheet (matches src/short4/GlueFriends.tsx)
[[0.4, 'pop', 0.8], [0.9, 'pop', 0.8], [1.4, 'pop', 0.8], [1.9, 'pop', 0.8], [2.4, 'pop', 0.8], [2.9, 'aura', 1.2],
 [3.5, 'whoosh', 0.6], [4.0, 'squawk', 0.4], [6.7, 'slice', 1.3], [6.9, 'pop', 1], [7.1, 'aura', 0.7],
 [9.9, 'whoosh', 0.6], [10.4, 'thud', 0.5], [12.6, 'whoosh', 0.8], [13.2, 'whoosh', 0.7], [13.8, 'whoosh', 0.6],
 [15.9, 'whoosh', 1.3], [16.1, 'whoosh', 1], [16.3, 'whoosh', 0.9], [17.0, 'click', 1.4], [17.05, 'aura', 0.8],
 [20.2, 'whoosh', 0.8], [20.4, 'fight', 1.1], [22.0, 'crash', 0.6], [23.0, 'thud', 0.8], [23.9, 'scratch', 1], [24.1, 'slowmo', 0.6],
 [26.5, 'bwomp', 0.4], [27.0, 'laugh', 0.6]].forEach(([at, n, g]) => add(n, at, g));
// music: bright plucks 112 bpm, frantic in the chaos, silent on the return, back at the end
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => { const o = Math.round(t * SR), L = Math.round(d * SR); for (let i = 0; i < L && o + i < N; i++) if (o + i >= 0) music[o + i] += fn(i / SR) * a; };
const pluck = (t, m, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.18); }, 0.6);
const kick = (t, a) => { let ph = 0; put(t, a, (x) => { ph += 2 * Math.PI * (48 + 90 * Math.exp(-x / 0.03)) / SR; return Math.sin(ph) * Math.exp(-x / 0.2); }, 0.4); };
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.6 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.08), 0.25);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.06);
const ch = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]];
const mel = [72, 74, 76, 79, 76, 74, 72, 67];
const quiet = (t) => (t > 16.9 && t < 17.4) || (t > 23.9 && t < 26.4);
for (let k = 0; k * (60 / 112) < 28.3; k++) {
  const bt = 60 / 112, t0 = k * bt, c = ch[Math.floor(k / 4) % 4];
  if (quiet(t0)) continue;
  const chaos = t0 > 20.3 && t0 < 23.9;
  pluck(t0, c[0] - 12, 0.12); pluck(t0 + bt / 2, c[1 + (k % 2)], 0.06);
  if (k % 2 === 0) pluck(t0, mel[(k / 2) % 8], 0.05);
  kick(t0, k % 2 === 0 ? 0.45 : 0); if (k % 2) snare(t0, 0.18); hat(t0 + bt / 2, 0.06);
  if (chaos) { snare(t0 + bt / 4, 0.18); snare(t0 + bt * 0.75, 0.18); kick(t0 + bt / 2, 0.35); }
}
let mpk = 0; for (const v of music) mpk = Math.max(mpk, Math.abs(v));
let env = 0; const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.3 * SR));
const out = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const v = Math.abs(voice[i]); env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.45 * Math.min(1, env / 0.08), x = i / SR;
  const fade = Math.min(1, x / 0.2) * Math.min(1, (24.7 - x) / 0.1 > 0 ? 1 : 0) ;
  const s = voice[i] + fx[i] * 0.6 + music[i] / mpk * 0.28 * duck * Math.min(1, x / 0.2) * Math.min(1, (duration - x) / 0.4);
  const l = Math.round(Math.max(-1, Math.min(1, s)) * 32767); out[2 * i] = l; out[2 * i + 1] = l;
}
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + out.byteLength, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(out.byteLength, 40);
fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
console.log('mix ok', duration);
