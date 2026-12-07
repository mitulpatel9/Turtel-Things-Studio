// Makes phone/build.mjs and phoneshort/build.mjs from ants/build.mjs (same mixer, new sounds/cues/music). Run from jungle-engine/.
import fs from 'node:fs';
const base = fs.readFileSync('ants/build.mjs', 'utf8');
const OWN = `  ring: (() => { const notes = [76, 79, 83, 79, 76, 79, 83, 88]; return mk(1.6, (x) => { const i = Math.min(7, Math.floor(x / 0.2)), lx = x - i * 0.2, f = 440 * Math.pow(2, (notes[i] - 69) / 12); return (Math.sin(2 * Math.PI * f * lx) + 0.3 * Math.sin(4 * Math.PI * f * lx)) * Math.exp(-lx * 9) * 0.35; }); })(),
  buzz: mk(0.7, (x) => (Math.sin(2 * Math.PI * 140 * x) * 0.5 + (rnd() * 2 - 1) * 0.15) * ((x % 0.35) < 0.25 ? 0.45 : 0)),
  trumpet: (() => { let ph = 0; return mk(1.4, (x) => { const f = 233 + 60 * Math.min(1, x * 4) - 30 * Math.max(0, x - 1); ph += 2 * Math.PI * f / SR; const s = 2 * ((ph / (2 * Math.PI)) % 1) - 1; return s * 0.3 * Math.min(1, x * 10) * Math.min(1, (1.4 - x) * 4); }); })(),
  powerdown: (() => { let ph = 0; return mk(1.2, (x) => { ph += 2 * Math.PI * (600 * Math.pow(0.15, x / 1.2)) / SR; return Math.sin(ph) * 0.3 * (1 - x / 1.2); }); })(),
`;
function make(name, title, R, cue, music, short) {
  let s = base.replace("const NAME = 'ants';", `const NAME = '${name}';`);
  s = s.replace(/^\/\/ Sat 5 Dec.*$/m, `// ${title}`).replace('node ants/build.mjs', `node ${name}/build.mjs`);
  s = s.replace(/^const R = .*$/m, 'const R = ' + JSON.stringify(R) + ';');
  s = s.replace(/^const cue = .*$/m, 'const cue = ' + JSON.stringify(cue) + ';');
  s = s.replace('const OWN = {\n', 'const OWN = {\n' + OWN);
  const a = s.indexOf('const P = SC;') + 'const P = SC;'.length, b = s.indexOf('// make the end-screen music');
  s = s.slice(0, a) + '\n' + music + '\n' + s.slice(b);
  if (short) s = s.replace(/const endPeak = [^\n]*\n/, 'const endPeak = 1;\n').replace('for (let i = 0; i < Math.round(P.end * SR); i++)', 'for (let i = 0; i < N; i++)').replace('x >= P.end ?', 'false ?');
  for (const k of ["const NAME = '" + name + "'", 'const R = [', 'const cue = [', '  ring: ']) if (!s.includes(k)) throw new Error('missing ' + k);
  fs.writeFileSync(`${name}/build.mjs`, s);
}
const R = [
  ['cold', 6.2, 'crowd', 'gasp', 0.4], ['cold', 9.4, 'crowd', 'laugh', 0.45],
  ['setup', 2.8, 'crowd', 'wow', 0.4], ['setup', 8.6, 'crowd', 'aww', 0.5], ['setup', 26.4, 'crowd', 'laugh', 0.4],
  ['selfie', 4.0, 'zip', 'ow', 0.5], ['selfie', 21.4, 'crowd', 'laugh', 0.4], ['selfie', 30.4, 'crowd', 'laugh', 0.4],
  ['notif', 7.6, 'mango', 'sigh', 0.5], ['notif', 26.6, 'crowd', 'laugh', 0.5], ['notif', 34.4, 'crowd', 'aww', 0.4],
  ['race', 19.4, 'zip', 'yay', 0.6], ['race', 20.2, 'crowd', 'cheer', 0.6], ['race', 27.0, 'crowd', 'laugh', 0.5],
  ['walk', 3.8, 'pip', 'ow', 0.6], ['walk', 15.6, 'crowd', 'gasp', 0.5], ['walk', 25.2, 'ellie', 'ow', 0.5], ['walk', 33.8, 'crowd', 'laugh', 0.5],
  ['low', 8.6, 'pip', 'gasp', 0.6], ['low', 17.6, 'pip', 'sigh', 0.6],
  ['solution', 11.8, 'pip', 'laugh', 0.6], ['solution', 21.8, 'crowd', 'laugh', 0.4], ['solution', 28.4, 'crowd', 'wow', 0.45],
  ['payoff', 15.0, 'zip', 'giggle', 0.5], ['payoff', 22.6, 'crowd', 'laugh', 0.5], ['payoff', 25.6, 'crowd', 'laugh', 0.4],
  ['button', 13.4, 'crowd', 'laugh', 0.55],
];
const cue = [
  ['cold', 0.1, 'ring', 1.0], ['cold', 0.4, 'buzz', 0.5], ['cold', 2.8, 'scratch', 0.4],
  ['setup', 2.8, 'pop', 0.5], ['setup', 6.4, 'sparkle', 0.7], ['setup', 6.8, 'jingle_win', 0.5], ['setup', 22.6, 'click', 0.8],
  ...[1.2, 2.4, 3.6, 8.8, 9.6, 16.4, 17.2, 22.0, 22.3, 22.6, 22.9, 32.4, 33.0].map((s) => ['selfie', s, 'click', 0.8]), ['selfie', 3.7, 'sparkle', 0.4],
  ['notif', 0.4, 'ding', 0.6], ['notif', 0.8, 'ding', 0.5], ...[9.2, 9.5, 9.8, 10.1, 10.4, 10.7, 11.0, 11.3, 11.6].map((s) => ['notif', s, 'ding', 0.4]), ['notif', 18.0, 'buzz', 0.6], ['notif', 31.4, 'swoosh_up', 0.5],
  ['race', 5.4, 'drumroll', 0.6], ['race', 8.2, 'swoosh_up', 0.8], ['race', 8.4, 'swoosh_up', 0.7], ...[9.0, 9.6, 10.2, 10.8].map((s) => ['race', s, 'boing', 0.35]), ['race', 19.6, 'jingle_win', 0.6], ['race', 14.6, 'ding', 0.4],
  ['walk', 0.4, 'ding', 0.5], ['walk', 3.4, 'bonk', 1.0], ['walk', 15.2, 'splash', 1.0], ['walk', 18.0, 'wade', 0.5], ['walk', 25.0, 'bonk', 1.0], ['walk', 25.05, 'boom', 0.4],
  ['low', 0.2, 'crickets', 0.6], ['low', 9.2, 'error', 0.6], ['low', 12.6, 'powerdown', 0.8],
  ['solution', 1.0, 'sparkle', 0.5], ['solution', 9.0, 'swoosh_up', 0.6], ['solution', 9.6, 'swoosh_down', 0.6], ['solution', 10.4, 'boing', 0.5],
  ['payoff', 0.2, 'jingle_win', 0.5], ['payoff', 9.4, 'click', 0.8], ['payoff', 13.4, 'boing', 0.5], ['payoff', 14.0, 'boing', 0.4],
  ['button', 5.6, 'ring', 0.45], ['button', 5.8, 'buzz', 0.5],
];
const music = `
jungle(P.cold + 2.4, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 6.4);
file('motif-pip', P.setup + 6.8, 1);
jungle(P.setup + 10.4, P.selfie);
party(P.selfie + 0.2, P.selfie + 36);
sneaky(P.notif + 0.2, P.notif + 32.2);
adventure(P.race + 0.2, P.race + 19.4);
jungle(P.race + 21.0, P.walk + 3.2);
jungle(P.walk + 5.0, P.walk + 15.0);
jungle(P.walk + 17.0, P.walk + 36);
lullaby(P.low + 0.2, P.low + 12.4);
sadPad(P.low + 13.0, P.solution);
lullaby(P.solution + 0.2, P.solution + 8.6);
jungle(P.solution + 9.0, P.solution + 34);
party(P.payoff + 0.2, P.payoff + 32);
night(P.button + 0.2, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('phone', 'Mon 7 Dec main episode: "Pip Gets Her First Phone" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 13.0, 'crowd', 'laugh', 0.4], ['short', 18.6, 'crowd', 'laugh', 0.4], ['short', 29.0, 'crowd', 'laugh', 0.4], ['short', 36.0, 'crowd', 'laugh', 0.5]];
const cue2 = [['short', 0.0, 'ring', 0.8], ...[3.1, 8.3, 14.3, 19.5, 24.9, 29.9].map((s) => ['short', s, 'ding', 0.6]), ...[3.6, 3.9, 4.2, 4.5, 4.8, 5.1, 5.4, 5.7].map((s) => ['short', s, 'pop', 0.35]),
  ['short', 21.6, 'trumpet', 0.9], ['short', 27.6, 'powerdown', 0.5], ['short', 31.0, 'buzz', 0.6], ['short', 32.4, 'ring', 0.4]];
const music2 = `
jungle(P.short + 0.2, P.short + 38);
`;
make('phoneshort', 'Mon 7 Dec Short: "Jungle Animals as Phone Notifications" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
