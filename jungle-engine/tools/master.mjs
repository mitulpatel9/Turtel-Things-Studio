// Audio Mastering Helper (upgrade S1): clean voices, mix 3 layers (voice + ambience + fx + music),
// sidechain-duck music under speech, and run ffmpeg two-pass EBU R128 loudnorm (-14 LUFS, YouTube target).
// Usage:
//   import {masterWav} from '../tools/master.mjs';
//   masterWav({outWav: `${OUT}/mix.wav`, duration, SR, voice, amb, fx, mus, endStart: P.end});
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

function writeStereoWav(file, stereoInt16, SR) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + stereoInt16.byteLength, 4);
  h.write('WAVE', 8);
  h.write('fmt ', 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(2, 22);
  h.writeUInt32LE(SR, 24);
  h.writeUInt32LE(SR * 4, 28);
  h.writeUInt16LE(4, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(stereoInt16.byteLength, 40);
  fs.writeFileSync(file, Buffer.concat([h, Buffer.from(stereoInt16.buffer)]));
}

export function masterWav({outWav, duration, SR = 48000, voice, amb, fx, mus, endStart = duration, normalizeVoices = true, musicPeak = 0.22, musicDuck = 0.56}) {
  const N = Math.ceil(duration * SR);
  if (normalizeVoices) {
    let vpk = 0;
    for (let i = 0; i < N; i++) vpk = Math.max(vpk, Math.abs(voice[i] || 0));
    if (vpk > 1e-6) {
      const k = 0.8 / vpk;
      for (let i = 0; i < N; i++) voice[i] *= k;
    }
  }

  let mpk = 0;
  let endPk = 0;
  const endIdx = Math.min(N, Math.max(0, Math.round(endStart * SR)));
  for (let i = 0; i < endIdx; i++) mpk = Math.max(mpk, Math.abs(mus[i] || 0));
  for (let i = endIdx; i < N; i++) endPk = Math.max(endPk, Math.abs(mus[i] || 0));

  let env = 0;
  const aA = 1 - Math.exp(-1 / (0.025 * SR));
  const aR = 1 - Math.exp(-1 / (0.35 * SR));
  const out = new Int16Array(N * 2);

  for (let i = 0; i < N; i++) {
    const v = Math.abs(voice[i] || 0);
    env += (v > env ? aA : aR) * (v - env);
    const duck = 1 - musicDuck * Math.min(1, env / 0.075);
    const x = i / SR;
    const fade = Math.min(1, x / 0.25) * Math.min(1, (duration - x) / 1.4);
    const mg = x >= endStart ? Math.max(0.44, musicPeak) / Math.max(endPk, 1e-6) : musicPeak / Math.max(mpk, 1e-6);
    const ambVal = amb ? (amb[i] || 0) * (1 - 0.35 * Math.min(1, env / 0.08)) : 0;
    const sample = (voice[i] || 0) + (fx[i] || 0) * 0.58 + ambVal + (mus[i] || 0) * mg * duck * fade;
    const s16 = Math.round(Math.max(-1, Math.min(1, sample)) * 32767);
    out[2 * i] = s16;
    out[2 * i + 1] = s16;
  }

  const tmpRaw = path.join(os.tmpdir(), `raw-master-${Date.now()}.wav`);
  writeStereoWav(tmpRaw, out, SR);

  // Two-pass loudnorm to YouTube -14 LUFS, -1.5 dBTP
  const p1 = spawnSync(
    ffmpeg,
    ['-y', '-i', tmpRaw, '-af', 'highpass=f=60,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
    {encoding: 'utf8', maxBuffer: 1 << 24},
  );
  const m = (p1.stderr || '').match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
  if (m) {
    try {
      const s = JSON.parse(m[0]);
      const af = `highpass=f=60,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${s.input_i}:measured_TP=${s.input_tp}:measured_LRA=${s.input_lra}:measured_thresh=${s.input_thresh}:offset=${s.target_offset}:linear=true`;
      const p2 = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', tmpRaw, '-af', af, '-map_metadata', '-1', '-fflags', '+bitexact', '-c:a', 'pcm_s16le', '-ar', String(SR), '-ac', '2', outWav]);
      if (p2.status === 0) {
        fs.unlinkSync(tmpRaw);
        return;
      }
    } catch {
      // fall through to single-pass copy
    }
  }
  fs.copyFileSync(tmpRaw, outWav);
  fs.unlinkSync(tmpRaw);
}
