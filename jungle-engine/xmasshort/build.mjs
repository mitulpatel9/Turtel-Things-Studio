// Sun 20 Dec Short: "Zip Decorates in 3 Seconds" (38 s vertical, Kokoro + Rhubarb + CC0 Music + MasterWav).
// Run from jungle-engine/: node xmasshort/build.mjs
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

const NAME = 'xmasshort';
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

const sc = S.scenes[0];
const duration = sc.dur;
const lines = [], words = [], mouths = [], pcms = [];
for (const [who, text, s] of sc.lines) {
  const hash = createHash('md5').update(JSON.stringify(['kokoro', who, text])).digest('hex').slice(0, 10);
  const dir = `${OUT}/vo/${hash}`;
  const res = await kokoroTTS({dir, who, text, withRhubarb: true});
  const pcm = decodeWavMono(res.wavFile);
  const e = s + pcm.length / SR;
  for (const w of res.words) {
    const clean = norm(w.w);
    if (!clean) continue;
    words.push({w: w.w, n: clean, who, s: +(s + w.s).toFixed(3), e: +(s + w.e).toFixed(3)});
  }
  for (const m of res.mouths) mouths.push({who, v: m.v, s: +(s + m.s).toFixed(3), e: +(s + m.e).toFixed(3)});
  lines.push({scene: sc.id, who, text, s: +s.toFixed(3), e: +e.toFixed(3)});
  pcms.push({t: s, pcm, who});
  console.log(`${s.toFixed(2).padStart(5)} -> ${e.toFixed(2).padStart(5)}  ${who}: ${text}`);
}
words.sort((a, b) => a.s - b.s);
mouths.sort((a, b) => a.s - b.s);
for (let i = 1; i < lines.length; i++) {
  if (lines[i].s < lines[i - 1].e + 0.05) console.warn(`WARN overlap: "${lines[i - 1].text}" / "${lines[i].text}"`);
}
fs.writeFileSync(`src/${NAME}/tl.json`, JSON.stringify({duration, scenes: [{id: 'main', start: 0, end: duration}], lines, words, mouths}));

const N = Math.ceil(duration * SR);
const voice = new Float32Array(N), amb = new Float32Array(N), fx = new Float32Array(N), mus = new Float32Array(N);
const mixIn = (buf, a, at, g = 1) => {
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) buf[o + i] += a[i] * g;
};
const mixSlice = (buf, a, at, dur, g = 1) => {
  const o = Math.round(at * SR), L = Math.round(dur * SR), fade = Math.round(0.35 * SR);
  for (let i = 0; i < L && o + i < N; i++) {
    const env = Math.min(1, i / fade) * Math.min(1, (L - i) / fade);
    if (o + i >= 0) buf[o + i] += a[i % a.length] * g * env;
  }
};

for (const p of pcms) mixIn(voice, p.pcm, p.t, 0.96);
mixIn(voice, react('zip', 'yay'), 1.5, 0.45);
mixIn(voice, react('zip', 'scream'), 27.6, 0.55);
mixIn(voice, react('crowd', 'laugh'), 31.8, 0.5);

mixIn(amb, ambGen.bed('winter', duration), 0, 0.85);
ambGen.mixSteps(fx, 'zip', 0.2, 1.8, 'snow', 0.42);
mixIn(fx, sfx('swoosh_up'), 0.4, 0.55);
mixIn(fx, sfx('bell'), 1.8, 0.55);
mixIn(fx, sfx('pop'), 6.0, 0.5);
mixIn(fx, sfx('creak'), 26.2, 0.7);
mixIn(fx, sfx('smash'), 27.2, 0.65);
mixIn(fx, sfx('bonk'), 27.4, 0.65);
mixIn(fx, sfx('jingle_funny'), 36.2, 0.55);

mixSlice(mus, music('chase-1'), 0.1, 5.6, 0.85);
mixSlice(mus, music('christmas-2'), 5.8, 19.8, 0.82); // 0.6 s silence before crash at 26.2!
mixSlice(mus, music('funny-1'), 27.5, 10.2, 0.88);

masterWav({outWav: `${OUT}/mix.wav`, duration, SR, voice, amb, fx, mus});
console.log('short master mix written:', `${OUT}/mix.wav`);
