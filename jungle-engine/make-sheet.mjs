import { execSync } from "child_process";
import ffmpegPath from "ffmpeg-static";

const frames = [60, 300, 1050, 1560, 2250, 3150, 4050, 4950, 5850, 6750, 7650, 8550];
const files = frames.map(f => `out/swim/${String(f).padStart(5, "0")}.png`);

const inputArgs = files.map(f => `-i ${f}`).join(" ");
const concatInputs = files.map((_, i) => `[${i}:v]`).join("");
const filter = `${concatInputs}concat=n=${files.length}:v=1:a=0[v];[v]tile=4x3`;
const cmd = `"${ffmpegPath}" -y ${inputArgs} -filter_complex "${filter}" -frames:v 1 out/swim/contact_sheet.jpg`;
console.log("Running:", cmd);
execSync(cmd, { stdio: "inherit" });
console.log("Contact sheet created at out/swim/contact_sheet.jpg!");
