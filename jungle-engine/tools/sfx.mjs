// Real sound effects for build.mjs scripts (Kenney CC0 library, see public/sfx/index.json).
// Usage inside a build.mjs (run from jungle-engine/):
//   import {makeSfx} from '../tools/sfx.mjs';            // path relative to your build.mjs
//   const sfx = makeSfx(SR);                             // SR = your sample rate (48000)
//   const pcm = sfx('bonk');        // random-but-stable pick from the "bonk" tag (Float32Array, mono)
//   const pcm2 = sfx('bonk', 2);    // a specific variant (wraps around)
//   // then mix it in like your own FX:  for (i…) fx[o + i] += pcm[i] * gain;
//   sfx.tags()                      // list of all tags
// Tags: bonk punch thud knock clang tink smash bell rock tap step_grass step_wood step_snow step_stone step_soft
//       pop click ding boing error scratch glitch swoosh_up swoosh_down tick toggle sparkle
//       jingle_win jingle_game jingle_funny jingle_cool vo_ready vo_set vo_go vo_win vo_lose vo_round ...
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function makeSfx(SR = 48000) {
  const idx = JSON.parse(fs.readFileSync(path.join(ENGINE, 'public/sfx/index.json'), 'utf8')).tags;
  const cache = new Map();
  const decode = (rel) => {
    if (cache.has(rel)) return cache.get(rel);
    const full = path.isAbsolute(rel) ? rel : path.join(ENGINE, rel);
    const r = spawnSync(ffmpeg, ['-v', 'error', '-i', full, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 28});
    const a = new Float32Array(new Uint8Array(r.stdout).buffer);
    cache.set(rel, a);
    return a;
  };
  let n = 0;
  const sfx = (tag, variant) => {
    const list = idx[tag];
    if (!list) throw new Error(`sfx: unknown tag "${tag}". Tags: ${Object.keys(idx).join(', ')}`);
    const i = variant === undefined ? (n++ * 7) % list.length : ((variant % list.length) + list.length) % list.length;
    return decode(list[i]);
  };
  sfx.tags = () => Object.keys(idx);
  sfx.files = (tag) => idx[tag] || [];
  return sfx;
}
