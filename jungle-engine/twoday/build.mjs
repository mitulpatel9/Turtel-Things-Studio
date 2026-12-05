// Sun 6 Dec main episode: "Two Versions of the Same Day: Turtel vs Zip" (5:00 incl. 15 s end screen).
// Run from jungle-engine/:  node twoday/build.mjs
// Uses the upgrades: voice effects (decodeVoice), Kenney SFX (sfx), reactions + crowd (react), theme/motifs (music).
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {decodeVoice} from '../tools/voicefx.mjs';
import {makeSfx} from '../tools/sfx.mjs';
import {makeReactions} from '../tools/reactions.mjs';
import {makeMusic} from '../tools/music.mjs';

const NAME = 'twoday';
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
const R = [["cold",4.2,"turtel","yawn",0.6],["cold",1,"zip","yay",0.5],["setup",18.6,"crowd","laugh",0.45],["morning",0.2,"turtel","yawn",0.5],["morning",21.6,"crowd","laugh",0.45],["morning",33,"crowd","laugh",0],["breakfast",3,"mango","gasp",0.6],["breakfast",21.8,"snooze","yawn",0.7],["breakfast",25.6,"crowd","laugh",0.4],["gift",12.6,"crowd","laugh",0.4],["gift",16.6,"crowd","aww",0.5],["journey",10.8,"crowd","laugh",0.4],["journey",21.4,"zip","giggle",0.5],["journey",34.6,"zip","uhoh",0.6],["river",8.6,"zip","scream",0.5],["river",16.6,"zip","whoa",0.6],["river",24.6,"crowd","laugh",0.4],["low",0.6,"zip","gasp",0.6],["low",12.4,"zip","sigh",0.5],["solution",4,"zip","gasp",0.5],["solution",22.8,"crowd","gasp",0.4],["payoff",1,"crowd","cheer",0.6],["payoff",14.6,"crowd","aww",0.5],["payoff",21.4,"crowd","laugh",0.5],["payoff",25.4,"crowd","cheer",0.5],["button",12.8,"crowd","laugh",0.55]];
for (const [scn, off, who, name, g] of R) if (g > 0) mixIn(voice, react(who, name), SC[scn] + off, g);
let pk = 0; for (const v of voice) pk = Math.max(pk, Math.abs(v));
for (let i = 0; i < N; i++) voice[i] *= 0.8 / pk;

// ---------- sound effects ----------
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR, i); return a; };
const OWN = {
  crumble: (() => { let l = 0; return mk(1.2, (x) => { const k = 1 - Math.exp(-2 * Math.PI * 500 / SR); l += k * ((rnd() * 2 - 1) - l); return l * Math.exp(-x * 2.5) * 1.6 * (rnd() < 0.3 ? 1.4 : 0.8); }); })(),
  scurry: mk(1.6, (x) => (rnd() < 0.06 ? (rnd() * 2 - 1) : 0) * 0.5 * Math.sin(Math.PI * x / 1.6)),
  chomp: mk(0.3, (x) => (rnd() * 2 - 1) * (x < 0.08 || (x > 0.14 && x < 0.2) ? 0.5 : 0.05) * Math.exp(-x * 4)),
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
const cue = [["cold",0.2,"bell",0.8],["cold",0.5,"bell",0.8],["cold",0.8,"bell",0.7],["cold",1,"boing",0.6],["cold",1.4,"swoosh_up",0.6],["cold",1.8,"swoosh_down",0.5],["cold",2,"pop",0.5],["cold",7.6,"boing",0.5],["setup",0.2,"swoosh_up",0.6],["setup",0.5,"sparkle",0.4],["setup",16,"scratch",0.5],["morning",2.8,"swoosh_up",0.5],["morning",3.1,"swoosh_down",0.5],["morning",3.4,"pop",0.5],["morning",14.8,"pop",0.4],["morning",15.2,"pop",0.4],["morning",15.6,"pop",0.4],["morning",16,"pop",0.4],["morning",21.2,"ding",0.6],["morning",23.2,"crickets",0.6],["morning",32.2,"snore",0.7],["breakfast",0.8,"chomp",0.8],["breakfast",1.2,"chomp",0.8],["breakfast",1.6,"chomp",0.8],["breakfast",2,"chomp",0.8],["breakfast",2.4,"chomp",0.8],["breakfast",9,"chomp",0.6],["breakfast",10.6,"chomp",0.6],["breakfast",12.4,"swoosh_up",0.6],["gift",4.2,"rustle",0.8],["gift",4.4,"rustle",0.8],["gift",4.6,"rustle",0.8],["gift",4.8,"rustle",0.8],["gift",6.2,"ding",0.5],["gift",16,"sparkle",0.6],["gift",19.6,"swoosh_up",0.6],["gift",22.2,"scratch",0.6],["journey",0.5,"step_grass",0.4],["journey",1.9,"step_grass",0.4],["journey",3.3,"step_grass",0.4],["journey",4.7,"step_grass",0.4],["journey",6.1,"step_grass",0.4],["journey",4.6,"boing",0.35],["journey",5.2,"boing",0.35],["journey",5.8,"boing",0.35],["journey",6.4,"boing",0.35],["journey",9,"swoosh_up",0.8],["journey",15.6,"swoosh_up",0.8],["journey",22.6,"swoosh_down",0.6],["journey",31.4,"scratch",0.6],["river",0.6,"scratch",0.5],["river",6,"boing",0.5],["river",6.8,"boing",0.5],["river",7.6,"boing",0.5],["river",8.4,"splash",1],["river",15,"wade",0.6],["river",16.4,"wade",0.6],["river",17.8,"wade",0.6],["river",19.2,"wade",0.6],["river",20,"swoosh_up",0.5],["low",0.6,"scratch",0.5],["low",9.6,"wah",0.5],["solution",4.4,"ding",0.6],["solution",6,"riser",0.7],["solution",7.4,"swoosh_up",0.6],["solution",8,"swoosh_up",0.6],["solution",8.6,"swoosh_up",0.6],["solution",9.2,"swoosh_up",0.6],["solution",9.8,"swoosh_up",0.6],["solution",12.6,"step_grass",0.4],["solution",14,"step_grass",0.4],["solution",15.4,"step_grass",0.4],["solution",17,"drumroll",0.6],["payoff",0.2,"jingle_win",0.6],["payoff",1.6,"smash",0.4],["payoff",14.8,"pop",0.5],["payoff",18.4,"pop",0.5],["payoff",18.6,"bell",0.8],["payoff",18.9,"bell",0.8],["button",0,"crickets",0.8],["button",6.6,"ding",0.4]];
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

adventure(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 8.4);
file('motif-zip', P.setup + 8.6, 1);
jungle(P.setup + 11.6, P.morning);
file('motif-turtel', P.morning + 0.4, 1);
jungle(P.morning + 4.0, P.morning + 23.0);
lullaby(P.morning + 26.0, P.breakfast);
jungle(P.breakfast + 0.2, P.breakfast + 18.2);
file('motif-snooze', P.breakfast + 18.4, 0.8);
sneaky(P.gift + 0.2, P.gift + 22.0);
jungle(P.gift + 22.6, P.journey);
adventure(P.journey + 0.2, P.river + 8.2);
adventure(P.river + 12.0, P.low);
sadPad(P.low + 0.4, P.low + 20.0);
adventure(P.solution + 6.8, P.solution + 17.0);
party(P.payoff + 0.2, P.payoff + 28);
file('motif-ellie', P.payoff + 14.8, 0.8);
night(P.button + 0.2, P.button + 14.8);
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
