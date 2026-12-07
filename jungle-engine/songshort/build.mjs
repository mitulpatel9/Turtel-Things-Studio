// Official Channel Song Vertical Short (40s): "11 Jungle Friends, ONE Beat! 🎵"
// Shares the 120 BPM Jungle Pop Anthem synth + Kokoro voices + Rhubarb lip-sync + two-pass -14 LUFS mastering.
// Run from jungle-engine/: node songshort/build.mjs
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {makeSfx} from '../tools/sfx.mjs';
import {makeReactions} from '../tools/reactions.mjs';
import {makeAmbience} from '../tools/ambience.mjs';
import {masterWav} from '../tools/master.mjs';
import {fitVoiceLine, buildJungleBeatTrack} from '../song/beat.mjs';

const NAME = 'songshort';
const S = JSON.parse(fs.readFileSync(`${NAME}/script.json`, 'utf8'));
const SR = 48000;
const OUT = `public/${NAME}`;
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync(`src/${NAME}`, {recursive: true});

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const sfx = makeSfx(SR);
const react = makeReactions(SR);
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
    console.log(`${(s).toFixed(2).padStart(5)} -> ${(e).toFixed(2).padStart(5)}  ${who.padEnd(6)} (x${res.tempo}): ${text}`);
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
fs.writeFileSync(`src/${NAME}/tl.json`, JSON.stringify({duration, bpm: 120, scenes, lines, words, mouths}));
console.log('duration', duration, 'lines', lines.length, 'mouths', mouths.length);

const N = Math.ceil(duration * SR);
const voice = new Float32Array(N), amb = new Float32Array(N), fx = new Float32Array(N), mus = new Float32Array(N);
const mixIn = (buf, a, at, g = 1) => {
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) buf[o + i] += a[i] * g;
};

for (const p of pcms) mixIn(voice, p.pcm, p.t, p.who === 'turtel' ? 1.0 : 0.94);
mixIn(voice, react('crowd', 'cheer'), 28.0, 0.45);
mixIn(voice, react('crowd', 'laugh'), 38.6, 0.48);

mixIn(amb, ambGen.bed('jungle_day', duration), 0, 0.35);

for (const [t, name, g] of [
  [0.0, 'ding', 0.55],
  [4.4, 'swoosh_up', 0.42],
  [10.7, 'thud', 0.5],
  [25.0, 'pop', 0.5],
  [28.0, 'sparkle', 0.65],
  [36.0, 'ding', 0.4],
]) {
  mixIn(fx, sfx(name), t, g);
}

const songTrack = buildJungleBeatTrack({
  duration,
  SR,
  sections: [
    {start: 0.0, end: 4.0, style: 'verse', keyShift: 0},
    {start: 4.0, end: 8.0, style: 'zip', keyShift: 0},
    {start: 8.0, end: 14.0, style: 'drop', keyShift: 0},
    {start: 14.0, end: 18.0, style: 'snooze', keyShift: 0},
    {start: 18.0, end: 28.0, style: 'bridge', keyShift: 0},
    {start: 28.0, end: 38.0, style: 'finale', keyShift: 2},
    {start: 38.0, end: 42.0, style: 'verse', keyShift: 2},
  ],
});
mixIn(mus, songTrack, 0, 1.0);

masterWav({
  outWav: `${OUT}/mix.wav`,
  duration,
  SR,
  voice,
  amb,
  fx,
  mus,
  musicPeak: 0.48,
  musicDuck: 0.36,
});
console.log(`Done: ${OUT}/mix.wav`);
