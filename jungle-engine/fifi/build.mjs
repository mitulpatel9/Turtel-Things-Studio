// "New Friend: Fifi the Flamingo": TTS synthesis + cartoon voicefx + Kenney SFX + stereo mix
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import ffmpeg from 'ffmpeg-static';
import { decodeVoice } from '../tools/voicefx.mjs';
import { makeSfx } from '../tools/sfx.mjs';

const S = JSON.parse(fs.readFileSync('fifi/script.json', 'utf8'));
const SR = 48000, OUT = 'public/fifi';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('src/fifi', { recursive: true });

const VOICES = {
  turtel: ['en-US-AndrewNeural', { rate: '-6%', pitch: '-2Hz' }],
  zip: ['en-US-GuyNeural', { rate: '+16%', pitch: '+6Hz' }],
  mango: ['en-US-ChristopherNeural', { rate: '+12%', pitch: '+12Hz' }],
  pip: ['en-GB-MaisieNeural', { rate: '+22%', pitch: '+12Hz' }],
  ellie: ['en-US-JennyNeural', { rate: '-10%', pitch: '-8Hz' }],
  snooze: ['en-US-EricNeural', { rate: '-35%', pitch: '-12Hz' }],
  fifi: ['en-GB-SoniaNeural', { rate: '+4%', pitch: '+6Hz' }]
};

async function tts(dir, voice, opts, text) {
  if (fs.existsSync(`${dir}/audio.mp3`) && fs.existsSync(`${dir}/metadata.json`)) return;
  fs.mkdirSync(dir, { recursive: true });
  for (let a = 1; a <= 6; a++) {
    const t = new MsEdgeTTS();
    try {
      await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
      await t.toFile(dir, text, opts);
      t.close();
      return;
    } catch (e) {
      t.close();
      await new Promise((r) => setTimeout(r, 1200 * a));
    }
  }
  throw new Error('TTS failed: ' + text);
}

const trim = (a) => {
  let e = a.length - 1;
  while (e > 0 && Math.abs(a[e]) < 0.01) e--;
  return a.subarray(0, Math.min(a.length, e + Math.round(0.08 * SR)));
};

function writeWav(filename, pcmLeft, pcmRight, numSamples) {
  const outBuffer = new Int16Array(numSamples * 2);
  for (let i = 0; i < numSamples; i++) {
    const l = Math.round(Math.max(-1, Math.min(1, pcmLeft[i])) * 32767);
    const r = Math.round(Math.max(-1, Math.min(1, pcmRight[i])) * 32767);
    outBuffer[2 * i] = l;
    outBuffer[2 * i + 1] = r;
  }
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + outBuffer.byteLength, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);            // PCM
  header.writeUInt16LE(2, 22);            // Stereo
  header.writeUInt32LE(SR, 24);           // 48000 Hz
  header.writeUInt32LE(SR * 4, 28);       // 192000 B/s
  header.writeUInt16LE(4, 32);            // Block align
  header.writeUInt16LE(16, 34);           // 16 bits
  header.write('data', 36);
  header.writeUInt32LE(outBuffer.byteLength, 40);
  fs.writeFileSync(filename, Buffer.concat([header, Buffer.from(outBuffer.buffer)]));
}

// 1. Process Main Dialogue (300s)
console.log('=== Synthesizing Main Episode Dialogue ===');
const mainLines = [], mainWords = [], mainPcms = [];
let prevEnd = 0.0;

for (const item of S.main) {
  const { who, text } = item;
  const [voice, opts] = VOICES[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decodeVoice(`${dir}/audio.mp3`, who, SR));
  
  // Auto-schedule cleanly to guarantee zero overlaps
  const at = Math.max(item.s, +(prevEnd + 0.25).toFixed(3));
  item.s = at; // sync back
  const endTime = +(at + pcm.length / SR).toFixed(3);
  prevEnd = endTime;

  const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
  for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    mainWords.push({
      w,
      s: +(at + m.Data.AudioOffset / 1e7).toFixed(3),
      e: +(at + (m.Data.AudioOffset + m.Data.Duration) / 1e7).toFixed(3),
      who
    });
  }

  mainLines.push({ who, text, t0: at, t1: endTime, file: `${dir}/audio.mp3` });
  mainPcms.push({ who, t: at, pcm });
  console.log(`${who.padEnd(8)} ${at}s -> ${endTime}s  "${text}"`);
}

// Save back adjusted timings to script.json
fs.writeFileSync('fifi/script.json', JSON.stringify(S, null, 2));

const mainDuration = 320.0;
fs.writeFileSync('src/fifi/tl.json', JSON.stringify({ duration: mainDuration, lines: mainLines, words: mainWords }, null, 2));
console.log(`✅ Main dialogue processed cleanly: ${mainLines.length} lines, 0 overlaps. Final line ends at ${prevEnd}s.`);

// 2. Process Short Dialogue (34s)
console.log('=== Synthesizing Short Dialogue ===');
const shortLines = [], shortWords = [], shortPcms = [];
prevEnd = 0.0;

for (const item of S.short) {
  const { who, text } = item;
  const [voice, opts] = VOICES[who];
  const dir = `${OUT}/vo_short/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decodeVoice(`${dir}/audio.mp3`, who, SR));

  const at = Math.max(item.s, +(prevEnd + 0.22).toFixed(3));
  item.s = at;
  const endTime = +(at + pcm.length / SR).toFixed(3);
  prevEnd = endTime;

  const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
  for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    shortWords.push({
      w,
      s: +(at + m.Data.AudioOffset / 1e7).toFixed(3),
      e: +(at + (m.Data.AudioOffset + m.Data.Duration) / 1e7).toFixed(3),
      who
    });
  }

  shortLines.push({ who, text, t0: at, t1: endTime, file: `${dir}/audio.mp3` });
  shortPcms.push({ who, t: at, pcm });
  console.log(`${who.padEnd(8)} ${at}s -> ${endTime}s  "${text}"`);
}

fs.writeFileSync('fifi/script.json', JSON.stringify(S, null, 2));
const shortDuration = 34.0;
fs.writeFileSync('src/fifi/short-tl.json', JSON.stringify({ duration: shortDuration, lines: shortLines, words: shortWords }, null, 2));
console.log(`✅ Short dialogue processed cleanly: ${shortLines.length} lines, 0 overlaps. Final line ends at ${prevEnd}s.`);

// 3. Stereo Mix with SFX & Music Ducking
console.log('=== Building Stereo Soundtracks ===');
const sfxHelper = makeSfx(SR);

function panMix(leftBuf, rightBuf, pcm, startSample, pan = 0, gain = 1.0) {
  const leftGain = gain * Math.cos((pan + 1) * Math.PI / 4);
  const rightGain = gain * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < pcm.length; i++) {
    const idx = startSample + i;
    if (idx >= leftBuf.length) break;
    leftBuf[idx] += pcm[i] * leftGain;
    rightBuf[idx] += pcm[i] * rightGain;
  }
}

const CHAR_PAN = {
  turtel: -0.35,
  zip: 0.15,
  mango: 0.45,
  ellie: -0.65,
  snooze: 0.55,
  fifi: 0.05
};

// --- Mix Main Soundtrack ---
const mainSamples = Math.round(mainDuration * SR);
const mainL = new Float32Array(mainSamples);
const mainR = new Float32Array(mainSamples);

for (const v of mainPcms) {
  const startSample = Math.round(v.t * SR);
  const pan = CHAR_PAN[v.who] ?? 0;
  panMix(mainL, mainR, v.pcm, startSample, pan, 1.0);
}

const mainSfxCues = [
  { sound: 'jingle_game', t: 0.4, pan: 0, gain: 0.5 },
  { sound: 'swoosh_up', t: 14.5, pan: 0.1, gain: 0.4 },
  { sound: 'sparkle', t: 16.0, pan: 0.1, gain: 0.45 },
  { sound: 'boing', t: 30.0, pan: 0.4, gain: 0.5 },
  { sound: 'vo_go', t: 62.0, pan: 0.1, gain: 0.6 },
  { sound: 'step_grass', t: 65.0, pan: 0.1, gain: 0.3 },
  { sound: 'pop', t: 72.0, pan: 0, gain: 0.4 },
  { sound: 'scratch', t: 81.0, pan: 0.1, gain: 0.5 },
  { sound: 'bell', t: 92.0, pan: 0.1, gain: 0.45 },
  { sound: 'thud', t: 120.0, pan: -0.6, gain: 0.45 },
  { sound: 'ding', t: 125.0, pan: 0.1, gain: 0.45 },
  { sound: 'swoosh_up', t: 132.0, pan: 0, gain: 0.4 },
  { sound: 'pop', t: 156.0, pan: 0.4, gain: 0.4 },
  { sound: 'tap', t: 185.0, pan: 0, gain: 0.35 },
  { sound: 'scratch', t: 198.0, pan: 0.1, gain: 0.45 },
  { sound: 'sparkle', t: 250.0, pan: 0, gain: 0.5 },
  { sound: 'vo_ready', t: 268.0, pan: 0, gain: 0.55 },
  { sound: 'ding', t: 284.0, pan: 0.1, gain: 0.45 },
  { sound: 'ding', t: 290.0, pan: 0.4, gain: 0.45 },
  { sound: 'bell', t: 300.0, pan: 0.5, gain: 0.45 },
  { sound: 'jingle_win', t: 316.0, pan: 0, gain: 0.55 }
];

for (const cue of mainSfxCues) {
  try {
    const sfxPcm = sfxHelper(cue.sound);
    panMix(mainL, mainR, sfxPcm, Math.round(cue.t * SR), cue.pan, cue.gain);
  } catch (e) {
    console.warn('SFX missing:', cue.sound);
  }
}

// Background music track
for (let i = 0; i < mainSamples; i++) {
  const t = i / SR;
  const chordProg = Math.floor(t / 8) % 4;
  const roots = [261.63, 220.0, 174.61, 196.0];
  const root = roots[chordProg];
  const beat = (t % 1.0);
  const pluck = Math.exp(-beat * 4.5);
  const bass = Math.sin(2 * Math.PI * (root / 2) * t) * 0.04;
  const mid = (Math.sin(2 * Math.PI * root * t) + Math.sin(2 * Math.PI * root * 1.25 * t)) * 0.025 * pluck;
  
  const isVoice = Math.abs(mainL[i]) > 0.05 || Math.abs(mainR[i]) > 0.05;
  const musicVol = isVoice ? 0.35 : 0.85;

  mainL[i] += (bass + mid) * musicVol * 0.7;
  mainR[i] += (bass + mid) * musicVol * 0.7;
}

writeWav(`${OUT}/main-mix.wav`, mainL, mainR, mainSamples);
console.log(`✅ Main mix written: ${OUT}/main-mix.wav (5:00)`);

// --- Mix Short Soundtrack ---
const shortSamples = Math.round(shortDuration * SR);
const shortL = new Float32Array(shortSamples);
const shortR = new Float32Array(shortSamples);

for (const v of shortPcms) {
  const startSample = Math.round(v.t * SR);
  const pan = CHAR_PAN[v.who] ?? 0;
  panMix(shortL, shortR, v.pcm, startSample, pan, 1.0);
}

const shortSfxCues = [
  { sound: 'sparkle', t: 4.0, pan: 0, gain: 0.45 },
  { sound: 'swoosh_up', t: 10.5, pan: 0, gain: 0.4 },
  { sound: 'scratch', t: 17.5, pan: 0.1, gain: 0.5 },
  { sound: 'boing', t: 22.5, pan: 0, gain: 0.5 },
  { sound: 'jingle_funny', t: 30.0, pan: 0, gain: 0.5 }
];

for (const cue of shortSfxCues) {
  try {
    const sfxPcm = sfxHelper(cue.sound);
    panMix(shortL, shortR, sfxPcm, Math.round(cue.t * SR), cue.pan, cue.gain);
  } catch (e) {
    console.warn('SFX missing:', cue.sound);
  }
}

for (let i = 0; i < shortSamples; i++) {
  const t = i / SR;
  const beat = (t % 0.5);
  const pluck = Math.exp(-beat * 6.0);
  const bass = Math.sin(2 * Math.PI * 130.81 * t) * 0.04;
  const mid = Math.sin(2 * Math.PI * 261.63 * t) * 0.03 * pluck;
  const isVoice = Math.abs(shortL[i]) > 0.05 || Math.abs(shortR[i]) > 0.05;
  const musicVol = isVoice ? 0.35 : 0.85;

  shortL[i] += (bass + mid) * musicVol * 0.7;
  shortR[i] += (bass + mid) * musicVol * 0.7;
}

writeWav(`${OUT}/short-mix.wav`, shortL, shortR, shortSamples);
console.log(`✅ Short mix written: ${OUT}/short-mix.wav (34s)`);
