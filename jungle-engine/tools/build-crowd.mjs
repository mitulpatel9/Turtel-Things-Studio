// Crowd chatter (upgrade A3): group sounds made from our own character voices (free msedge-tts + the reaction pack).
// Run from jungle-engine/ (after tools/build-reactions.mjs):  node tools/build-crowd.mjs
// Writes public/sfx/voice/crowd/<name>.mp3 and adds "crowd" to public/sfx/voice/index.json, so:
//   const react = makeReactions(SR);  react('crowd', 'cheer')
// Sounds: murmur (6 s, loopable background chatter), cheer, laugh, gasp, panic, aww, boo, wow
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import {makeReactions} from './reactions.mjs';
import {VOICES} from './build-reactions.mjs';
import {voiceFilter} from './voicefx.mjs';

const SR = 48000, OUT = 'public/sfx/voice/crowd';
fs.mkdirSync(OUT, {recursive: true});
const react = makeReactions(SR);
const CAST = ['turtel', 'zip', 'mango', 'pip', 'ellie', 'snooze', 'leo'];
let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'crowd-'));
const tts = async (who, text) => {
  const [voice, opts] = VOICES[who]; const dir = path.join(tmp, `${who}-${Buffer.from(text).toString('hex').slice(0, 16)}`);
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 6; a++) { const t = new MsEdgeTTS(); try { await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3); await t.toFile(dir, text, opts); t.close(); break; } catch (e) { t.close(); await new Promise((r) => setTimeout(r, 1500 * a)); } }
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', path.join(dir, 'audio.mp3'), '-af', voiceFilter(who, SR), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 26});
  return new Float32Array(new Uint8Array(r.stdout).buffer);
};
const mixInto = (len, parts) => { const b = new Float32Array(Math.round(len * SR)); for (const [pcm, at, g] of parts) { const o = Math.round(at * SR); for (let i = 0; i < pcm.length && o + i < b.length; i++) if (o + i >= 0) b[o + i] += pcm[i] * g; } return b; };
const save = (name, b, extra = '') => {
  const raw = path.join(tmp, name + '.f32'); fs.writeFileSync(raw, Buffer.from(b.buffer));
  const af = ['highpass=f=90', extra, 'aecho=0.8:0.5:60|90:0.25|0.18', 'loudnorm=I=-18:TP=-2'].filter(Boolean).join(',');
  const r = spawnSync(ffmpeg, ['-y', '-v', 'error', '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', raw, '-af', af, '-ar', String(SR), '-b:a', '128k', `${OUT}/${name}.mp3`]);
  if (r.status !== 0) throw new Error(String(r.stderr)); console.log(name, (b.length / SR).toFixed(1) + 's');
};
const many = (len, kinds, n, spread, gain = 0.5) => { const parts = []; for (let k = 0; k < n; k++) { const who = CAST[k % CAST.length]; const kind = kinds[Math.floor(rnd() * kinds.length)]; parts.push([react(who, kind), rnd() * spread, gain * (0.6 + rnd() * 0.4)]); } return mixInto(len, parts); };

save('cheer', many(3.0, ['yay', 'yes', 'whoa', 'wow'], 14, 0.9, 0.55));
save('laugh', many(3.2, ['laugh', 'giggle'], 14, 1.0, 0.55));
save('gasp', many(1.8, ['gasp', 'whoa', 'what'], 12, 0.25, 0.6));
save('panic', many(3.5, ['scream', 'no', 'what', 'uhoh'], 16, 1.6, 0.5));
save('wow', many(2.2, ['wow', 'ooh', 'whoa'], 12, 0.5, 0.55));
// aww / boo need new words
const aww = [], boo = [];
for (const w of CAST) { aww.push(await tts(w, 'Awwww!')); boo.push(await tts(w, 'Booo!')); }
save('aww', mixInto(2.4, [...aww, ...aww].map((p, i) => [p, rnd() * 0.4, 0.5])));
save('boo', mixInto(2.4, [...boo, ...boo].map((p, i) => [p, rnd() * 0.4, 0.5])));
// murmur: many short phrases, overlapped and muffled so the words can't be understood
const phrases = ['What is going on over there?', 'I heard about that yesterday.', 'Did you see that?', 'Hmm, I am not so sure.', 'That is really interesting.', 'Wait, really? No way.', 'Let us go and look.', 'I think so, maybe.'];
const parts = [];
for (let k = 0; k < 18; k++) { const who = CAST[k % CAST.length]; const p = await tts(who, phrases[k % phrases.length]); parts.push([p, rnd() * 5.0 - 0.8, 0.35]); }
const mur = mixInto(6.2, parts);
for (let i = 0; i < mur.length; i++) { const x = i / SR; mur[i] *= Math.min(1, x / 0.4) * Math.min(1, (6.2 - x) / 0.4); }
save('murmur', mur, 'lowpass=f=1400');

const idxFile = 'public/sfx/voice/index.json';
const idx = JSON.parse(fs.readFileSync(idxFile, 'utf8'));
idx.voices.crowd = Object.fromEntries(['murmur', 'cheer', 'laugh', 'gasp', 'panic', 'wow', 'aww', 'boo'].map((n) => [n, {file: `${OUT}/${n}.mp3`, says: `crowd ${n}`}]));
fs.writeFileSync(idxFile, JSON.stringify(idx, null, 1));
fs.rmSync(tmp, {recursive: true, force: true});
console.log('crowd added to', idxFile);
