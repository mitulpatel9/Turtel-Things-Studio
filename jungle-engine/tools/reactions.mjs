// Reaction sounds for build.mjs scripts (made by tools/build-reactions.mjs, voice effect already applied).
// Usage inside a build.mjs (run from jungle-engine/):
//   import {makeReactions} from '../tools/reactions.mjs';
//   const react = makeReactions(SR);
//   const pcm = react('zip', 'scream');     // Float32Array mono at SR; mix it into your voice track (gain ~0.8)
//   react.list('zip')                        // all reaction names for a character
// Reactions: laugh giggle gasp whoa wow ooh huh what scream no yay yes ugh hmm uhoh ow oops phew eww hey shh achoo yawn nope sigh
// Mix reactions into the VOICE track (so music ducks under them), but don't put them in tl.json lines/words
// unless you want captions for them. Keep them short and never on top of a spoken line.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function makeReactions(SR = 48000) {
  const idx = JSON.parse(fs.readFileSync(path.join(ENGINE, 'public/sfx/voice/index.json'), 'utf8')).voices;
  const cache = new Map();
  const react = (who, name) => {
    const e = (idx[who] || {})[name];
    if (!e) throw new Error(`reaction "${who}/${name}" not found. ${who}: ${Object.keys(idx[who] || {}).join(', ') || 'no reactions (run tools/build-reactions.mjs ' + who + ')'}`);
    if (!cache.has(e.file)) {
      const r = spawnSync(ffmpeg, ['-v', 'error', '-i', path.join(ENGINE, e.file), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 26});
      cache.set(e.file, new Float32Array(new Uint8Array(r.stdout).buffer));
    }
    return cache.get(e.file);
  };
  react.list = (who) => Object.keys(idx[who] || {});
  react.says = (who, name) => ((idx[who] || {})[name] || {}).says;
  return react;
}
