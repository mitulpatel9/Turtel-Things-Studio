// Rhubarb Lip Sync helper (upgrade L1): extracts real phoneme mouth shapes (A–F, G, H, X) from WAV/MP3 + optional dialog text.
// Binary path: jungle-engine/tools/bin/rhubarb/Rhubarb-Lip-Sync-1.14.0-Windows/rhubarb.exe
// Usage in build.mjs:
//   import {rhubarbLine} from '../tools/rhubarb.mjs';
//   const cues = rhubarbLine({file: `${dir}/audio.mp3`, text, start: s, who, cacheDir: dir});
//   // Returns [{who, v, s, e}, ...] for tl.json `mouths` array (cached in `${dir}/rhubarb.json`!).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const RHUBARB_BIN = path.join(ENGINE, 'tools/bin/rhubarb/Rhubarb-Lip-Sync-1.14.0-Windows/rhubarb.exe');

export function rhubarbAvailable() {
  return fs.existsSync(RHUBARB_BIN);
}

export function rhubarbLine({file, text = '', start = 0, who = 'turtel', cacheDir}) {
  const cacheFile = cacheDir ? path.join(cacheDir, 'rhubarb.json') : null;
  let cues = null;

  if (cacheFile && fs.existsSync(cacheFile)) {
    cues = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
  } else {
    if (!rhubarbAvailable()) throw new Error(`rhubarb.exe not found at ${RHUBARB_BIN}`);
    const tmpBase = path.join(os.tmpdir(), `rh-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
    const wav = `${tmpBase}.wav`;
    const dlg = `${tmpBase}.txt`;
    const jsonOut = `${tmpBase}.json`;

    // Convert audio to 16kHz mono PCM wav (Rhubarb's required format)
    const conv = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', file, '-ac', '1', '-ar', '16000', '-c:a', 'pcm_s16le', wav]);
    if (conv.status !== 0) throw new Error(`ffmpeg wav convert failed for ${file}`);

    const args = ['-f', 'json', '-o', jsonOut, '-q', '-r', 'phonetic'];
    if (text && text.trim()) {
      fs.writeFileSync(dlg, text.trim(), 'utf8');
      args.push('--dialogFile', dlg);
    }
    args.push(wav);

    const rr = spawnSync(RHUBARB_BIN, args, {encoding: 'utf8', maxBuffer: 1 << 24});
    if (rr.status !== 0 || !fs.existsSync(jsonOut)) {
      throw new Error(`rhubarb failed (${rr.status}): ${rr.stderr || rr.stdout}`);
    }
    const parsed = JSON.parse(fs.readFileSync(jsonOut, 'utf8'));
    cues = (parsed.mouthCues || []).map((c) => ({
      v: c.value,
      s: +c.start.toFixed(3),
      e: +c.end.toFixed(3),
    }));
    if (cacheFile) fs.writeFileSync(cacheFile, JSON.stringify(cues));

    for (const f of [wav, dlg, jsonOut]) if (fs.existsSync(f)) fs.unlinkSync(f);
  }

  return cues.map((c) => ({
    who,
    v: c.v,
    s: +(start + c.s).toFixed(3),
    e: +(start + c.e).toFixed(3),
  }));
}
