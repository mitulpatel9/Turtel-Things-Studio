// Lost Waterfall v2 episode: TTS -> fixed-length timeline (exactly 300 s) -> SFX + music -> mix.
// Run from jungle-engine/:  node gta/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('waterfall2/script.json', 'utf8'));
const SR = 48000, OUT = 'public/waterfall2';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/waterfall2', {recursive: true});
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

async function tts(dir, voice, opts, text) {
  if (fs.existsSync(`${dir}/audio.mp3`) && fs.existsSync(`${dir}/metadata.json`)) return;
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 6; a++) {
    const t = new MsEdgeTTS();
    try {
      await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: true});
      await t.toFile(dir, text, opts);
      t.close();
      return;
    } catch (e) { t.close(); console.warn('  retry', a, e.message); await new Promise((r) => setTimeout(r, 1500 * a)); }
  }
  throw new Error('TTS failed ' + text);
}
const decode = (f) => new Float32Array(new Uint8Array(spawnSync(ffmpeg, ['-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 28}).stdout).buffer);
const trim = (a) => { let e = a.length - 1; while (e > 0 && Math.abs(a[e]) < 0.01) e--; return a.subarray(0, Math.min(a.length, e + Math.round(0.08 * SR))); };

// ---------- timeline with fixed scene lengths ----------
let t0 = 0;
const scenes = [], lines = [], words = [], pcms = [];
for (const sc of S.scenes) {
  const start = t0;
  for (const [who, text, at, lo = {}] of sc.lines) {
    const [voice, opts] = S.voices[who];
    const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
    await tts(dir, voice, opts, text);
    const pcm = trim(decode(`${dir}/audio.mp3`));
    const s = start + at, e = s + pcm.length / SR;
    if (e > start + sc.dur) console.warn(`WARN line runs past scene end: ${sc.id} "${text}" by ${(e - start - sc.dur).toFixed(2)}s`);
    for (const m of JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary')) {
      const w = m.Data.text.Text;
      if (!/[A-Za-z0-9]/.test(w)) continue;
      words.push({w, n: norm(w), who, s: +(s + m.Data.Offset / 1e7).toFixed(3), e: +(s + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3)});
    }
    lines.push({scene: sc.id, who, text, s: +s.toFixed(3), e: +e.toFixed(3)});
    pcms.push({t: s, pcm, who, echo: lo.echo});
  }
  scenes.push({id: sc.id, start, end: start + sc.dur});
  t0 += sc.dur;
}
words.sort((a, b) => a.s - b.s);
// overlap check between consecutive lines (except intentional ones)
const ls = [...lines].sort((a, b) => a.s - b.s);
for (let i = 1; i < ls.length; i++) if (ls[i].s < ls[i - 1].e - 0.05 && true) console.warn(`WARN overlap: "${ls[i - 1].text}" / "${ls[i].text}"`);
const duration = t0;
const SC = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
fs.writeFileSync('src/waterfall2/tl.json', JSON.stringify({duration, scenes, lines, words, SC}));
console.log('duration', duration, 'lines', lines.length);

// ---------- mix ----------
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) { const o = Math.round(p.t * SR); const g = p.who === 'turtel' ? 1 : 0.92; for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i] * g; }
for (const p of pcms) if (p.echo) for (let r = 1; r <= 4; r++) { const o = Math.round((p.t + r * 0.38) * SR), g = 0.5 ** r; for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i] * g; }
let pk = 0; for (const v of voice) pk = Math.max(pk, Math.abs(v));
for (let i = 0; i < N; i++) voice[i] *= 0.8 / pk;
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR, i); return a; };
const lpNoise = (d, fc0, fc1, env, g = 1) => { let l = 0; return mk(d, (x) => { const p = x / d, fc = fc0 + (fc1 - fc0) * p, k = 1 - Math.exp(-2 * Math.PI * fc / SR); l += k * ((rnd() * 2 - 1) - l); return l * env(p, x) * g; }); };
const tone = (d, f0, f1, tau, g) => { let ph = 0; return mk(d, (x) => { ph += 2 * Math.PI * (f0 + (f1 - f0) * (x / d)) / SR; return Math.sin(ph) * Math.exp(-x / tau) * g * Math.min(1, x / 0.004); }); };
const FX = {
  swish: lpNoise(0.6, 600, 3000, (p) => Math.sin(Math.PI * p) ** 2, 1.1),
  whoosh: lpNoise(0.9, 400, 5000, (p) => Math.sin(Math.PI * p) ** 2, 1.4),
  rustle: mk(0.35, (x) => (rnd() * 2 - 1) * (rnd() < 0.25 ? 1 : 0.25) * Math.exp(-x / 0.09) * 0.35),
  pop: tone(0.12, 900, 300, 0.035, 0.5),
  ding: mk(1.4, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x) * Math.exp(-x / 0.3)) * Math.exp(-x / 0.5) * 0.22),
  click: mk(0.05, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.004) * 0.6),
  beep: mk(0.12, (x) => Math.sin(2 * Math.PI * 1200 * x) * Math.min(1, x / 0.005) * Math.min(1, (0.12 - x) / 0.01) * 0.15),
  chime: mk(2.2, (x) => [523, 659, 784, 1046].reduce((a, f, i) => a + (x > i * 0.12 ? Math.sin(2 * Math.PI * f * (x - i * 0.12)) * Math.exp(-(x - i * 0.12) / 0.8) : 0), 0) * 0.12),
  riser: (() => { let ph = 0; return mk(3.0, (x) => { ph += 2 * Math.PI * (150 * Math.pow(6, x / 3)) / SR; return (Math.sin(ph) * 0.5 + (rnd() * 2 - 1) * 0.3 * (x / 3)) * (x / 3) * 0.35; }); })(),
  tear: mk(0.8, (x) => (rnd() * 2 - 1) * (rnd() < 0.5 ? 1 : 0.3) * Math.min(1, x / 0.05) * Math.exp(-x / 0.35) * 0.6),
  glitch: mk(0.6, (x) => Math.sign(Math.sin(2 * Math.PI * (200 + 1800 * rnd()) * x)) * (Math.floor(x * 40) % 2) * 0.15),
  blip: tone(0.15, 1500, 2200, 0.06, 0.2),
  ring: mk(1.6, (x) => (Math.floor(x * 5) % 2 === 0 && x % 0.8 < 0.6 ? (Math.sin(2 * Math.PI * 1400 * x) + Math.sin(2 * Math.PI * 1800 * x)) * 0.08 : 0)),
  screech: mk(1.0, (x) => Math.sin(2 * Math.PI * (2600 + 400 * Math.sin(x * 60)) * x) * Math.exp(-x / 0.5) * 0.12 + (rnd() * 2 - 1) * 0.08 * Math.exp(-x / 0.4)),
  splash: lpNoise(1.0, 3000, 300, (p) => Math.exp(-p * 3), 1.5),
  thud: (() => { let ph = 0; return mk(0.45, (x) => { ph += 2 * Math.PI * (45 + 70 * Math.exp(-x / 0.06)) / SR; return (Math.sin(ph) * Math.exp(-x / 0.14) + (rnd() * 2 - 1) * Math.exp(-x / 0.008) * 0.4) * 0.9; }); })(),
  punch: mk(0.25, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.02) * 0.8 + Math.sin(2 * Math.PI * 90 * x) * Math.exp(-x / 0.06)) * 0.8),
  boom: (() => { let ph = 0, l = 0; return mk(2.4, (x) => { ph += 2 * Math.PI * (35 + 60 * Math.exp(-x / 0.15)) / SR; const k = 1 - Math.exp(-2 * Math.PI * 900 * Math.exp(-x / 0.4) / SR); l += k * ((rnd() * 2 - 1) - l); return (Math.sin(ph) * Math.exp(-x / 0.6) + l * 2.2 * Math.exp(-x / 0.7)) * 0.9; }); })(),
  pew: tone(0.25, 1800, 300, 0.12, 0.3),
  splat: lpNoise(0.3, 1500, 300, (p) => Math.exp(-p * 4), 1.0),
  heal: mk(0.8, (x) => [784, 988, 1175].reduce((a, f, i) => a + (x > i * 0.08 ? Math.sin(2 * Math.PI * f * (x - i * 0.08)) * Math.exp(-(x - i * 0.08) / 0.3) : 0), 0) * 0.12),
  passed: mk(2.6, (x) => [392, 523, 659, 784, 1046].reduce((a, f, i) => a + (x > i * 0.14 ? (Math.sin(2 * Math.PI * f * (x - i * 0.14)) + 0.3 * Math.sin(4 * Math.PI * f * (x - i * 0.14))) * Math.exp(-(x - i * 0.14) / 0.7) : 0), 0) * 0.1),
  cash: mk(0.09, (x) => Math.sin(2 * Math.PI * 2400 * x) * Math.exp(-x / 0.02) * 0.2),
  engine: (() => { let ph = 0; return mk(3.0, (x) => { ph += 2 * Math.PI * (55 + 40 * Math.min(1, x / 1.2)) / SR; return (Math.sign(Math.sin(ph)) * 0.5 + Math.sin(ph * 2) * 0.5) * 0.09 * Math.min(1, x / 0.1) * Math.min(1, (3 - x) / 0.4); }); })(),
  door: mk(0.3, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.03) + Math.sin(2 * Math.PI * 160 * x) * Math.exp(-x / 0.08)) * 0.5),
  cheer: mk(2.0, (x) => (rnd() * 2 - 1) * 0.12 * Math.sin(Math.PI * x / 2) * (0.7 + 0.3 * Math.sin(x * 23))),
  clang: mk(0.6, (x) => (Math.sin(2 * Math.PI * 520 * x) + Math.sin(2 * Math.PI * 1340 * x) * 0.6) * Math.exp(-x / 0.15) * 0.2),
  whistle: mk(0.6, (x) => Math.sin(2 * Math.PI * (2600 + 140 * Math.sin(2 * Math.PI * 38 * x)) * x) * Math.min(1, x / 0.02) * Math.min(1, (0.6 - x) / 0.05) * 0.16),
  trumpet: (() => { let ph = 0; return mk(1.3, (x) => { ph += 2 * Math.PI * (240 + 160 * Math.min(1, x / 0.3) + 10 * Math.sin(x * 40)) / SR; return (2 * ((ph / (2 * Math.PI)) % 1) - 1) * Math.min(1, x / 0.05) * Math.min(1, (1.3 - x) / 0.3) * 0.18; }); })(),
  drumroll: mk(5.0, (x) => (rnd() * 2 - 1) * (0.5 + 0.5 * Math.abs(Math.sin(x * 2 * Math.PI * 14))) * Math.min(1, x / 0.5) * (0.12 + 0.12 * x / 5)),
  scratch: lpNoise(0.5, 3000, 600, (p) => (1 - p) * (Math.floor(p * 18) % 2 ? 1 : 0.3), 1.0),
  wah: (() => { let ph = 0; return mk(2.2, (x) => { const seg = Math.min(3, Math.floor(x / 0.5)); const f = [233, 220, 207, 196][seg] * (seg === 3 ? 1 + 0.02 * Math.sin(x * 40) : 1); ph += 2 * Math.PI * f / SR; return (2 * ((ph / (2 * Math.PI)) % 1) - 1) * 0.12 * Math.min(1, (x % 0.5) / 0.04) * (seg === 3 ? Math.exp(-(x - 1.5) / 0.6) : 1); }); })(),
  creak: mk(0.9, (x) => Math.sin(2 * Math.PI * (120 + 60 * Math.sin(x * 9)) * x) * Math.exp(-x / 0.6) * 0.25 * (0.6 + 0.4 * Math.sin(x * 80))),
  snore: mk(1.6, (x) => { const p = x / 1.6; return (rnd() * 2 - 1) * 0.25 * Math.sin(Math.PI * Math.min(1, p * 1.6)) ** 2 * (p < 0.62 ? 1 : 0) * (0.6 + 0.4 * Math.sin(x * 2 * Math.PI * 30)); }),
  slice: lpNoise(0.25, 6000, 2000, (p) => Math.exp(-p * 6), 1.2),
  key: mk(0.04, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.005) * 0.4),
};
const fx = new Float32Array(N);
const add = (name, at, g = 1) => { const a = FX[name]; const o = Math.round(at * SR); for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) fx[o + i] += a[i] * g; };
// extra SFX for the waterfall episode
FX.crack = mk(0.7, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.03) * (Math.floor(x * 60) % 3 ? 1 : 0.2) + Math.sin(2 * Math.PI * 80 * x) * Math.exp(-x / 0.1)) * 0.8);
FX.rewind = (() => { let ph = 0; return mk(1.8, (x) => { ph += 2 * Math.PI * (900 * Math.pow(0.2, x / 1.8) + 200 * Math.sin(x * 70)) / SR; return (Math.sin(ph) * 0.25 + (rnd() * 2 - 1) * 0.12) * (Math.floor(x * 24) % 2 ? 1 : 0.5) * Math.min(1, (1.8 - x) / 0.2); }); })();
FX.achoo = mk(1.1, (x) => (x < 0.45 ? (rnd() * 2 - 1) * 0.15 * (x / 0.45) : (rnd() * 2 - 1) * Math.exp(-(x - 0.45) / 0.18) * 0.9 + Math.sin(2 * Math.PI * 160 * x) * Math.exp(-(x - 0.45) / 0.2) * 0.5));
FX.flutter = mk(2.0, (x) => (rnd() * 2 - 1) * (Math.floor(x * 38) % 2 ? 0.35 : 0.05) * Math.sin(Math.PI * x / 2));
FX.chirp = mk(0.4, (x) => Math.sin(2 * Math.PI * (3200 + 900 * Math.sin(x * 60)) * x) * (x < 0.12 || (x > 0.2 && x < 0.32) ? 0.08 : 0));
FX.slurp = lpNoise(0.6, 900, 2500, (p) => Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(p * 60)), 0.6);
// continuous river / waterfall noise bed
const water = (from, to, g) => { let l = 0, l2 = 0; const o = Math.round(from * SR), L = Math.round((to - from) * SR); for (let i = 0; i < L && o + i < N; i++) { const k = 1 - Math.exp(-2 * Math.PI * 700 / SR); l += k * ((rnd() * 2 - 1) - l); l2 += 0.02 * (l - l2); const x = i / SR; fx[o + i] += (l * 0.8 + l2) * g * Math.min(1, x / 0.6) * Math.min(1, (to - from - x) / 0.6); } };
const S0 = SC;
water(S0.cold, S0.cold + 2.6, 0.9); water(S0.rapids, S0.shortcut, 0.35); water(S0.fog + 19, S0.log, 0.4); water(S0.log, S0.grotto, 0.8); water(S0.grotto, S0.button, 0.25);
const cue = [
  ['cold', 0.3, 'crack', 1.2], ['cold', 2.6, 'scratch', 1.2], ['cold', 7.6, 'rewind', 1.1], ['cold', 9.6, 'chime', 0.8],
  ['map', 0.5, 'whoosh', 0.6], ['map', 2.8, 'chime', 0.9], ['map', 6.0, 'whoosh', 1.1], ['map', 7.0, 'whoosh', 1.1], ['map', 11.0, 'pop', 0.8], ['map', 11.6, 'pop', 0.8], ['map', 12.2, 'pop', 0.8], ['map', 14.2, 'ding', 0.8], ['map', 20.4, 'wah', 0.4],
  ['rapids', 4.6, 'pop', 0.9], ['rapids', 6.5, 'blip', 0.8], ['rapids', 10.0, 'rustle', 1], ['rapids', 12.5, 'achoo', 1.3], ['rapids', 12.9, 'whoosh', 1.2], ['rapids', 13.6, 'splat', 1.4], ...[18.5, 19.8, 21.1, 22.4].map((s) => ['rapids', s, 'pop', 0.6]), ['rapids', 25.6, 'rustle', 1], ['rapids', 26.2, 'splat', 0.8],
  ['shortcut', 6.2, 'whoosh', 0.9], ['shortcut', 7.4, 'chirp', 1], ['shortcut', 9.6, 'whoosh', 1.3], ['shortcut', 12.5, 'pop', 0.8], ['shortcut', 18.0, 'ding', 0.5], ['shortcut', 19.6, 'swish', 0.6],
  ['cave', 6.2, 'chime', 1.0], ['cave', 6.6, 'flutter', 1.2], ['cave', 9.0, 'creak', 0.8], ['cave', 27.4, 'snore', 1], ['cave', 30.0, 'snore', 0.9],
  ['tunnels', 3.5, 'boom', 0.5], ['tunnels', 4.2, 'snore', 1.3], ...[13.0, 13.8, 14.6, 15.4].map((s) => ['tunnels', s, 'pop', 0.35]),
  ['fog', 0.5, 'whoosh', 0.6], ['fog', 4.8, 'blip', 0.8], ['fog', 5.4, 'whoosh', 1.1], ['fog', 12.4, 'wah', 0.35], ['fog', 17.4, 'ding', 0.5], ['fog', 22.6, 'whoosh', 1.2],
  ...[1.0, 1.7, 2.4].map((s) => ['log', s, 'pop', 0.6]), ['log', 3.0, 'creak', 1.1], ['log', 3.8, 'scratch', 1.1], ['log', 6.5, 'crack', 1.3], ['log', 11.0, 'whoosh', 0.6], ['log', 12.0, 'chime', 0.7],
  ...[3, 4.6, 6.2, 7.8, 9.4, 11, 12.6, 14.2, 15.8, 17.4, 19].map((s) => ['rescue', s, 'thud', 0.45]), ['rescue', 20.0, 'crack', 1.3], ['rescue', 20.3, 'whoosh', 1.1], ['rescue', 21.0, 'thud', 1.2], ['rescue', 21.1, 'splash', 1.0], ['rescue', 27.6, 'heal', 1],
  ['grotto', 0.5, 'whoosh', 0.8], ['grotto', 1.0, 'passed', 1.0], ['grotto', 9.0, 'scratch', 0.8], ['grotto', 15.0, 'ding', 0.6], ['grotto', 18.0, 'blip', 0.6], ['grotto', 24.6, 'slurp', 1],
  ['button', 1.0, 'slice', 1], ['button', 1.3, 'slice', 0.8], ['button', 1.6, 'pop', 0.8], ['button', 8.4, 'thud', 0.5], ['button', 9.6, 'thud', 0.5], ['button', 11.3, 'whoosh', 1.3], ['button', 12.3, 'thud', 1.1], ['button', 12.4, 'punch', 0.8], ['button', 12.9, 'pop', 0.8], ['button', 19.6, 'chime', 0.9],
];
for (const [scn, off, name, g] of cue) add(name, S0[scn] + off, g);

// ---------- music ----------
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => { const o = Math.round(t * SR), L = Math.round(d * SR); for (let i = 0; i < L && o + i < N; i++) if (o + i >= 0) music[o + i] += fn(i / SR) * a; };
const piano = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 1.0) + 0.35 * Math.sin(4 * Math.PI * f * x) * Math.exp(-x / 0.5)) * Math.min(1, x / 0.004); }, d);
const pad = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * f * 1.005 * x)) * Math.min(1, x / 0.6) * Math.min(1, Math.max(0, d - x) / 0.8); }, d);
const kick = (t, a) => { let ph = 0; put(t, a, (x) => { ph += 2 * Math.PI * (50 + 120 * Math.exp(-x / 0.03)) / SR; return Math.sin(ph) * Math.exp(-x / 0.18); }, 0.4); };
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.7 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.08), 0.25);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.06);
const pluck = (t, m, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.18); }, 0.6);
const jungle = (from, to, b = 60 / 92) => {
  const ch = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]];
  for (let k = 0; from + k * b * 4 < to - 0.3; k++) { const t = from + k * b * 4, c = ch[k % 4], d = Math.min(b * 4 + 0.8, to - t); for (const m of c) pad(t, m, d, 0.03); for (let e = 0; e < 8 && t + e * b / 2 < to - 0.2; e++) piano(t + e * b / 2, c[[0, 2, 1, 3, 2, 1, 3, 1][e]] + 12, 1.6, 0.045 * (e % 2 ? 0.6 : 1)); }
};
const adventure = (from, to) => {
  const b = 60 / 118, ch = [[50, 54, 57], [47, 50, 54], [43, 47, 50], [45, 49, 52]], mel = [74, 76, 78, 81, 78, 76, 74, 69];
  for (let k = 0; from + k * b * 4 < to - 0.3; k++) {
    const t = from + k * b * 4, c = ch[k % 4];
    for (const m of c) pad(t, m, Math.min(b * 4 + 0.4, to - t), 0.022);
    for (let q = 0; q < 4 && t + q * b < to; q++) { kick(t + q * b, 0.42); if (q % 2) snare(t + q * b, 0.16); hat(t + q * b + b / 2, 0.07); pluck(t + q * b, c[0] - 12, 0.1); pluck(t + q * b + b / 2, c[1 + (q % 2)], 0.05); }
    if (k % 2 === 0) for (let e = 0; e < 8 && t + e * b / 2 < to; e++) pluck(t + e * b / 2, mel[e], 0.04);
  }
};
const mystery = (from, to) => { for (const m of [38, 45, 50]) pad(from, m, to - from, 0.025); for (let x = from + 0.5; x < to - 1; x += 1.3 + rnd() * 1.2) { const m = [86, 88, 93, 81][Math.floor(rnd() * 4)]; put(x, 0.03, (y) => Math.sin(2 * Math.PI * mtof(m) * y) * Math.exp(-y / 0.6), 1.5); } };
const heartbeat = (from, to, bpm = 72) => { for (let x = from; x < to - 0.3; x += 60 / bpm) { kick(x, 0.42); kick(x + 0.22, 0.26); } for (const m of [45, 52]) pad(from, m, to - from, 0.02); };
const tense = (from, to) => { const b = 60 / 150; let k = 0; for (let x = from; x < to; x += b, k++) { kick(x, 0.45); hat(x + b / 2, 0.1); if (k % 2) snare(x, 0.2); } };
const party = (from, to) => { const b = 0.5, ch = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]]; for (let k = 0; from + k * b * 4 < to; k++) { const t = from + k * b * 4, c = ch[k % 4]; for (let q = 0; q < 4; q++) { kick(t + q * b, 0.45); hat(t + q * b + b / 2, 0.1); if (q % 2) snare(t + q * b, 0.16); pluck(t + q * b, c[q % 3] + 12, 0.07); } for (const m of c) pad(t, m + 12, b * 4, 0.022); } };
const choir = (t, d) => { for (const m of [60, 64, 67, 72]) put(t, 0.035, (x) => Math.sin(2 * Math.PI * mtof(m) * x * (1 + 0.003 * Math.sin(x * 30))) * Math.min(1, x / 0.8) * Math.min(1, (d - x) / 0.6), d); };
tense(S0.cold, S0.cold + 2.6);
jungle(S0.cold + 9.6, S0.map + 21.5);
adventure(S0.map + 21.5, S0.rapids + 6.5);
adventure(S0.rapids + 15.5, S0.shortcut + 6.2);
jungle(S0.shortcut + 12.5, S0.cave);
mystery(S0.cave, S0.fog + 5.4);
jungle(S0.fog + 5.4, S0.fog + 19);
adventure(S0.fog + 21.5, S0.log + 3.8);
heartbeat(S0.log + 6.5, S0.rescue + 20.8);
jungle(S0.rescue + 27.5, S0.grotto);
choir(S0.grotto + 1.0, 6);
jungle(S0.grotto + 6, S0.grotto + 16.4);
jungle(S0.grotto + 21, S0.button + 10.5);
party(S0.button + 10.8, duration);

let mpk = 0; for (const v of music) mpk = Math.max(mpk, Math.abs(v));
let env = 0; const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
const out = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const v = Math.abs(voice[i]); env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.5 * Math.min(1, env / 0.08), x = i / SR;
  const fade = Math.min(1, x / 0.4) * Math.min(1, (duration - x) / 1.8);
  const s = voice[i] + fx[i] * 0.55 + music[i] / mpk * 0.24 * duck * fade;
  const l = Math.round(Math.max(-1, Math.min(1, s)) * 32767); out[2 * i] = l; out[2 * i + 1] = l;
}
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + out.byteLength, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(out.byteLength, 40);
fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
console.log('mix written');
