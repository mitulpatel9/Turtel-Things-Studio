// Sun 20 Dec main episode: "Decorating the Jungle Christmas Tree" (5:00 incl. 15 s end screen).
// Uses ALL engine upgrades: Kokoro voices, Rhubarb lip-sync, CC0 music, ambience + footsteps, two-pass masterWav (-14 LUFS).
// Run from jungle-engine/: node xmas/build.mjs
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import {kokoroTTS} from '../tools/tts-kokoro.mjs';
import {makeSfx} from '../tools/sfx.mjs';
import {makeReactions} from '../tools/reactions.mjs';
import {makeMusic} from '../tools/music.mjs';
import {makeAmbience} from '../tools/ambience.mjs';
import {masterWav} from '../tools/master.mjs';

const NAME = 'xmas';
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

function decodeWavMono(file) {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 26});
  if (r.status !== 0) throw new Error(`ffmpeg decode failed: ${file}`);
  return new Float32Array(new Uint8Array(r.stdout).buffer);
}

let t0 = 0;
const scenes = [], lines = [], words = [], mouths = [], pcms = [];

for (const sc of S.scenes) {
  const start = t0;
  for (const [who, text, at] of sc.lines) {
    const hash = createHash('md5').update(JSON.stringify(['kokoro', who, text])).digest('hex').slice(0, 10);
    const dir = `${OUT}/vo/${hash}`;
    const res = await kokoroTTS({dir, who, text, withRhubarb: true});
    const pcm = decodeWavMono(res.wavFile);
    const s = start + at;
    const e = s + pcm.length / SR;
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
    pcms.push({t: s, pcm, who});
    console.log(`${sc.id.padEnd(9)} ${(s - start).toFixed(2).padStart(6)} -> ${(e - start).toFixed(2).padStart(6)}  ${who}: ${text}`);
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
fs.writeFileSync(`src/${NAME}/tl.json`, JSON.stringify({duration, scenes, lines, words, mouths, SC}));
console.log('duration', duration, 'lines', lines.length, 'mouths', mouths.length);

const N = Math.ceil(duration * SR);
const voice = new Float32Array(N), amb = new Float32Array(N), fx = new Float32Array(N), mus = new Float32Array(N);
const mixIn = (buf, a, at, g = 1) => {
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) buf[o + i] += a[i] * g;
};
const mixSlice = (buf, a, at, dur, g = 1) => {
  const o = Math.round(at * SR), L = Math.round(dur * SR);
  const fade = Math.round(0.45 * SR);
  for (let i = 0; i < L && o + i < N; i++) {
    const val = a[i % a.length];
    const env = Math.min(1, i / fade) * Math.min(1, (L - i) / fade);
    if (o + i >= 0) buf[o + i] += val * g * env;
  }
};

for (const p of pcms) mixIn(voice, p.pcm, p.t, p.who === 'turtel' ? 1.0 : 0.94);

// Reactions
const R = [
  ['cold', 1.6, 'zip', 'yay', 0.45],
  ['baubles', 19.6, 'crowd', 'gasp', 0.45],
  ['baubles', 21.8, 'snooze', 'yawn', 0.4],
  ['lights', 15.8, 'crowd', 'laugh', 0.45],
  ['star', 16.0, 'leo', 'achoo', 0.55],
  ['star', 18.0, 'coco', 'whoa', 0.5],
  ['disaster', 11.4, 'crowd', 'aww', 0.45],
  ['reveal', 6.5, 'crowd', 'wow', 0.5],
  ['reveal', 22.8, 'crowd', 'cheer', 0.5],
  ['button', 19.8, 'crowd', 'gasp', 0.45],
  ['button', 31.8, 'crowd', 'laugh', 0.55],
];
for (const [scn, off, who, name, g] of R) if (g > 0) mixIn(voice, react(who, name), SC[scn] + off, g);

// Ambience beds per place
mixIn(amb, ambGen.bed('winter', 10.0), SC.cold, 0.85);
mixIn(amb, ambGen.bed('jungle_day', 30.0), SC.plan, 0.65);
mixIn(amb, ambGen.bed('winter', 66.0), SC.baubles, 0.8);
mixIn(amb, ambGen.bed('winter', 34.0), SC.star, 0.85);
mixIn(amb, ambGen.bed('wind', 30.0), SC.disaster, 1.0);
mixIn(amb, ambGen.bed('winter', 76.0), SC.teamwork, 0.75);
mixIn(amb, ambGen.bed('night', 36.8), SC.button, 0.7);

// Footsteps + SFX cues
ambGen.mixSteps(fx, 'zip', SC.cold + 0.3, SC.cold + 1.8, 'snow', 0.38);
ambGen.mixSteps(fx, 'hugo', SC.baubles + 8.5, SC.baubles + 11.2, 'snow', 0.42);
ambGen.mixSteps(fx, 'hugo', SC.star + 4.5, SC.star + 7.0, 'snow', 0.42);
ambGen.mixSteps(fx, 'turtel', SC.teamwork + 1.2, SC.teamwork + 4.0, 'snow', 0.35);

const cue = [
  ['cold', 0.4, 'swoosh_up', 0.55], ['cold', 1.8, 'bonk', 0.65], ['cold', 2.0, 'jingle_win', 0.45],
  ['plan', 14.5, 'pop', 0.5], ['plan', 18.8, 'swoosh_up', 0.45],
  ['baubles', 5.2, 'pop', 0.5], ['baubles', 14.2, 'boing', 0.55], ['baubles', 19.2, 'creak', 0.65], ['baubles', 20.0, 'smash', 0.6], ['baubles', 25.0, 'tink', 0.55],
  ['lights', 10.4, 'zap', 0.65], ['lights', 15.2, 'powerup', 0.55], ['lights', 21.2, 'sparkle', 0.6],
  ['star', 10.0, 'bell', 0.55], ['star', 16.5, 'swoosh_up', 0.6], ['star', 17.6, 'bonk', 0.65],
  ['disaster', 1.0, 'swoosh_down', 0.6], ['disaster', 9.8, 'creak', 0.7], ['disaster', 10.8, 'thud', 0.75],
  ['teamwork', 6.2, 'thud', 0.6], ['teamwork', 15.8, 'boing', 0.5], ['teamwork', 21.0, 'swoosh_up', 0.5], ['teamwork', 26.2, 'ding', 0.55], ['teamwork', 31.0, 'sparkle', 0.55],
  ['reveal', 5.8, 'toggle', 0.65], ['reveal', 6.1, 'jingle_win', 0.65], ['reveal', 28.6, 'pop', 0.55],
  ['button', 12.4, 'ding', 0.5], ['button', 31.6, 'jingle_funny', 0.6],
];
for (const [scn, off, name, g] of cue) mixIn(fx, sfx(name), SC[scn] + off, g);

// Real CC0 Music per story beat (drop slightly before comedy punchlines!)
mixSlice(mus, music('chase-1'), SC.cold + 0.1, 4.6, 0.9);
mixIn(mus, music('theme-intro-2s'), SC.intro, 1.35);
mixSlice(mus, music('happy-1'), SC.plan + 0.2, 29.5, 0.85);
mixSlice(mus, music('funny-1'), SC.baubles + 0.2, 31.0, 0.85);
mixSlice(mus, music('chase-2'), SC.lights + 0.2, 33.0, 0.82);
mixSlice(mus, music('funny-2'), SC.star + 0.2, 15.5, 0.85);
mixSlice(mus, music('funny-2'), SC.star + 18.4, 15.0, 0.85);
mixSlice(mus, music('sad-1'), SC.disaster + 0.5, 29.0, 0.85);
mixSlice(mus, music('christmas-2'), SC.teamwork + 0.2, 35.5, 0.88);
mixSlice(mus, music('christmas-1'), SC.reveal + 0.2, 39.5, 0.95);
mixSlice(mus, music('christmas-3'), SC.button + 0.2, 12.2, 0.82);
mixSlice(mus, music('party-1'), SC.button + 21.5, 14.5, 0.9);
mixIn(mus, music('theme-end-15s'), SC.end, 1.45);

masterWav({outWav: `${OUT}/mix.wav`, duration, SR, voice, amb, fx, mus, endStart: SC.end});
console.log('master mix written:', `${OUT}/mix.wav`);
