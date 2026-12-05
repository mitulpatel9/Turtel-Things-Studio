// Tile all PNG stills in a folder into contact sheets (4 columns x 3 rows each).
// Usage: node tools/sheet.mjs <dir>   -> <dir>/sheet-1.jpg, sheet-2.jpg ...
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
const dir = process.argv[2];
const files = fs.readdirSync(dir).filter((f) => /^\d+\.png$/.test(f)).sort();
for (let s = 0; s * 12 < files.length; s++) {
  const part = files.slice(s * 12, s * 12 + 12);
  while (part.length < 12) part.push(part[part.length - 1]);
  const args = ['-y', ...part.flatMap((f) => ['-i', path.join(dir, f)]), '-filter_complex', `${part.map((_, i) => `[${i}:v]`).join('')}concat=n=12:v=1:a=0[v];[v]tile=4x3`, '-frames:v', '1', path.join(dir, `sheet-${s + 1}.jpg`)];
  const r = spawnSync(ffmpeg, args);
  console.log(r.status === 0 ? `sheet-${s + 1}.jpg` : r.stderr.toString().slice(-300));
}
