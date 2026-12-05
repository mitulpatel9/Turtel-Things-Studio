// Extra voice lines for the two GTA-special Shorts (Turtel voice). Writes public/gta/short/*.mp3 + src/gta/shortvo.json
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
const L = {
  p1end: "To be continued! Part two is waiting for you. Check my profile!",
  p2start: "Part two! The Hyena Gang has my friends. Let's go!",
};
const out = {};
for (const [id, text] of Object.entries(L)) {
  const dir = `public/gta/short/${id}`;
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 6; a++) {
    const t = new MsEdgeTTS();
    try { await t.setMetadata('en-US-AndrewNeural', OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: true}); await t.toFile(dir, text, {rate: '+2%', pitch: '-2Hz'}); t.close(); break; }
    catch (e) { t.close(); await new Promise((r) => setTimeout(r, 1500 * a)); }
  }
  const r = spawnSync(ffmpeg, ['-i', `${dir}/audio.mp3`, '-f', 'null', '-'], {encoding: 'utf8'});
  const m = r.stderr.match(/time=(\d+):(\d+):([\d.]+)/g).pop().match(/(\d+):(\d+):([\d.]+)/);
  const words = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((x) => x.Type === 'WordBoundary').map((x) => ({w: x.Data.text.Text, s: x.Data.Offset / 1e7, e: (x.Data.Offset + x.Data.Duration) / 1e7, who: 'turtel'}));
  out[id] = {src: `gta/short/${id}/audio.mp3`, dur: +m[1] * 3600 + +m[2] * 60 + +m[3], words};
  console.log(id, out[id].dur.toFixed(2));
}
fs.writeFileSync('src/gta/shortvo.json', JSON.stringify(out));
