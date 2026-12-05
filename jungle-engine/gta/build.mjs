// GTA-parody special: TTS -> fixed-length timeline (exactly 300 s) -> SFX + music -> mix.
// Run from jungle-engine/:  node gta/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('gta/script.json', 'utf8'));
const SR = 48000, OUT = 'public/gta';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/gta', {recursive: true});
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
  for (const [who, text, at] of sc.lines) {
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
    pcms.push({t: s, pcm, who});
  }
  scenes.push({id: sc.id, start, end: start + sc.dur});
  t0 += sc.dur;
}
words.sort((a, b) => a.s - b.s);
// overlap check between consecutive lines (except intentional ones)
const ls = [...lines].sort((a, b) => a.s - b.s);
for (let i = 1; i < ls.length; i++) if (ls[i].s < ls[i - 1].e - 0.05 && !/Whoa|YES/.test(ls[i].text)) console.warn(`WARN overlap: "${ls[i - 1].text}" / "${ls[i].text}"`);
const duration = t0;
const SC = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
fs.writeFileSync('src/gta/tl.json', JSON.stringify({duration, scenes, lines, words, SC}));
console.log('duration', duration, 'lines', lines.length);

// ---------- mix ----------
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) { const o = Math.round(p.t * SR); const g = p.who === 'turtel' ? 1 : 0.92; for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i] * g; }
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
  key: mk(0.04, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.005) * 0.4),
};
const fx = new Float32Array(N);
const add = (name, at, g = 1) => { const a = FX[name]; const o = Math.round(at * SR); for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) fx[o + i] += a[i] * g; };
// SFX cue sheet (scene start + offset, matching the animation in src/gta/Gta.tsx)
const S0 = SC;
const cue = [
  ['hook', 0.2, 'engine', 1], ['hook', 0.6, 'screech', 0.8], ['hook', 1.5, 'boom', 0.8], ['hook', 2.6, 'boom', 0.6], ['hook', 3.9, 'screech', 0.5], ['hook', 4.2, 'click', 1.2], ['hook', 4.25, 'tear', 0.4], ['hook', 11.4, 'whoosh', 0.7],
  ['walk', 0.1, 'swish', 0.6], ['walk', 1.0, 'rustle', 0.6], ['walk', 4.0, 'rustle', 0.5], ['walk', 7.6, 'whoosh', 0.5], ['walk', 12.5, 'rustle', 0.6], ['walk', 16.5, 'rustle', 0.5],
  ['boot', 0.1, 'swish', 0.5], ['boot', 0.9, 'click', 1], ['boot', 1.1, 'chime', 1],
  ...Array.from({length: 10}, (_, i) => ['boot', 3 + i * 1.1, 'beep', 0.6]), ['boot', 14.8, 'ding', 0.9], ['boot', 16.5, 'chime', 0.8],
  ['sucked', 1.0, 'riser', 1], ['sucked', 4.0, 'riser', 0.9], ['sucked', 6.0, 'whoosh', 1.2], ['sucked', 7.2, 'whoosh', 1], ['sucked', 8.4, 'whoosh', 1], ['sucked', 9.6, 'tear', 1.2], ['sucked', 10.0, 'glitch', 0.9], ['sucked', 10.6, 'boom', 0.5],
  ['welcome', 0.4, 'blip', 1], ['welcome', 0.8, 'blip', 1], ['welcome', 1.2, 'blip', 1], ['welcome', 9.5, 'whoosh', 0.8], ['welcome', 11.0, 'pop', 1], ['welcome', 12.6, 'pop', 1], ['welcome', 14.2, 'pop', 1], ['welcome', 15.8, 'ding', 0.9], ['welcome', 17.2, 'chime', 0.7],
  ['kidnap', 1.0, 'screech', 1], ['kidnap', 2.0, 'door', 1], ['kidnap', 3.0, 'whoosh', 0.7], ['kidnap', 6.8, 'door', 1], ['kidnap', 7.4, 'screech', 0.8], ['kidnap', 8.2, 'ring', 1], ['kidnap', 16.2, 'thud', 0.8], ['kidnap', 16.3, 'blip', 1],
  ['car', 5.0, 'door', 1], ['car', 7.0, 'whoosh', 1], ['car', 8.4, 'splash', 1.1], ['car', 13.6, 'door', 0.8], ['car', 14.2, 'engine', 1], ['car', 15.0, 'screech', 1], ['car', 17.2, 'engine', 1], ['car', 20.2, 'engine', 1], ['car', 21.0, 'screech', 0.7], ['car', 23.2, 'engine', 1], ['car', 26.2, 'engine', 1], ['car', 29.0, 'whoosh', 1.2], ['car', 30.6, 'thud', 1], ['car', 31.0, 'screech', 1], ['car', 33.0, 'door', 0.8],
  ['fight', 0.3, 'clang', 1], ['fight', 1.6, 'thud', 0.6],
  ...[6, 7.5, 9].map((s) => ['fight', s, 'pew', 0.9]), ['fight', 12.2, 'whoosh', 1.2], ['fight', 13.0, 'punch', 1], ['fight', 13.6, 'punch', 1], ['fight', 14.2, 'punch', 1], ['fight', 16.0, 'thud', 0.8],
  ['fight', 19.0, 'pew', 1], ['fight', 19.6, 'splat', 1], ['fight', 20.4, 'pew', 1], ['fight', 21.0, 'splat', 1], ['fight', 23.0, 'punch', 1], ['fight', 24.0, 'boom', 1.1],
  ['fight', 29.0, 'punch', 1], ['fight', 30.0, 'thud', 1], ['fight', 31.0, 'heal', 1.2], ['fight', 33.0, 'boom', 1.1], ['fight', 35.0, 'clang', 1], ['fight', 36.0, 'thud', 1],
  ['fight', 41.0, 'pew', 1], ['fight', 41.6, 'clang', 0.8], ['fight', 48.0, 'riser', 1], ['fight', 50.8, 'whoosh', 1.3], ['fight', 51.4, 'boom', 1.3], ['fight', 51.5, 'splat', 1.2], ['fight', 56.0, 'pew', 0.8], ['fight', 56.6, 'splat', 1], ['fight', 60.0, 'boom', 0.9],
  ['rescue', 0.5, 'clang', 1], ['rescue', 1.3, 'clang', 1], ['rescue', 2.1, 'clang', 1], ['rescue', 2.9, 'clang', 1], ['rescue', 16.5, 'passed', 1.2],
  ...Array.from({length: 14}, (_, i) => ['rescue', 17.4 + i * 0.12, 'cash', 0.8]),
  ['party', 0.2, 'whoosh', 0.8], ['party', 1.5, 'cheer', 0.9], ['party', 20.0, 'pop', 0.6], ['party', 28.6, 'click', 1.5],
  ['glitch', 0.0, 'glitch', 1.2], ['glitch', 2.0, 'glitch', 1], ['glitch', 3.4, 'riser', 0.9], ['glitch', 6.4, 'whoosh', 1.3], ['glitch', 7.2, 'tear', 1.1], ['glitch', 8.4, 'thud', 1], ['glitch', 8.8, 'thud', 0.8], ['glitch', 9.2, 'thud', 0.7],
  ['celebrate', 6.6, 'cheer', 1.1], ['celebrate', 7.0, 'whoosh', 0.8], ['celebrate', 8.6, 'whoosh', 0.8], ['celebrate', 10.2, 'whoosh', 0.8], ['celebrate', 7.0, 'pop', 0.6], ['celebrate', 8.6, 'pop', 0.6], ['celebrate', 10.2, 'pop', 0.6], ['celebrate', 15.6, 'cheer', 1.2], ['celebrate', 16.0, 'ding', 1], ['celebrate', 17.4, 'pop', 1], ['celebrate', 18.0, 'pop', 1],
];
for (const [scn, off, name, g] of cue) add(name, S0[scn] + off, g);
for (let i = 0; i < 12; i++) add('key', S0.boot + 1.6 + i * 0.1, 0.7);

// ---------- music: by section ----------
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => { const o = Math.round(t * SR), L = Math.round(d * SR); for (let i = 0; i < L && o + i < N; i++) if (o + i >= 0) music[o + i] += fn(i / SR) * a; };
const piano = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 1.0) + 0.35 * Math.sin(4 * Math.PI * f * x) * Math.exp(-x / 0.5)) * Math.min(1, x / 0.004); }, d);
const pad = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * f * 1.005 * x)) * Math.min(1, x / 0.6) * Math.min(1, (d - x) / 0.8); }, d);
const saw = (f, x) => 2 * ((f * x) % 1) - 1;
const synthBass = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (saw(f, x) * 0.6 + Math.sin(2 * Math.PI * f * x)) * Math.exp(-x / 0.25) * Math.min(1, x / 0.005); }, d);
const lead = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m) * (1 + 0.004 * Math.sin(2 * Math.PI * 5 * x)); return (Math.sin(2 * Math.PI * f * x) + 0.4 * Math.sign(Math.sin(2 * Math.PI * f * x)) * 0.3) * Math.min(1, x / 0.02) * Math.exp(-x / 0.6); }, d);
const kick = (t, a) => { let ph = 0; put(t, a, (x) => { ph += 2 * Math.PI * (50 + 120 * Math.exp(-x / 0.03)) / SR; return Math.sin(ph) * Math.exp(-x / 0.18); }, 0.4); };
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.7 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.08), 0.25);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.06);
// section 1: jungle (walk + boot + celebrate): soft piano C-Am-F-G at 92 bpm
const jungle = (from, to, b = 60 / 92) => {
  const ch = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]];
  for (let k = 0; from + k * b * 4 < to; k++) { const t = from + k * b * 4, c = ch[k % 4]; for (const m of c) pad(t, m, b * 4 + 0.8, 0.03); for (let e = 0; e < 8; e++) piano(t + e * b / 2, c[[0, 2, 1, 3, 2, 1, 3, 1][e]] + 12, 1.6, 0.045 * (e % 2 ? 0.6 : 1)); put(t, 0.08, (x) => Math.sin(2 * Math.PI * mtof(c[0] - 12) * x) * Math.exp(-x / 1.2), b * 4); }
};
// section 2: game (synthwave, A minor, 108 bpm) with drums; intensity 0..1
const game = (from, to, inten = 1, bpm = 108) => {
  const b = 60 / bpm, ch = [[45, 48, 52], [41, 45, 48], [43, 47, 50], [40, 44, 47]];
  const mel = [69, 72, 76, 74, 72, 69, 67, 69];
  for (let k = 0; from + k * b * 4 < to; k++) {
    const t = from + k * b * 4, c = ch[k % 4];
    for (const m of c) pad(t, m + 12, b * 4 + 0.6, 0.022);
    for (let e = 0; e < 8; e++) synthBass(t + e * b / 2, c[0] - 12, b / 2, 0.11);
    for (let q = 0; q < 4; q++) { kick(t + q * b, 0.5 * inten); if (q % 2) snare(t + q * b, 0.22 * inten); hat(t + q * b + b / 2, 0.08 * inten); }
    if (inten > 0.7 && k % 2 === 0) for (let e = 0; e < 8; e++) lead(t + e * b / 2, mel[e] + (k % 4 === 2 ? -2 : 0), b / 2, 0.035);
  }
};
// section 3: party (major, 120 bpm, four-on-the-floor)
const party = (from, to) => {
  const b = 0.5, ch = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]];
  for (let k = 0; from + k * b * 4 < to; k++) { const t = from + k * b * 4, c = ch[k % 4]; for (let q = 0; q < 4; q++) { kick(t + q * b, 0.5); hat(t + q * b + b / 2, 0.1); if (q % 2) snare(t + q * b, 0.18); } for (let e = 0; e < 8; e++) synthBass(t + e * b / 2, c[e % 2 ? 1 : 0] - 12, b / 2, 0.1); for (const m of c) pad(t, m + 12, b * 4, 0.025); }
};
game(S0.hook, S0.walk, 1, 120);
jungle(S0.walk, S0.sucked + 4);
game(S0.sucked + 9.6, S0.kidnap, 0.6);
game(S0.kidnap, S0.car + 14, 0.75, 112);
game(S0.car + 14, S0.rescue, 1, 128);
jungle(S0.rescue, S0.party, 60 / 80);
party(S0.party, S0.glitch);
jungle(S0.celebrate, duration, 60 / 100);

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
