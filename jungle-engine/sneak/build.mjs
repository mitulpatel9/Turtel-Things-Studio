// Fri 4 Dec main episode: "Ellie Tries to Sneak Past Sleeping Leo" (5:00 incl. 15 s end screen).
// Run from jungle-engine/:  node sneak/build.mjs
// Uses the upgrades: voice effects (decodeVoice), Kenney SFX (sfx), reactions + crowd (react), theme/motifs (music).
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {decodeVoice} from '../tools/voicefx.mjs';
import {makeSfx} from '../tools/sfx.mjs';
import {makeReactions} from '../tools/reactions.mjs';
import {makeMusic} from '../tools/music.mjs';

const NAME = 'sneak';
const S = JSON.parse(fs.readFileSync(`${NAME}/script.json`, 'utf8'));
const SR = 48000, OUT = `public/${NAME}`;
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync(`src/${NAME}`, {recursive: true});
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const sfx = makeSfx(SR), react = makeReactions(SR), music = makeMusic(SR);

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
    const pcm = trim(decodeVoice(`${dir}/audio.mp3`, who, SR));
    const s = start + at, e = s + pcm.length / SR;
    if (e > start + sc.dur) console.warn(`WARN line runs past scene end: ${sc.id} "${text}" by ${(e - start - sc.dur).toFixed(2)}s`);
    for (const m of JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary')) {
      const w = m.Data.text.Text;
      if (!/[A-Za-z0-9]/.test(w)) continue;
      words.push({w, n: norm(w), who, s: +(s + m.Data.Offset / 1e7).toFixed(3), e: +(s + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3)});
    }
    lines.push({scene: sc.id, who, text, s: +s.toFixed(3), e: +e.toFixed(3)});
    pcms.push({t: s, pcm, who});
    console.log(`${sc.id.padEnd(8)} ${(s - start).toFixed(2).padStart(6)} -> ${(e - start).toFixed(2).padStart(6)}  ${who}: ${text}`);
  }
  scenes.push({id: sc.id, start: +start.toFixed(3), end: +(start + sc.dur).toFixed(3)});
  t0 += sc.dur;
}
words.sort((a, b) => a.s - b.s);
const ls = [...lines].sort((a, b) => a.s - b.s);
for (let i = 1; i < ls.length; i++) if (ls[i].s < ls[i - 1].e + 0.05) console.warn(`WARN overlap: "${ls[i - 1].text}" / "${ls[i].text}"`);
const duration = +t0.toFixed(3);
const SC = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
fs.writeFileSync(`src/${NAME}/tl.json`, JSON.stringify({duration, scenes, lines, words, SC}));
console.log('duration', duration, 'lines', lines.length);

// ---------- mix ----------
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N), fx = new Float32Array(N), mus = new Float32Array(N);
const mixIn = (buf, a, at, g = 1) => { const o = Math.round(at * SR); for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) buf[o + i] += a[i] * g; };
for (const p of pcms) mixIn(voice, p.pcm, p.t, p.who === 'turtel' ? 1 : 0.92);
// reactions go on the voice track (music ducks under them)
const R = [
  ['cold', 2.3, 'ellie', 'gasp', 0.7], ['tiptoe', 9.0, 'ellie', 'uhoh', 0.0],
  ['setup', 15.4, 'pip', 'whoa', 0.7], ['setup', 6.8, 'crowd', 'wow', 0.6],
  ['problem', 5.2, 'zip', 'giggle', 0.6], ['problem', 10.6, 'mango', 'whoa', 0.7], ['problem', 13.8, 'pip', 'yay', 0.5],
  ['tiptoe', 8.6, 'crowd', 'gasp', 0.7], ['tiptoe', 14.4, 'crowd', 'aww', 0.0], ['tiptoe', 21.0, 'ellie', 'gasp', 0.6],
  ['bush', 12.4, 'ellie', 'gasp', 0.5], ['bush', 27.6, 'ellie', 'scream', 0.45], ['bush', 30.6, 'crowd', 'laugh', 0.4],
  ['lullaby', 12.6, 'snooze', 'yawn', 1.0], ['lullaby', 14.2, 'zip', 'yawn', 0.85], ['lullaby', 15.4, 'mango', 'yawn', 0.85], ['lullaby', 16.6, 'pip', 'yawn', 0.85], ['lullaby', 17.6, 'turtel', 'yawn', 0.8],
  ['low', 0.8, 'ellie', 'sigh', 0.7], ['low', 5.2, 'ellie', 'sigh', 0.5], ['low', 16.0, 'ellie', 'ooh', 0.6],
  ['river', 4.2, 'ellie', 'giggle', 0.5], ['river', 7.6, 'ellie', 'eww', 0.45], ['river', 15.4, 'ellie', 'hmm', 0.6], ['river', 21.6, 'ellie', 'yay', 0.4],
  ['payoff', 0.4, 'crowd', 'gasp', 0.5], ['payoff', 10.4, 'ellie', 'achoo', 1.2], ['payoff', 12.6, 'leo', 'whoa', 0.9], ['payoff', 14.0, 'crowd', 'gasp', 0.7], ['payoff', 30.6, 'crowd', 'laugh', 0.55],
  ['button', 2.6, 'crowd', 'laugh', 0.0], ['button', 13.4, 'crowd', 'aww', 0.6],
];
for (const [scn, off, who, name, g] of R) if (g > 0) mixIn(voice, react(who, name), SC[scn] + off, g);
let pk = 0; for (const v of voice) pk = Math.max(pk, Math.abs(v));
for (let i = 0; i < N; i++) voice[i] *= 0.8 / pk;

// ---------- sound effects ----------
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR, i); return a; };
const OWN = {
  boom: (() => { let ph = 0, l = 0; return mk(1.6, (x) => { ph += 2 * Math.PI * (32 + 55 * Math.exp(-x / 0.12)) / SR; const k = 1 - Math.exp(-2 * Math.PI * 700 * Math.exp(-x / 0.3) / SR); l += k * ((rnd() * 2 - 1) - l); return (Math.sin(ph) * Math.exp(-x / 0.45) + l * 1.6 * Math.exp(-x / 0.4)) * 0.9; }); })(),
  creak: mk(0.9, (x) => Math.sin(2 * Math.PI * (120 + 60 * Math.sin(x * 9)) * x) * Math.exp(-x / 0.6) * 0.3 * (0.6 + 0.4 * Math.sin(x * 80))),
  snore: mk(1.6, (x) => { const p = x / 1.6; return (rnd() * 2 - 1) * 0.25 * Math.sin(Math.PI * Math.min(1, p * 1.6)) ** 2 * (p < 0.62 ? 1 : 0) * (0.6 + 0.4 * Math.sin(x * 2 * Math.PI * 30)); }),
  bigsnore: mk(2.0, (x) => { const p = x / 2.0; return ((rnd() * 2 - 1) * 0.3 + Math.sin(2 * Math.PI * 70 * x) * 0.3) * Math.sin(Math.PI * Math.min(1, p * 1.6)) ** 2 * (p < 0.62 ? 1 : 0) * (0.5 + 0.5 * Math.sin(x * 2 * Math.PI * 24)); }),
  splash: (() => { let l = 0; return mk(1.0, (x) => { const k = 1 - Math.exp(-2 * Math.PI * (3000 - 2600 * x) / SR); l += k * ((rnd() * 2 - 1) - l); return l * Math.exp(-x * 3) * 1.4; }); })(),
  wade: (() => { let l = 0; return mk(0.7, (x) => { const k = 1 - Math.exp(-2 * Math.PI * 900 / SR); l += k * ((rnd() * 2 - 1) - l); return l * Math.sin(Math.PI * x / 0.7) * 0.7; }); })(),
  rustle: mk(0.35, (x) => (rnd() * 2 - 1) * (rnd() < 0.25 ? 1 : 0.25) * Math.exp(-x / 0.09) * 0.4),
  wah: (() => { let ph = 0; return mk(2.2, (x) => { const seg = Math.min(3, Math.floor(x / 0.5)); const f = [233, 220, 207, 196][seg] * (seg === 3 ? 1 + 0.02 * Math.sin(x * 40) : 1); ph += 2 * Math.PI * f / SR; return (2 * ((ph / (2 * Math.PI)) % 1) - 1) * 0.12 * Math.min(1, (x % 0.5) / 0.04) * (seg === 3 ? Math.exp(-(x - 1.5) / 0.6) : 1); }); })(),
  riser: (() => { let ph = 0; return mk(2.0, (x) => { ph += 2 * Math.PI * (150 * Math.pow(6, x / 2)) / SR; return (Math.sin(ph) * 0.5 + (rnd() * 2 - 1) * 0.3 * (x / 2)) * (x / 2) * 0.3; }); })(),
  crickets: mk(4.0, (x) => Math.sin(2 * Math.PI * 4200 * x) * ((x * 18) % 1 < 0.35 && (x % 1.1) < 0.45 ? 0.035 : 0)),
  drumroll: mk(2.4, (x) => (rnd() * 2 - 1) * (0.5 + 0.5 * Math.abs(Math.sin(x * 2 * Math.PI * 14))) * Math.min(1, x / 0.4) * 0.16),
};
const add = (name, at, g = 1) => mixIn(fx, OWN[name] || sfx(name), at, g);
const cue = [
  // cold open: foot hovers, BOOM
  ['cold', 0.0, 'crickets', 0.8], ['cold', 0.2, 'bigsnore', 0.7], ['cold', 1.8, 'creak', 0.6], ['cold', 2.1, 'boom', 1.1], ['cold', 2.15, 'step_wood', 1.0], ['cold', 2.5, 'creak', 0.9], ['cold', 8.8, 'bigsnore', 0.8],
  // setup
  ['setup', 0.2, 'sparkle', 0.4], ['setup', 3.4, 'boing', 0.5], ['setup', 6.4, 'drumroll', 0.6], ['setup', 8.4, 'jingle_win', 0.5], ['setup', 14.8, 'swoosh_down', 0.6], ['setup', 15.7, 'thud', 0.8], ['setup', 15.75, 'rustle', 1], ['setup', 19.4, 'scratch', 0.5], ['setup', 25.2, 'bonk', 0.0],
  // problem
  ['problem', 0.0, 'crickets', 0.8], ['problem', 0.6, 'bigsnore', 0.7], ...[5.4, 6.2, 7.0].map((s) => ['problem', s, 'boing', 0.6]), ['problem', 7.8, 'step_grass', 0.8],
  ['problem', 10.4, 'swoosh_up', 0.7], ['problem', 12.2, 'step_grass', 0.7], ['problem', 13.4, 'swoosh_down', 0.5], ...[16.0, 16.8, 17.6, 18.4, 19.2].map((s) => ['problem', s, 'step_wood', 0.35]), ['problem', 17.8, 'tick', 0.5], ['problem', 21.4, 'scratch', 0.5], ['problem', 21.8, 'bigsnore', 0.6],
  // attempt 1: tiptoe = BOOM
  ...[4.4, 5.6, 6.8].map((s) => ['tiptoe', s, 'boom', 0.9]), ...[4.45, 5.65, 6.85].map((s) => ['tiptoe', s, 'step_wood', 1.0]), ...[4.7, 5.9, 7.1].map((s) => ['tiptoe', s, 'boing', 0.5]),
  ['tiptoe', 8.6, 'scratch', 0.6], ['tiptoe', 14.6, 'bigsnore', 0.8], ['tiptoe', 18.0, 'creak', 1.0], ['tiptoe', 19.0, 'smash', 0.6], ['tiptoe', 19.05, 'creak', 0.8], ['tiptoe', 21.4, 'swoosh_down', 0.8], ['tiptoe', 22.4, 'bigsnore', 0.6], ['tiptoe', 26.4, 'bonk', 0.0], ['tiptoe', 31.9, 'wah', 0.0],
  // attempt 2: bush
  ['bush', 2.4, 'swoosh_up', 0.7], ...[2.6, 2.9, 3.1].map((s) => ['bush', s, 'rustle', 1]), ...[8.8, 9.8, 10.8, 11.8].map((s) => ['bush', s, 'rustle', 1]), ...[8.85, 9.85, 10.85, 11.85].map((s) => ['bush', s, 'thud', 0.3]),
  ['bush', 12.4, 'scratch', 0.5], ['bush', 21.0, 'bigsnore', 0.7], ...[22.4, 23.4, 24.4, 25.4].map((s) => ['bush', s, 'rustle', 0.9]), ...[22.8, 23.8, 24.8, 25.8].map((s) => ['bush', s, 'pop', 0.4]),
  ['bush', 27.2, 'swoosh_down', 0.8], ['bush', 27.4, 'punch', 0.5], ['bush', 28.4, 'thud', 0.8], ['bush', 33.0, 'wah', 0.0],
  // attempt 3: lullaby, contagious yawns
  ['lullaby', 0.4, 'sparkle', 0.5], ['lullaby', 6.6, 'swoosh_down', 0.4], ...[22.0, 22.5, 23.0, 23.4].map((s) => ['lullaby', s, 'thud', 0.6]), ['lullaby', 24.0, 'crickets', 0.9],
  ['lullaby', 28.4, 'bigsnore', 0.7], ['lullaby', 28.6, 'snore', 1.0], ['lullaby', 30.0, 'snore', 0.9], ['lullaby', 32.0, 'bigsnore', 0.6], ['lullaby', 33.2, 'snore', 0.8], ['lullaby', 36.4, 'wah', 0.0],
  // low point
  ['low', 0.6, 'thud', 0.6], ['low', 1.0, 'crickets', 0.6], ['low', 6.0, 'sparkle', 0.4], ['low', 12.2, 'splash', 0.3], ['low', 14.2, 'wade', 0.6], ['low', 16.2, 'ding', 0.9],
  // river
  ['river', 0.4, 'splash', 0.8], ...[2.0, 3.4, 4.8, 6.2, 7.6, 9.0].map((s) => ['river', s, 'wade', 0.7]), ['river', 6.8, 'splash', 0.35], ['river', 8.0, 'boing', 0.4], ['river', 9.6, 'bigsnore', 0.6],
  ['river', 10.6, 'swoosh_down', 0.4], ['river', 15.6, 'pop', 0.5], ...[18.6, 20.0, 21.4].map((s) => ['river', s, 'wade', 0.7]), ['river', 22.4, 'splash', 0.5], ['river', 23.4, 'sparkle', 0.6], ['river', 28.0, 'step_grass', 0.5], ['river', 29.0, 'step_grass', 0.5],
  // payoff: the sneeze
  ['payoff', 0.6, 'ding', 0.6], ['payoff', 8.2, 'riser', 0.8], ['payoff', 10.7, 'boom', 1.2], ['payoff', 10.8, 'swoosh_up', 1.0], ['payoff', 12.4, 'thud', 1.0],
  ...[13.4, 13.9, 14.4, 14.9, 15.4].map((s) => ['payoff', s, 'thud', 0.7]), ['payoff', 15.6, 'scratch', 0.6], ['payoff', 20.2, 'wah', 0.0], ['payoff', 30.4, 'boing', 0.5],
  // button
  ['button', 0.4, 'jingle_funny', 0.5], ['button', 8.1, 'scratch', 0.6], ['button', 8.3, 'crickets', 0.8], ['button', 12.6, 'wah', 0.5],
];
for (const [scn, off, name, g] of cue) if (g > 0) add(name, SC[scn] + off, g);

// ---------- music ----------
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const put = (t, a, fn, d) => { const o = Math.round(t * SR), L = Math.round(d * SR); for (let i = 0; i < L && o + i < N; i++) if (o + i >= 0) mus[o + i] += fn(i / SR) * a; };
const piano = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 1.0) + 0.35 * Math.sin(4 * Math.PI * f * x) * Math.exp(-x / 0.5)) * Math.min(1, x / 0.004); }, d);
const pad = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * f * 1.005 * x)) * Math.min(1, x / 0.6) * Math.min(1, Math.max(0, d - x) / 0.8); }, d);
const pluck = (t, m, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.18); }, 0.6);
const kick = (t, a) => { let ph = 0; put(t, a, (x) => { ph += 2 * Math.PI * (50 + 120 * Math.exp(-x / 0.03)) / SR; return Math.sin(ph) * Math.exp(-x / 0.18); }, 0.4); };
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.06);
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.7 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.08), 0.25);
// sneaky pizzicato (tiptoe music): staccato plucks in a minor key
const sneaky = (from, to) => { const b = 60 / 104, seq = [57, 0, 60, 0, 64, 63, 62, 0, 57, 0, 60, 0, 59, 0, 0, 0]; for (let k = 0; from + k * b / 2 < to - 0.2; k++) { const m = seq[k % 16]; if (m) pluck(from + k * b / 2, m, 0.09); if (k % 4 === 0) pluck(from + k * b / 2, 45, 0.11); } };
const night = (from, to) => { const ch = [[45, 52, 57], [41, 48, 53], [43, 50, 55], [40, 47, 52]]; for (let k = 0; from + k * 4 < to - 0.5; k++) { const c = ch[k % 4], d = Math.min(4.8, to - from - k * 4); for (const m of c) pad(from + k * 4, m, d, 0.022); piano(from + k * 4 + 0.5, c[2] + 12, 2.5, 0.03); piano(from + k * 4 + 2.5, c[1] + 24, 2.0, 0.02); } };
const jungle = (from, to, b = 60 / 92) => { const ch = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]]; for (let k = 0; from + k * b * 4 < to - 0.3; k++) { const t = from + k * b * 4, c = ch[k % 4], d = Math.min(b * 4 + 0.8, to - t); for (const m of c) pad(t, m, d, 0.03); for (let e = 0; e < 8 && t + e * b / 2 < to - 0.2; e++) piano(t + e * b / 2, c[[0, 2, 1, 3, 2, 1, 3, 1][e]] + 12, 1.6, 0.045 * (e % 2 ? 0.6 : 1)); } };
const sadPad = (from, to) => { const ch = [[45, 48, 52], [41, 45, 48], [43, 47, 50], [40, 43, 47]]; for (let k = 0; from + k * 3 < to - 0.5; k++) { const c = ch[k % 4]; for (const m of c) pad(from + k * 3, m, Math.min(3.6, to - from - k * 3), 0.028); piano(from + k * 3, c[2] + 12, 2.5, 0.04); } };
const lullaby = (from, to) => { const mel = [76, 79, 76, 72, 74, 76, 72, 0]; for (let k = 0; from + k * 0.75 < to; k++) { const m = mel[k % 8]; if (m) piano(from + k * 0.75, m, 1.4, 0.05); if (k % 4 === 0) pad(from + k * 0.75, 48 + (k % 8 ? 5 : 0), 3.2, 0.02); } };
const party = (from, to) => { const b = 0.5, ch = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]]; for (let k = 0; from + k * b * 4 < to; k++) { const t = from + k * b * 4, c = ch[k % 4]; for (let q = 0; q < 4 && t + q * b < to; q++) { kick(t + q * b, 0.4); hat(t + q * b + b / 2, 0.09); if (q % 2) snare(t + q * b, 0.14); pluck(t + q * b, c[q % 3] + 12, 0.07); } for (const m of c) pad(t, m + 12, Math.min(b * 4, to - t), 0.022); } };
const adventure = (from, to) => { const b = 60 / 118, ch = [[50, 54, 57], [47, 50, 54], [43, 47, 50], [45, 49, 52]], mel = [74, 76, 78, 81, 78, 76, 74, 69]; for (let k = 0; from + k * b * 4 < to - 0.3; k++) { const t = from + k * b * 4, c = ch[k % 4]; for (const m of c) pad(t, m, Math.min(b * 4 + 0.4, to - t), 0.022); for (let q = 0; q < 4 && t + q * b < to; q++) { kick(t + q * b, 0.36); if (q % 2) snare(t + q * b, 0.14); hat(t + q * b + b / 2, 0.06); pluck(t + q * b, c[0] - 12, 0.09); } if (k % 2 === 0) for (let e = 0; e < 8 && t + e * b / 2 < to; e++) pluck(t + e * b / 2, mel[e], 0.035); } };
const file = (name, at, g = 1) => mixIn(mus, music(name), at, g * 0.14);
const P = SC;
sneaky(P.cold, P.cold + 2.0);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 14.8);
file('motif-pip', P.setup + 15.4, 1);
night(P.setup + 19.4, P.problem + 5.2);
file('motif-zip', P.problem + 5.2, 1);
sneaky(P.problem + 7.6, P.problem + 21.2);
night(P.problem + 21.4, P.tiptoe + 4.2);
sneaky(P.tiptoe + 0.4, P.tiptoe + 8.5);
sneaky(P.tiptoe + 14.8, P.tiptoe + 18.0);
night(P.tiptoe + 23.0, P.bush + 2.2);
file('motif-ellie', P.bush + 2.4, 1);
sneaky(P.bush + 4.8, P.bush + 12.3);
sneaky(P.bush + 21.4, P.bush + 27.0);
night(P.bush + 29.0, P.lullaby + 3.6);
lullaby(P.lullaby + 3.8, P.lullaby + 24.0);
file('motif-snooze', P.lullaby + 7.0, 1);
sadPad(P.low + 0.4, P.low + 16.0);
file('motif-ellie', P.low + 16.4, 1.2);
adventure(P.low + 18.6, P.river + 10.4);
sneaky(P.river + 10.6, P.river + 17.4);
adventure(P.river + 18.4, P.payoff + 8.0);
night(P.payoff + 16.0, P.payoff + 30.2);
file('motif-leo', P.payoff + 16.0, 0.8);
party(P.button + 0.4, P.button + 8.0);
file('theme-end-15s', P.end, 1.4);
// make the end-screen music stand out a bit (no voices there)
const endPeak = (() => { let m = 0; for (let i = Math.round(P.end * SR); i < N; i++) m = Math.max(m, Math.abs(mus[i])); return m; })();

let mpk = 0; for (let i = 0; i < Math.round(P.end * SR); i++) mpk = Math.max(mpk, Math.abs(mus[i]));
let env = 0; const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
const out = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const v = Math.abs(voice[i]); env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.5 * Math.min(1, env / 0.08), x = i / SR;
  const fade = Math.min(1, x / 0.3) * Math.min(1, (duration - x) / 1.5);
  const mg = x >= P.end ? 0.45 / Math.max(endPeak, 1e-6) : 0.24 / mpk;
  const s = voice[i] + fx[i] * 0.55 + mus[i] * mg * duck * fade;
  const l = Math.round(Math.max(-1, Math.min(1, s)) * 32767); out[2 * i] = l; out[2 * i + 1] = l;
}
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + out.byteLength, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(out.byteLength, 40);
fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
console.log('mix written');
