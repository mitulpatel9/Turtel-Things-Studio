import { execSync } from 'child_process';
import ffmpegPath from 'ffmpeg-static';

const frames = [60, 360, 1200, 1620, 2400, 2880, 3600, 4200, 4950, 5550, 6300, 7050, 7800, 8700];
const files = frames.map((f) => `out/slowest/${String(f).padStart(5, '0')}.png`);

const inputArgs = files.map((f) => `-i ${f}`).join(' ');
const concatInputs = files.map((_, i) => `[${i}:v]`).join('');
const filter = `${concatInputs}concat=n=${files.length}:v=1:a=0[v];[v]tile=4x4`;
const cmd = `"${ffmpegPath}" -y ${inputArgs} -filter_complex "${filter}" -frames:v 1 out/slowest/contact_sheet.jpg`;
console.log('Running:', cmd);
execSync(cmd, { stdio: 'inherit' });
console.log('Contact sheet created at out/slowest/contact_sheet.jpg!');
