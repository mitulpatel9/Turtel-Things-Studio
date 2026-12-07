// Resumable downloader & extractor for Sonniss GameAudioGDC 2026 Bundle -> D:/TurtelAssets/sonniss2026/
// Royalty-free, commercial YouTube OK, no attribution required (https://sonniss.com/gdc-bundle-license).
// Run from jungle-engine/: node tools/download-sonniss.mjs [partNumbers... e.g. 1 5]
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const ROOT = 'D:/TurtelAssets/sonniss2026';
const ZIPS = path.join(ROOT, 'zips');
const EXT = path.join(ROOT, 'extracted');
fs.mkdirSync(ZIPS, {recursive: true});
fs.mkdirSync(EXT, {recursive: true});

const parts = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [1, 2, 3, 4, 5];
for (const n of parts) {
  const url = `https://downloads.sonniss.com/Sonniss.com-GDC2026-GameAudioBundle${n}of5.zip`;
  const zip = path.join(ZIPS, `GDC2026-${n}of5.zip`);
  console.log(`Downloading Sonniss GDC 2026 part ${n}/5 -> ${zip}`);
  const dl = spawnSync('curl.exe', ['-L', '-C', '-', '--retry', '5', '--retry-delay', '3', url, '-o', zip], {stdio: 'inherit'});
  if (dl.status !== 0) {
    console.warn(`Part ${n} download returned ${dl.status}; re-run later to resume.`);
    continue;
  }
  const dest = path.join(EXT, `part${n}`);
  fs.mkdirSync(dest, {recursive: true});
  console.log(`Extracting part ${n} -> ${dest}`);
  spawnSync('tar.exe', ['-xf', zip, '-C', dest], {stdio: 'inherit'});
}
console.log('Updating public/sfx/index.json...');
spawnSync('node', ['tools/build-sfx-index.mjs'], {stdio: 'inherit'});
