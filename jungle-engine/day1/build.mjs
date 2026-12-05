// Day 1 audio build: TTS per line (cached) -> timeline with word times + cues -> mix (voice + SFX + music).
// Run from jungle-engine/:  node day1/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import {createHash} from 'node:crypto';

const S = JSON.parse(fs.readFileSync('day1/script.json', 'utf8'));
const SR = 48000;
const OUT = 'public/day1';
fs.mkdirSync(OUT, {recursive: true});
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

async function tts(dir, voice, opts, text) {
  const key = JSON.stringify([voice, opts, text]);
  if (fs.existsSync(`${dir}/key.txt`) && fs.readFileSync(`${dir}/key.txt`, 'utf8') === key && fs.existsSync(`${dir}/audio.mp3`)) return;
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 5; a++) {
    const t = new MsEdgeTTS();
    try {
      await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: true});
      await t.toFile(dir, text, opts);
      t.close();
      fs.writeFileSync(`${dir}/key.txt`, key);
      return;
    } catch (e) { t.close(); console.warn('  retry', a, e.message); await new Promise((r) => setTimeout(r, 1500 * a)); }
  }
  throw new Error('TTS failed ' + dir);
}
const decode = (f) => new Float32Array(new Uint8Array(spawnSync(ffmpeg, ['-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 29}).stdout).buffer);
const trim = (a) => { let e = a.length - 1; while (e > 0 && Math.abs(a[e]) < 0.01) e--; return a.subarray(0, Math.min(a.length, e + Math.round(0.1 * SR))); };

// ---------- voices + timeline ----------
let t = 1.6;
const scenes = [], lines = [], pcms = [];
for (const [si, sc] of S.scenes.entries()) {
  const start = si === 0 ? 0 : t - 1.0;
  const words = [];
  for (const [li, [who, text]] of sc.lines.entries()) {
    if (li > 0) t += 0.75;
    const [voice, opts] = S.voices[who];
    const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
    process.stdout.write(`TTS ${si}_${li} `);
    await tts(dir, voice, opts, text);
    const pcm = trim(decode(`${dir}/audio.mp3`));
    const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary');
    let cur = 0;
    const lw = [];
    for (const m of meta) {
      const w = m.Data.text.Text;
      const i = text.indexOf(w, cur);
      let punct = '';
      if (i >= 0) { cur = i + w.length; punct = (text.slice(cur).match(/^[.,?!;:]+/) || [''])[0]; }
      if (!/[A-Za-z0-9]/.test(w)) continue;
      lw.push({w, n: norm(w), s: +(t + m.Data.Offset / 1e7).toFixed(3), e: +(t + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3), who, punct});
    }
    lines.push({scene: sc.id, who, text, s: +t.toFixed(3), e: +(t + pcm.length / SR).toFixed(3)});
    words.push(...lw);
    pcms.push({t, pcm, who});
    t += pcm.length / SR;
  }
  scenes.push({id: sc.id, start: +start.toFixed(3), words});
  t += 1.8;
}
const duration = +(t + 3.5).toFixed(3);
scenes.forEach((s, i) => (s.end = i + 1 < scenes.length ? scenes[i + 1].start : duration));
console.log('\nduration', duration.toFixed(1));

// ---------- cues (moments that animations and sound effects sync to) ----------
const cueSpec = {
  hook: {planted: 'planted', zip: '@zip', title: 'theory'},
  story: {rain: 'rain', sun: 'sun', cold: 'cold', anyway: 'anyway', d30: 'thirty', d100: 'hundred', flower: '@zip', mango: '@mango', hurt: 'hurt', kept: 'kept'},
  rule1: {ellie: '@ellie', ground: 'ground', spreading: 'spreading', above: 'above', below: 'below', deeper: 'deeper'},
  rule2: {shoot: 'shoot', grew: 'grew', metre: 'metre', taller: 'taller', wait: '@zip'},
  rule3: {storm: '=storm', fell: 'fell', bent: 'bent', mango: '@mango', trap: 'trap', quit: 'quit'},
  example: {rowling: 'rowling', rejected: 'rejected', twelve: 'twelve', yes: 'yes', singer: 'singer', practice: 'practice'},
  steps: {simple: 'simple', one: 'one', two: 'two', three: '>two:three', tick: 'tick'},
  outro: {roots: 'roots', keep: 'keep', subscribe: 'subscribe', comment: 'comment', tomorrow: 'tomorrow'},
};
const cues = {};
for (const sc of scenes) {
  const c = (cues[sc.id] = {start: sc.start});
  for (const [name, spec] of Object.entries(cueSpec[sc.id] || {})) {
    let time = null;
    if (spec.startsWith('@')) time = lines.find((l) => l.scene === sc.id && l.who === spec.slice(1))?.s;
    else if (spec.startsWith('=')) time = sc.words.find((w) => w.n === spec.slice(1))?.s;
    else if (spec.startsWith('>')) { const [after, w] = spec.slice(1).split(':'); const ta = c[after]; time = sc.words.find((x) => x.s > ta && x.n.startsWith(w))?.s; }
    else time = sc.words.find((w) => w.n.startsWith(spec))?.s;
    if (time == null) { console.warn('CUE MISS', sc.id, name, spec); time = (sc.start + sc.end) / 2; }
    c[name] = time;
  }
}
fs.writeFileSync('src/day1/tl.json', JSON.stringify({duration, scenes: scenes.map(({words, ...s}) => s), lines, words: scenes.flatMap((s) => s.words), cues}));

// ---------- mix ----------
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) { const o = Math.round(p.t * SR); const g = p.who === 'turtel' ? 1 : 0.92; for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i] * g; }
let pk = 0; for (const v of voice) pk = Math.max(pk, Math.abs(v)); for (let i = 0; i < N; i++) voice[i] *= 0.8 / pk;
let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR); return a; };
let lp = 0; const swish = mk(0.6, (x) => { const p = x / 0.6, fc = 500 + 2500 * Math.sin(Math.PI * p), k = 1 - Math.exp(-2 * Math.PI * fc / SR); lp += k * ((rnd() * 2 - 1) - lp); return lp * Math.sin(Math.PI * p) ** 2 * 1.1; });
const rustle = mk(0.35, (x) => (rnd() * 2 - 1) * (rnd() < 0.25 ? 1 : 0.25) * Math.exp(-x / 0.09) * 0.35);
let ph = 0; const pop = mk(0.12, (x) => { ph += 2 * Math.PI * (320 + 600 * Math.exp(-x / 0.02)) / SR; return Math.sin(ph) * Math.exp(-x / 0.035) * 0.5; });
const ding = mk(1.5, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x) * Math.exp(-x / 0.3)) * Math.exp(-x / 0.5) * 0.22);
let ph2 = 0; const thump = mk(0.4, (x) => { ph2 += 2 * Math.PI * (55 + 60 * Math.exp(-x / 0.05)) / SR; return Math.sin(ph2) * Math.exp(-x / 0.12) * 0.7; });
const check = mk(0.35, (x) => Math.sin(2 * Math.PI * (x < 0.09 ? 880 : 1318.5) * x) * Math.exp(-(x < 0.09 ? x : x - 0.09) / 0.12) * 0.22);
let ph3 = 0; const riser = mk(2.2, (x) => { ph3 += 2 * Math.PI * (200 * Math.pow(4, x / 2.2)) / SR; return Math.sin(ph3) * (x / 2.2) * 0.14; });
const drip = mk(0.2, (x) => Math.sin(2 * Math.PI * (700 + 900 * Math.exp(-x / 0.03)) * x) * Math.exp(-x / 0.05) * 0.3);
let lp2 = 0; const thunder = mk(2.5, (x) => { const k = 1 - Math.exp(-2 * Math.PI * 180 / SR); lp2 += k * ((rnd() * 2 - 1) - lp2); return lp2 * 3 * Math.exp(-x / 0.8) * Math.min(1, x / 0.05); });
const bell = mk(1.6, (x) => (Math.sin(2 * Math.PI * 1760 * x) + 0.6 * Math.sin(2 * Math.PI * 2637 * x)) * Math.exp(-x / 0.5) * 0.18);
const fx = new Float32Array(N);
const add = (a, at, g = 1) => { const o = Math.round(at * SR); for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) fx[o + i] += a[i] * g; };
const rain = (from, to, g) => { let l = 0; for (let i = Math.round(from * SR); i < Math.min(N, Math.round(to * SR)); i++) { const x = i / SR; const env = Math.min(1, (x - from) / 1, (to - x) / 1); const k = 1 - Math.exp(-2 * Math.PI * 2500 / SR); l += k * ((rnd() * 2 - 1) - l); fx[i] += l * 0.5 * g * env; } };
const C = cues;
for (const sc of scenes) add(swish, sc.start + 0.05, 0.7);
add(rustle, 0.9, 0.7); add(drip, 1.3, 0.8); add(drip, 1.6, 0.6); add(pop, C.hook.title, 1); add(thump, C.hook.title + 0.05, 0.7);
add(ding, C.intro.start + 1.0, 0.8);
add(drip, C.story.start + 1.2, 0.6); rain(C.story.rain - 0.3, C.story.sun + 0.3, 0.8);
add(rustle, C.story.d30, 0.8); add(rustle, C.story.d100, 0.8); add(riser, C.story.flower - 0.4, 0.8); add(pop, C.story.flower + 0.6);
add(pop, C.story.mango - 0.2);
add(thump, C.rule1.start + 0.6, 0.8); add(swish, C.rule1.ground - 0.2, 0.6); add(riser, C.rule1.spreading - 0.3, 0.6); add(pop, C.rule1.above); add(pop, C.rule1.below);
add(thump, C.rule2.start + 0.6, 0.8); add(rustle, C.rule2.shoot); add(riser, C.rule2.grew - 0.2, 1.2); add(ding, C.rule2.metre, 0.9); add(pop, C.rule2.wait);
add(thump, C.rule3.start + 0.6, 0.8); rain(C.rule3.storm - 0.4, C.rule3.mango - 0.2, 1.3); add(thunder, C.rule3.storm, 1); add(thunder, C.rule3.fell - 0.2, 0.8); add(thump, C.rule3.fell + 0.3, 0.6); add(pop, C.rule3.quit, 0.8);
for (let i = 0; i < 12; i++) add(thump, C.example.rejected + i * ((C.example.yes - C.example.rejected - 0.3) / 12), 0.35);
add(ding, C.example.yes, 1); add(pop, C.example.singer); add(pop, C.example.practice);
for (const k of ['one', 'two', 'three']) { add(pop, C.steps[k]); add(check, C.steps[k] + 0.8); }
for (let i = 0; i < 7; i++) add(check, C.steps.tick + 0.3 + i * 0.25, 0.4);
add(riser, C.outro.start + 0.4, 0.8); add(ding, C.outro.keep, 0.8); add(pop, C.outro.subscribe); add(bell, C.outro.subscribe + 0.6); add(pop, C.outro.comment);

// music: soft piano + pad (80 bpm). The storm switches to a low minor drone.
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const note = (t0, m, d, a, kind) => { const f = mtof(m), o = Math.round(t0 * SR), L = Math.round(d * SR); for (let i = 0; i < L && o + i < N; i++) { const x = i / SR; let v;
  if (kind === 'p') v = (Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 1.0) + 0.35 * Math.sin(4 * Math.PI * f * x) * Math.exp(-x / 0.5) + 0.12 * Math.sin(6 * Math.PI * f * x) * Math.exp(-x / 0.3)) * Math.min(1, x / 0.004);
  else if (kind === 'pad') v = (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * f * 1.004 * x)) * Math.min(1, x / 1.0) * Math.min(1, (d - x) / 1.2);
  else v = Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 0.6) * Math.min(1, x / 0.01);
  music[o + i] += v * a; } };
const chords = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]];
const storm = [C.rule3.storm - 1, C.rule3.mango];
const beat = 60 / 80, cd = beat * 4, pat = [0, 2, 1, 3, 2, 1, 3, 1], vel = [0.9, 0.5, 0.7, 0.5, 0.8, 0.5, 0.6, 0.45];
for (let k = 0; k * cd < duration; k++) {
  const t0 = k * cd, inStorm = t0 + cd > storm[0] && t0 < storm[1];
  const ch = inStorm ? [45, 48, 52, 55] : chords[k % 4];
  for (const m of ch) note(t0, m - (inStorm ? 12 : 0), cd + 1.2, inStorm ? 0.05 : 0.03, 'pad');
  note(t0, ch[0] - 12, cd, 0.09, 'b');
  if (!inStorm && k > 0) for (let e = 0; e < 8; e++) note(t0 + e * beat / 2 + (rnd() - 0.5) * 0.01, ch[pat[e]] + 12, 2.2, 0.045 * vel[e] * (0.85 + rnd() * 0.3), 'p');
  if (!inStorm && k % 2 === 1 && k > 4) note(t0 + beat * 2, ch[3] + 24, 2, 0.02, 'p');
}
let mpk = 0; for (const v of music) mpk = Math.max(mpk, Math.abs(v));
let env = 0; const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.4 * SR));
const out = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const v = Math.abs(voice[i]); env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.5 * Math.min(1, env / 0.08), x = i / SR;
  const fade = Math.min(1, x / 1.5) * Math.min(1, (duration - x) / 2.5);
  const s = voice[i] + fx[i] * 0.55 + music[i] / mpk * 0.22 * duck * fade;
  const l = Math.round(Math.max(-1, Math.min(1, s)) * 32767); out[2 * i] = l; out[2 * i + 1] = l;
}
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + out.byteLength, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(out.byteLength, 40);
fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
console.log('mix written', `${OUT}/mix.wav`);
