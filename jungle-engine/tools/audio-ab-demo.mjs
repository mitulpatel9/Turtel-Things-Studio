// Generates an A/B audio showcase comparing old Edge TTS vs Kokoro-82M + Ambience + Two-Pass Loudnorm.
// Run from jungle-engine/: node tools/audio-ab-demo.mjs
import fs from 'node:fs';
import path from 'node:path';
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import {decodeVoice} from './voicefx.mjs';
import {kokoroTTS} from './tts-kokoro.mjs';
import {makeAmbience} from './ambience.mjs';
import {makeSfx} from './sfx.mjs';
import {makeMusic} from './music.mjs';
import {masterWav} from './master.mjs';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const SR = 48000;
const OUT = 'out/audio-ab-demo';
fs.mkdirSync(OUT, {recursive: true});

async function edgeTts(fileDir, voice, opts, text) {
  if (fs.existsSync(path.join(fileDir, 'audio.mp3'))) return;
  fs.mkdirSync(fileDir, {recursive: true});
  const t = new MsEdgeTTS();
  await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: false});
  await t.toFile(fileDir, text, opts);
  t.close();
}

function decodeWavMono(file) {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 26});
  return new Float32Array(new Uint8Array(r.stdout).buffer);
}

const LINE_A = ['turtel', 'en-US-AndrewNeural', {rate: '-6%', pitch: '-2Hz'}, 'Wait... why is that mossy rock blinking at us?!'];
const LINE_B = ['zip', 'en-US-AnaNeural', {rate: '+18%', pitch: '+6Hz'}, 'Because I just stood on its nose! Run!'];

await edgeTts(`${OUT}/edge-turtel`, LINE_A[1], LINE_A[2], LINE_A[3]);
await edgeTts(`${OUT}/edge-zip`, LINE_B[1], LINE_B[2], LINE_B[3]);
const old1 = decodeVoice(`${OUT}/edge-turtel/audio.mp3`, 'turtel', SR);
const old2 = decodeVoice(`${OUT}/edge-zip/audio.mp3`, 'zip', SR);

const k1 = await kokoroTTS({dir: `${OUT}/kokoro-turtel`, who: 'turtel', text: LINE_A[3], withRhubarb: true});
const k2 = await kokoroTTS({dir: `${OUT}/kokoro-zip`, who: 'zip', text: LINE_B[3], withRhubarb: true});
const new1 = decodeWavMono(k1.wavFile);
const new2 = decodeWavMono(k2.wavFile);

const dur = Math.ceil((old1.length + old2.length) / SR + (new1.length + new2.length) / SR + 4.5);
const N = Math.ceil(dur * SR);
const voice = new Float32Array(N), amb = new Float32Array(N), fx = new Float32Array(N), mus = new Float32Array(N);
const mixIn = (buf, a, at, g = 1) => {
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) buf[o + i] += a[i] * g;
};

const ambGen = makeAmbience(SR);
const sfx = makeSfx(SR);
const music = makeMusic(SR);

// Part A (0..old): Old Edge TTS + voicefx
let cur = 0.5;
mixIn(voice, old1, cur, 0.9);
cur += old1.length / SR + 0.35;
mixIn(voice, old2, cur, 0.9);
cur += old2.length / SR + 0.8;

// Transition chime
mixIn(fx, sfx('ding'), cur, 0.7);
cur += 0.7;
const newStart = cur;

// Part B: New Kokoro + Ambience + Footsteps + Mastering
const bed = ambGen.bed('river', dur - newStart);
mixIn(amb, bed, newStart, 1.0);
mixIn(fx, music('theme-intro-2s'), newStart, 0.25);
mixIn(voice, new1, newStart + 0.2, 0.95);
const tZip = newStart + 0.2 + new1.length / SR + 0.35;
ambGen.mixSteps(fx, 'zip', tZip, tZip + 1.5, 'grass', 0.45);
mixIn(voice, new2, tZip, 0.95);

masterWav({outWav: `${OUT}/ab-demo.wav`, duration: dur, SR, voice, amb, fx, mus});
console.log('A/B audio demo written:', `${OUT}/ab-demo.wav`, 'dur:', dur, 's', 'rhubarb cues:', k1.mouths.length + k2.mouths.length);
