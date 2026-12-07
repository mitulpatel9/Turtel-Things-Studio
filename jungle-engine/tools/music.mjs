// Music files for build.mjs scripts: our theme/motifs (public/music/theme/) and the owner's YouTube Audio Library tracks (public/music/*.mp3).
// Usage inside a build.mjs (run from jungle-engine/):
//   import {makeMusic} from '../tools/music.mjs';
//   const music = makeMusic(SR);
//   const intro = music('theme-intro-2s');    // Float32Array mono at SR → mix it at t = 0 (with <Intro/>)
//   const end = music('theme-end-15s');       // under <EndScreen/>
//   const zipTune = music('motif-zip');       // when Zip enters / does his thing
//   music.list()                              // every available name (theme, motifs and downloaded tracks like 'happy-1')
// Mix music into your MUSIC track so it ducks under voices.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOTS = [path.join(ENGINE, 'public/music'), 'D:/TurtelAssets/music'];
const scan = () => {
  const out = {};
  const walk = (d) => { if (!fs.existsSync(d)) return; for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(wav|mp3|ogg|m4a)$/i.test(f)) out[f.replace(/\.[^.]+$/, '')] = p; } };
  for (const r of ROOTS) walk(r);
  return out;
};
export function makeMusic(SR = 48000) {
  const files = scan(); const cache = new Map();
  const music = (name) => {
    const p = files[name];
    if (!p) throw new Error(`music "${name}" not found. Available: ${Object.keys(files).join(', ')}`);
    if (!cache.has(p)) { const r = spawnSync(ffmpeg, ['-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 30}); cache.set(p, new Float32Array(new Uint8Array(r.stdout).buffer)); }
    return cache.get(p);
  };
  music.list = () => Object.keys(files);
  return music;
}
