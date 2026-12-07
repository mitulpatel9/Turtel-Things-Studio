// Sat 19 Dec main episode: "New Friend: Hugo the Hippo" (5:00 incl. 15 s end screen).
// Run from jungle-engine/:  node hugo/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {decodeVoice} from '../tools/voicefx.mjs';
import {makeSfx} from '../tools/sfx.mjs';
import {makeReactions} from '../tools/reactions.mjs';
import {makeMusic} from '../tools/music.mjs';

const NAME = 'hugo';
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
    console.log(`${sc.id.padEnd(9)} ${(s - start).toFixed(2).padStart(6)} -> ${(e - start).toFixed(2).padStart(6)}  ${who}: ${text}`);
  }
  scenes.push({id: sc.id, start: +start.toFixed(3), end: +(start + sc.dur).toFixed(3)});
  t0 += sc.dur;
}
words.sort((a, b) => a.s - b.s);
const ls = [...lines].sort((a, b) => a.s - b.s);
for (let i = 1; i < ls.length; i++) if (ls[i].s < ls[i - 1].e + 0.05) console.warn(`WARN overlap: "${ls[i - 1].text}" (${ls[i - 1].e}) / "${ls[i].text}" (${ls[i].s})`);
const duration = +t0.toFixed(3);
const SC = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
fs.writeFileSync(`src/${NAME}/tl.json`, JSON.stringify({duration, scenes, lines, words, SC}));
console.log('duration', duration, 'lines', lines.length);

const N = Math.ceil(duration * SR);
const voice = new Float32Array(N), fx = new Float32Array(N), mus = new Float32Array(N);
const mixIn = (buf, a, at, g = 1) => { const o = Math.round(at * SR); for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) buf[o + i] += a[i] * g; };
for (const p of pcms) mixIn(voice, p.pcm, p.t, p.who === 'turtel' ? 1 : 0.92);

const R = [
  ['cold', 6.8, 'zip', 'scream', 0.6],
  ['cold', 9.0, 'hugo', 'oops', 0.55],
  ['meet', 3.6, 'turtel', 'whoa', 0.55],
  ['meet', 14.2, 'crowd', 'aww', 0.45],
  ['meet', 26.6, 'crowd', 'cheer', 0.4],
  ['picnic', 4.2, 'mango', 'wow', 0.5],
  ['picnic', 16.5, 'hugo', 'yawn', 0.5],
  ['picnic', 21.8, 'mango', 'scream', 0.55],
  ['picnic', 25.0, 'crowd', 'laugh', 0.45],
  ['chase', 13.8, 'crowd', 'gasp', 0.45],
  ['chase', 18.6, 'pip', 'whoa', 0.55],
  ['makeover', 12.6, 'crowd', 'wow', 0.45],
  ['makeover', 27.0, 'leo', 'scream', 0.65],
  ['makeover', 30.8, 'crowd', 'laugh', 0.5],
  ['storm', 9.0, 'crowd', 'gasp', 0.45],
  ['storm', 17.5, 'crowd', 'panic', 0.4],
  ['low', 4.4, 'zip', 'scream', 0.55],
  ['low', 22.0, 'crowd', 'aww', 0.45],
  ['fact', 7.2, 'turtel', 'yay', 0.5],
  ['fact', 16.4, 'pip', 'wow', 0.55],
  ['ferry', 9.2, 'crowd', 'wow', 0.45],
  ['ferry', 20.4, 'crowd', 'cheer', 0.5],
  ['ferry', 35.8, 'crowd', 'cheer', 0.5],
  ['button', 3.8, 'zip', 'huh', 0.5],
  ['button', 12.6, 'pip', 'huh', 0.5],
  ['button', 19.3, 'crowd', 'laugh', 0.55],
];
for (const [scn, off, who, name, g] of R) if (g > 0) mixIn(voice, react(who, name), SC[scn] + off, g);
let pk = 0; for (const v of voice) pk = Math.max(pk, Math.abs(v));
for (let i = 0; i < N; i++) voice[i] *= 0.8 / Math.max(pk, 1e-6);

let seed = 19; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR, i); return a; };
const OWN = {
  boom: (() => { let ph = 0, l = 0; return mk(1.5, (x) => { ph += 2 * Math.PI * (30 + 55 * Math.exp(-x / 0.12)) / SR; const k = 1 - Math.exp(-2 * Math.PI * 600 * Math.exp(-x / 0.3) / SR); l += k * ((rnd() * 2 - 1) - l); return (Math.sin(ph) * Math.exp(-x / 0.45) + l * 1.5 * Math.exp(-x / 0.4)) * 0.9; }); })(),
  sneeze: (() => { let l = 0; return mk(0.9, (x) => { const k = 1 - Math.exp(-2 * Math.PI * 2400 * Math.exp(-x / 0.25) / SR); l += k * ((rnd() * 2 - 1) - l); return l * Math.exp(-x / 0.22) * 1.6; }); })(),
  splash: (() => { let l = 0; return mk(1.0, (x) => { const k = 1 - Math.exp(-2 * Math.PI * (3000 - 2600 * x) / SR); l += k * ((rnd() * 2 - 1) - l); return l * Math.exp(-x * 3) * 1.4; }); })(),
  wade: (() => { let l = 0; return mk(0.7, (x) => { const k = 1 - Math.exp(-2 * Math.PI * 900 / SR); l += k * ((rnd() * 2 - 1) - l); return l * Math.sin(Math.PI * x / 0.7) * 0.75; }); })(),
  rustle: mk(0.35, (x) => (rnd() * 2 - 1) * (rnd() < 0.25 ? 1 : 0.25) * Math.exp(-x / 0.09) * 0.4),
  wah: (() => { let ph = 0; return mk(2.0, (x) => { const seg = Math.min(3, Math.floor(x / 0.45)); const f = [233, 220, 207, 196][seg]; ph += 2 * Math.PI * f / SR; return (2 * ((ph / (2 * Math.PI)) % 1) - 1) * 0.12 * Math.min(1, (x % 0.45) / 0.04) * (seg === 3 ? Math.exp(-(x - 1.35) / 0.5) : 1); }); })(),
  snore: mk(1.5, (x) => { const p = x / 1.5; return (rnd() * 2 - 1) * 0.22 * Math.sin(Math.PI * Math.min(1, p * 1.6)) ** 2 * (p < 0.62 ? 1 : 0) * (0.6 + 0.4 * Math.sin(x * 2 * Math.PI * 30)); }),
  drumroll: mk(2.0, (x) => (rnd() * 2 - 1) * (0.5 + 0.5 * Math.abs(Math.sin(x * 2 * Math.PI * 14))) * Math.min(1, x / 0.4) * 0.15),
};
const add = (name, at, g = 1) => mixIn(fx, OWN[name] || sfx(name), at, g);
const cue = [
  ['cold', 0.4, 'swoosh_up', 0.5], ['cold', 1.0, 'boing', 0.6], ['cold', 3.4, 'thud', 0.6], ['cold', 6.6, 'sneeze', 0.85], ['cold', 7.0, 'swoosh_up', 0.6],
  ['meet', 0.3, 'rustle', 0.6], ['meet', 2.0, 'step_grass', 0.5], ['meet', 16.0, 'ding', 0.4], ['meet', 24.5, 'sparkle', 0.4],
  ['picnic', 0.5, 'step_grass', 0.5], ['picnic', 4.6, 'thud', 0.55], ['picnic', 8.0, 'tap', 0.6], ['picnic', 17.2, 'snore', 0.4], ['picnic', 21.4, 'swoosh_up', 0.6], ['picnic', 22.3, 'bonk', 0.6],
  ['chase', 4.8, 'boing', 0.5], ['chase', 6.2, 'boing', 0.5], ['chase', 7.6, 'boing', 0.5], ['chase', 13.0, 'swoosh_up', 0.5], ['chase', 13.6, 'boom', 0.9], ['chase', 14.0, 'rustle', 0.7],
  ['makeover', 4.2, 'sparkle', 0.5], ['makeover', 8.8, 'tap', 0.6], ['makeover', 17.8, 'step_grass', 0.5], ['makeover', 22.8, 'thud', 0.5], ['makeover', 26.8, 'boing', 0.7], ['makeover', 27.0, 'swoosh_up', 0.6],
  ['storm', 5.6, 'splash', 0.6], ['storm', 8.8, 'error', 0.4], ['storm', 18.4, 'swoosh_up', 0.5],
  ['low', 3.6, 'swoosh_up', 0.55], ['low', 4.2, 'splash', 0.8], ['low', 22.0, 'wah', 0.55],
  ['fact', 3.2, 'ding', 0.5], ['fact', 7.0, 'sparkle', 0.55], ['fact', 12.6, 'ding', 0.45], ['fact', 17.4, 'sparkle', 0.5],
  ['ferry', 2.6, 'wade', 0.7], ['ferry', 4.2, 'splash', 0.55], ['ferry', 8.0, 'wade', 0.7], ['ferry', 13.5, 'wade', 0.7], ['ferry', 19.0, 'wade', 0.7], ['ferry', 25.0, 'wade', 0.7], ['ferry', 31.0, 'wade', 0.65], ['ferry', 36.8, 'jingle_win', 0.55],
  ['button', 2.8, 'drumroll', 0.4], ['button', 12.2, 'pop', 0.5], ['button', 19.6, 'jingle_funny', 0.55],
];
for (const [scn, off, name, g] of cue) if (g > 0) add(name, SC[scn] + off, g);

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const put = (t, a, fn, d) => { const o = Math.round(t * SR), L = Math.round(d * SR); for (let i = 0; i < L && o + i < N; i++) if (o + i >= 0) mus[o + i] += fn(i / SR) * a; };
const piano = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 1.0) + 0.35 * Math.sin(4 * Math.PI * f * x) * Math.exp(-x / 0.5)) * Math.min(1, x / 0.004); }, d);
const pad = (t, m, d, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * f * 1.005 * x)) * Math.min(1, x / 0.6) * Math.min(1, Math.max(0, d - x) / 0.8); }, d);
const pluck = (t, m, a) => put(t, a, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.18); }, 0.6);
const kick = (t, a) => { let ph = 0; put(t, a, (x) => { ph += 2 * Math.PI * (50 + 120 * Math.exp(-x / 0.03)) / SR; return Math.sin(ph) * Math.exp(-x / 0.18); }, 0.4); };
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.06);
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.7 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.08), 0.25);
const jungle = (from, to, b = 60 / 92) => { const ch = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]]; for (let k = 0; from + k * b * 4 < to - 0.3; k++) { const t = from + k * b * 4, c = ch[k % 4], d = Math.min(b * 4 + 0.8, to - t); for (const m of c) pad(t, m, d, 0.03); for (let e = 0; e < 8 && t + e * b / 2 < to - 0.2; e++) piano(t + e * b / 2, c[[0, 2, 1, 3, 2, 1, 3, 1][e]] + 12, 1.6, 0.045 * (e % 2 ? 0.6 : 1)); } };
const sadPad = (from, to) => { const ch = [[45, 48, 52], [41, 45, 48], [43, 47, 50], [40, 43, 47]]; for (let k = 0; from + k * 3 < to - 0.5; k++) { const c = ch[k % 4]; for (const m of c) pad(from + k * 3, m, Math.min(3.6, to - from - k * 3), 0.028); piano(from + k * 3, c[2] + 12, 2.5, 0.04); } };
const party = (from, to) => { const b = 0.5, ch = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]]; for (let k = 0; from + k * b * 4 < to; k++) { const t = from + k * b * 4, c = ch[k % 4]; for (let q = 0; q < 4 && t + q * b < to; q++) { kick(t + q * b, 0.4); hat(t + q * b + b / 2, 0.09); if (q % 2) snare(t + q * b, 0.14); pluck(t + q * b, c[q % 3] + 12, 0.07); } for (const m of c) pad(t, m + 12, Math.min(b * 4, to - t), 0.022); } };
const adventure = (from, to) => { const b = 60 / 118, ch = [[50, 54, 57], [47, 50, 54], [43, 47, 50], [45, 49, 52]], mel = [74, 76, 78, 81, 78, 76, 74, 69]; for (let k = 0; from + k * b * 4 < to - 0.3; k++) { const t = from + k * b * 4, c = ch[k % 4]; for (const m of c) pad(t, m, Math.min(b * 4 + 0.4, to - t), 0.022); for (let q = 0; q < 4 && t + q * b < to; q++) { kick(t + q * b, 0.36); if (q % 2) snare(t + q * b, 0.14); hat(t + q * b + b / 2, 0.06); pluck(t + q * b, c[0] - 12, 0.09); } if (k % 2 === 0) for (let e = 0; e < 8 && t + e * b / 2 < to; e++) pluck(t + e * b / 2, mel[e], 0.035); } };
const sneaky = (from, to) => { const b = 60 / 104, seq = [57, 0, 60, 0, 64, 63, 62, 0, 57, 0, 60, 0, 59, 0, 0, 0]; for (let k = 0; from + k * b / 2 < to - 0.2; k++) { const m = seq[k % 16]; if (m) pluck(from + k * b / 2, m, 0.09); if (k % 4 === 0) pluck(from + k * b / 2, 45, 0.11); } };
const file = (name, at, g = 1) => mixIn(mus, music(name), at, g * 0.14);

const P = SC;
adventure(P.cold + 0.1, P.cold + 9.5);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.meet + 0.2, P.meet + 27.5);
party(P.picnic + 0.2, P.picnic + 35.5);
adventure(P.chase + 0.2, P.chase + 27.5);
party(P.makeover + 0.2, P.makeover + 37.5);
jungle(P.storm + 0.2, P.storm + 29.5);
sadPad(P.low + 0.3, P.low + 23.5);
jungle(P.fact + 0.2, P.fact + 25.5);
party(P.ferry + 0.2, P.ferry + 41.5);
sneaky(P.button + 3.0, P.button + 13.5);
party(P.button + 14.0, P.button + 20.5);
file('theme-end-15s', P.end, 1.4);

const endPeak = (() => { let m = 0; for (let i = Math.round(P.end * SR); i < N; i++) m = Math.max(m, Math.abs(mus[i])); return m; })();
let mpk = 0; for (let i = 0; i < Math.round(P.end * SR); i++) mpk = Math.max(mpk, Math.abs(mus[i]));
let env = 0; const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
const out = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const v = Math.abs(voice[i]); env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.5 * Math.min(1, env / 0.08), x = i / SR;
  const fade = Math.min(1, x / 0.3) * Math.min(1, (duration - x) / 1.5);
  const mg = x >= P.end ? 0.45 / Math.max(endPeak, 1e-6) : 0.24 / Math.max(mpk, 1e-6);
  const s = voice[i] + fx[i] * 0.55 + mus[i] * mg * duck * fade;
  const l = Math.round(Math.max(-1, Math.min(1, s)) * 32767); out[2 * i] = l; out[2 * i + 1] = l;
}
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + out.byteLength, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(out.byteLength, 40);
fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
console.log('mix written:', `${OUT}/mix.wav`);
