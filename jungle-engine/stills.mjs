// Render many check stills with one browser. Usage: node stills.mjs <Comp> <outDir> <scale> f1 f2 ...
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [comp, outDir, scale, ...frames] = process.argv.slice(2);
const serveUrl = path.resolve(process.env.BUNDLE || 'bundle');
fs.mkdirSync(outDir, {recursive: true});
const browser = await openBrowser('chrome');
const composition = await selectComposition({serveUrl, id: comp, puppeteerInstance: browser});
for (const f of frames) {
  const output = path.join(outDir, `${String(f).padStart(5, '0')}.png`);
  await renderStill({composition, serveUrl, frame: Number(f), output, scale: Number(scale), puppeteerInstance: browser});
  console.log('still', f);
}
await browser.close({silent: true});
