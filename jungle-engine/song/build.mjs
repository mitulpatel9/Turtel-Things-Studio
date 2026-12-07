// Official Channel Song Main Episode (5:00): "Turtel Things Studio Song (All 11 Friends!)"
// Beat-locked 120 BPM Jungle Pop Anthem + Kokoro voices + Rhubarb lip-sync + Ambience + Two-Pass -14 LUFS mastering.
// Run from jungle-engine/: node song/build.mjs
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {makeSfx} from '../tools/sfx.mjs';
import {makeReactions} from '../tools/reactions.mjs';
import {makeMusic} from '../tools/music.mjs';
import {makeAmbience} from '../tools/ambience.mjs';
import {masterWav} from '../tools/master.mjs';
import {fitVoiceLine, buildJungleBeatTrack} from './beat.mjs';

const NAME = 'song';
const S = JSON.parse(fs.readFileSync(`${NAME}/script.json`, 'utf8'));
const SR = 48000;
const OUT = `public/${NAME}`;
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync(`src/${NAME}`, {recursive: true});

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const sfx = makeSfx(SR);
const react = makeReactions(SR);
const music = makeMusic(SR);
const ambGen = makeAmbience(SR);

let t0 = 0;
const scenes = [], lines = [], words = [], mouths = [], pcms = [];

for (const sc of S.scenes) {
  const start = t0;
  for (const [who, text, at, maxDur] of sc.lines) {
    const hash = createHash('md5').update(JSON.stringify(['kokoro', who, text])).digest('hex').slice(0, 10);
    const dir = `${OUT}/vo/${hash}`;
    const res = await fitVoiceLine({dir, who, text, maxDur, SR});
    const s = start + at;
    const e = s + res.dur;
    if (e > start + sc.dur) console.warn(`WARN line runs past scene end: ${sc.id} "${text}" by ${(e - start - sc.dur).toFixed(2)}s`);

    for (const w of res.words) {
      const clean = norm(w.w);
      if (!clean) continue;
      words.push({w: w.w, n: clean, who, s: +(s + w.s).toFixed(3), e: +(s + w.e).toFixed(3)});
    }
    for (const m of res.mouths) {
      mouths.push({who, v: m.v, s: +(s + m.s).toFixed(3), e: +(s + m.e).toFixed(3)});
    }
    lines.push({scene: sc.id, who, text, s: +s.toFixed(3), e: +e.toFixed(3)});
    pcms.push({t: s, pcm: res.pcm, who});
    console.log(`${sc.id.padEnd(8)} ${(s - start).toFixed(2).padStart(6)} -> ${(e - start).toFixed(2).padStart(6)}  ${who.padEnd(6)} (x${res.tempo}): ${text}`);
  }
  scenes.push({id: sc.id, start: +start.toFixed(3), end: +(start + sc.dur).toFixed(3)});
  t0 += sc.dur;
}

words.sort((a, b) => a.s - b.s);
mouths.sort((a, b) => a.s - b.s);
const ls = [...lines].sort((a, b) => a.s - b.s);
for (let i = 1; i < ls.length; i++) {
  if (ls[i].s < ls[i - 1].e + 0.05) console.warn(`WARN overlap: "${ls[i - 1].text}" (${ls[i - 1].e}) / "${ls[i].text}" (${ls[i].s})`);
}
const duration = +t0.toFixed(3);
const SC = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
fs.writeFileSync(`src/${NAME}/tl.json`, JSON.stringify({duration, bpm: 120, scenes, lines, words, mouths, SC}));
console.log('duration', duration, 'lines', lines.length, 'mouths', mouths.length);

const N = Math.ceil(duration * SR);
const voice = new Float32Array(N), amb = new Float32Array(N), fx = new Float32Array(N), mus = new Float32Array(N);
const mixIn = (buf, a, at, g = 1) => {
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) buf[o + i] += a[i] * g;
};

for (const p of pcms) mixIn(voice, p.pcm, p.t, p.who === 'turtel' ? 1.0 : 0.94);

// Expressive character reactions + crowd cheers synced to musical moments
const R = [
  ['cold', 1.5, 'zip', 'yay', 0.4],
  ['chorus1', 14.5, 'crowd', 'cheer', 0.45],
  ['chorus1', 30.5, 'crowd', 'wow', 0.42],
  ['verse1', 14.5, 'zip', 'whoa', 0.38],
  ['verse2', 14.8, 'mango', 'laugh', 0.42],
  ['chorus2', 14.5, 'crowd', 'cheer', 0.5],
  ['verse3', 8.0, 'leo', 'gasp', 0.45],
  ['verse3', 20.0, 'crowd', 'laugh', 0.46],
  ['verse4b', 7.5, 'crowd', 'gasp', 0.42],
  ['finale', 0.2, 'crowd', 'cheer', 0.52],
  ['finale', 16.5, 'crowd', 'wow', 0.5],
  ['finale', 45.0, 'crowd', 'cheer', 0.55],
  ['finale', 57.5, 'crowd', 'laugh', 0.52],
];
for (const [scn, off, who, name, g] of R) if (g > 0) mixIn(voice, react(who, name), SC[scn] + off, g);

// Light organic atmosphere underneath concert stages
mixIn(amb, ambGen.bed('jungle_day', 10.0), SC.cold, 0.35);
mixIn(amb, ambGen.bed('jungle_day', 32.0), SC.chorus1, 0.32);
mixIn(amb, ambGen.bed('river', 34.0), SC.verse1, 0.4);
mixIn(amb, ambGen.bed('jungle_day', 34.0), SC.verse2, 0.3);
mixIn(amb, ambGen.bed('river', 32.0), SC.chorus2, 0.32);
mixIn(amb, ambGen.bed('night', 36.0), SC.verse3, 0.45);
mixIn(amb, ambGen.bed('jungle_day', 22.0), SC.verse4a, 0.35);
mixIn(amb, ambGen.bed('cave', 22.0), SC.verse4b, 0.45);
mixIn(amb, ambGen.bed('night', 61.0), SC.finale, 0.32);

// Beat-matched SFX accents + transitions
ambGen.mixSteps(fx, 'zip', SC.cold + 0.2, SC.cold + 1.8, 'grass', 0.35);
const FX = [
  ['cold', 0.1, 'swoosh_up', 0.5],
  ['chorus1', 0.0, 'ding', 0.55],
  ['chorus1', 14.5, 'sparkle', 0.5],
  ['verse1', 0.0, 'book', 0.5],
  ['verse1', 14.5, 'swoosh_up', 0.48],
  ['verse1', 27.5, 'smash', 0.4],
  ['verse2', 0.0, 'book', 0.5],
  ['verse2', 7.4, 'pop', 0.45],
  ['chorus2', 0.0, 'ding', 0.55],
  ['chorus2', 14.5, 'sparkle', 0.55],
  ['verse3', 0.0, 'book', 0.5],
  ['verse3', 11.4, 'thud', 0.6],
  ['verse4a', 0.0, 'book', 0.5],
  ['verse4b', 0.0, 'book', 0.5],
  ['verse4b', 7.5, 'pop', 0.55],
  ['finale', 0.0, 'sparkle', 0.7],
  ['finale', 44.5, 'ding', 0.65],
  ['finale', 49.0, 'sparkle', 0.6],
];
for (const [scn, off, name, g] of FX) mixIn(fx, sfx(name), SC[scn] + off, g);

// 120 BPM Jungle Pop Anthem Song Track across scenes
const songTrack = buildJungleBeatTrack({
  duration,
  SR,
  sections: [
    {start: SC.cold, end: SC.cold + 4.0, style: 'count', keyShift: 0},
    {start: SC.cold + 4.0, end: SC.intro, style: 'verse', keyShift: 0},
    {start: SC.intro, end: SC.chorus1, style: 'mute', keyShift: 0},
    {start: SC.chorus1, end: SC.verse1, style: 'drop', keyShift: 0},
    {start: SC.verse1, end: SC.verse1 + 14.0, style: 'verse', keyShift: 0},
    {start: SC.verse1 + 14.0, end: SC.verse2, style: 'zip', keyShift: 0},
    {start: SC.verse2, end: SC.chorus2, style: 'verse', keyShift: 0},
    {start: SC.chorus2, end: SC.verse3, style: 'drop', keyShift: 0},
    {start: SC.verse3, end: SC.verse3 + 14.0, style: 'bridge', keyShift: 0},
    {start: SC.verse3 + 14.0, end: SC.verse3 + 22.0, style: 'snooze', keyShift: 0},
    {start: SC.verse3 + 22.0, end: SC.verse4a, style: 'bridge', keyShift: 0},
    {start: SC.verse4a, end: SC.verse4b, style: 'verse', keyShift: 0},
    {start: SC.verse4b, end: SC.finale, style: 'bridge', keyShift: 0},
    {start: SC.finale, end: SC.end, style: 'finale', keyShift: 2}, // D Major celebratory key change!
    {start: SC.end, end: duration, style: 'mute', keyShift: 0},
  ],
});
mixIn(mus, songTrack, 0, 1.0);
mixIn(mus, music('theme-intro-2s'), SC.intro, 1.0);
mixIn(mus, music('theme-end-15s'), SC.end, 1.0);

masterWav({
  outWav: `${OUT}/mix.wav`,
  duration,
  SR,
  voice,
  amb,
  fx,
  mus,
  endStart: SC.end,
  musicPeak: 0.46,
  musicDuck: 0.36,
});
console.log(`Done: ${OUT}/mix.wav`);
