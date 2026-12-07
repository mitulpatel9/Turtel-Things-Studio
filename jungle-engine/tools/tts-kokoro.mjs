// Natural Neural Voice Generator using Kokoro-82M (upgrade V1, Apache-2.0, local CPU ONNX).
// Eliminates robotic Edge TTS cadence and asetrate formant shifting!
// Also generates proportional word timings + optional Rhubarb Lip Sync cues.
//
// Usage:
//   import {kokoroTTS, KOKORO_VOICES} from '../tools/tts-kokoro.mjs';
//   await kokoroTTS({dir, who: 'turtel', text: 'Whoa, that rock just blinked!'});
// CLI test:
//   node tools/tts-kokoro.mjs --demo
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {KokoroTTS} from 'kokoro-js';
import {rhubarbAvailable, rhubarbLine} from './rhubarb.mjs';

const MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX';

export const KOKORO_VOICES = {
  turtel: {voice: 'am_michael', speed: 0.94},   // warm, calm host
  zip:    {voice: 'af_bella',   speed: 1.16},   // bright, fast rabbit
  mango:  {voice: 'am_puck',    speed: 1.08},   // cheeky energetic monkey
  pip:    {voice: 'bf_emma',    speed: 1.15},   // sharp British parrot
  ellie:  {voice: 'af_heart',   speed: 0.92},   // warm wise grandma elephant
  snooze: {voice: 'am_onyx',    speed: 0.76},   // deep sleepy sloth
  leo:    {voice: 'bm_george',  speed: 0.92},   // grand British lion
  fifi:   {voice: 'bf_isabella',speed: 1.04},   // theatrical British flamingo
  coco:   {voice: 'am_fenrir',  speed: 0.94},   // deep gentle crocodile
  jaya:   {voice: 'af_nicole',  speed: 1.02},   // cool sporty jaguar
  hugo:   {voice: 'bm_lewis',   speed: 0.90},   // deep gentle giant hippo
  ollie:  {voice: 'bm_fable',   speed: 0.94},   // wise British owl
  penny:  {voice: 'af_nova',    speed: 1.10},   // peppy penguin
};

let cachedTts = null;
async function getTts() {
  if (!cachedTts) {
    cachedTts = await KokoroTTS.from_pretrained(MODEL, {dtype: 'q8'});
  }
  return cachedTts;
}

// Compute proportional word boundary timings aligned to the trimmed audio duration.
export function estimateWordTimings(text, activeStartSec, activeDurSec) {
  const rawWords = text.trim().split(/\s+/).filter(Boolean);
  if (!rawWords.length) return [];
  const weights = rawWords.map((w) => Math.max(2, w.replace(/[^a-zA-Z0-9]/g, '').length) + (/[,.!?]$/.test(w) ? 2 : 0));
  const total = weights.reduce((a, b) => a + b, 0);
  let cur = activeStartSec;
  return rawWords.map((w, i) => {
    const dur = (weights[i] / total) * activeDurSec;
    const item = {w, s: +cur.toFixed(3), e: +(cur + Math.max(0.06, dur - 0.015)).toFixed(3)};
    cur += dur;
    return item;
  });
}

function writeMonoWav16(file, samples, sr) {
  const N = samples.length;
  const pcm = new Int16Array(N);
  for (let i = 0; i < N; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    pcm[i] = Math.round(v * 32767);
  }
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + pcm.byteLength, 4);
  h.write('WAVE', 8);
  h.write('fmt ', 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sr, 24);
  h.writeUInt32LE(sr * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(pcm.byteLength, 40);
  fs.writeFileSync(file, Buffer.concat([h, Buffer.from(pcm.buffer)]));
}

export async function kokoroTTS({dir, who, text, withRhubarb = true}) {
  const wavFile = path.join(dir, 'audio.wav');
  const wordsFile = path.join(dir, 'words.json');
  const rhFile = path.join(dir, 'rhubarb.json');
  if (fs.existsSync(wavFile) && fs.existsSync(wordsFile) && (!withRhubarb || !rhubarbAvailable() || fs.existsSync(rhFile))) {
    return {
      wavFile,
      words: JSON.parse(fs.readFileSync(wordsFile, 'utf8')),
      mouths: fs.existsSync(rhFile) ? JSON.parse(fs.readFileSync(rhFile, 'utf8')) : [],
    };
  }

  fs.mkdirSync(dir, {recursive: true});
  const cfg = KOKORO_VOICES[who] || KOKORO_VOICES.turtel;
  const tts = await getTts();
  const res = await tts.generate(text, {voice: cfg.voice, speed: cfg.speed});
  const sr = res.sampling_rate || 24000;
  const raw = res.audio;

  // Trim leading/trailing silence cleanly
  let a = 0;
  while (a < raw.length - 1 && Math.abs(raw[a]) < 0.008) a++;
  let b = raw.length - 1;
  while (b > a && Math.abs(raw[b]) < 0.008) b--;
  const padStart = Math.max(0, a - Math.round(0.02 * sr));
  const padEnd = Math.min(raw.length, b + Math.round(0.06 * sr));
  const trimmed = raw.subarray(padStart, padEnd);

  writeMonoWav16(wavFile, trimmed, sr);
  const activeStart = Math.max(0, (a - padStart) / sr);
  const activeDur = Math.max(0.15, (b - a) / sr);
  const words = estimateWordTimings(text, activeStart, activeDur);
  fs.writeFileSync(wordsFile, JSON.stringify(words));

  let mouths = [];
  if (withRhubarb && rhubarbAvailable()) {
    mouths = rhubarbLine({file: wavFile, text, start: 0, who, cacheDir: dir});
  }
  return {wavFile, words, mouths};
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain && process.argv.includes('--demo')) {
  const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const demoDir = path.join(ENGINE, 'out/kokoro-demo');
  fs.mkdirSync(demoDir, {recursive: true});
  const t0 = Date.now();
  const sample = await kokoroTTS({
    dir: path.join(demoDir, 'turtel'),
    who: 'turtel',
    text: 'Slow and steady! Wait... why did that mossy rock just blink at us?!',
  });
  console.log('Kokoro + Rhubarb OK in', ((Date.now() - t0) / 1000).toFixed(2), 's');
  console.log('Words:', sample.words.length, 'Mouth cues:', sample.mouths.length);
  console.log('Saved:', sample.wavFile);
}
