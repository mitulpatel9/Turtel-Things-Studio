// Makes power/build.mjs and powershort/build.mjs from ants/build.mjs. Run from jungle-engine/.
import fs from 'node:fs';
const base = fs.readFileSync('ants/build.mjs', 'utf8');
function make(name, title, R, cue, music, short) {
  let s = base.replace("const NAME = 'ants';", `const NAME = '${name}';`);
  s = s.replace(/^\/\/ Sat 5 Dec.*$/m, `// ${title}`).replace('node ants/build.mjs', `node ${name}/build.mjs`);
  s = s.replace(/^const R = .*$/m, 'const R = ' + JSON.stringify(R) + ';');
  s = s.replace(/^const cue = .*$/m, 'const cue = ' + JSON.stringify(cue) + ';');
  const a = s.indexOf('const P = SC;') + 'const P = SC;'.length, b = s.indexOf('// make the end-screen music');
  s = s.slice(0, a) + '\n' + music + '\n' + s.slice(b);
  if (short) s = s.replace(/const endPeak = [^\n]*\n/, 'const endPeak = 1;\n').replace('for (let i = 0; i < Math.round(P.end * SR); i++)', 'for (let i = 0; i < N; i++)').replace('x >= P.end ?', 'false ?');
  fs.writeFileSync(`${name}/build.mjs`, s);
}
const R = [
  ['cold', 7.0, 'crowd', 'gasp', 0.5], ['setup', 4.4, 'crowd', 'wow', 0.5], ['setup', 28.6, 'crowd', 'laugh', 0.4],
  ['sense', 9.4, 'crowd', 'wow', 0.4], ['sense', 24.4, 'crowd', 'laugh', 0.5],
  ['speed', 14.6, 'crowd', 'laugh', 0.45], ['speed', 30.8, 'crowd', 'laugh', 0.6],
  ['strong', 16.8, 'crowd', 'cheer', 0.4], ['strong', 22.4, 'crowd', 'gasp', 0.4], ['strong', 30.0, 'crowd', 'laugh', 0.5],
  ['fly', 21.8, 'crowd', 'gasp', 0.5], ['fly', 31.2, 'crowd', 'laugh', 0.6],
  ['low', 6.0, 'crowd', 'aww', 0.5], ['low', 24.6, 'crowd', 'gasp', 0.4],
  ['lost', 28.4, 'crowd', 'gasp', 0.4], ['lost', 31.8, 'crowd', 'cheer', 0.6],
  ['payoff', 10.8, 'crowd', 'cheer', 0.7], ['button', 12.0, 'crowd', 'laugh', 0.6],
];
const cue = [
  ['cold', 0.6, 'swoosh_down', 0.5], ['cold', 1.0, 'tap', 0.7], ['cold', 8.6, 'riser', 0.5],
  ['setup', 0.4, 'jingle_cool', 0.5], ['setup', 9.4, 'swoosh_up', 0.5], ['setup', 11.6, 'sparkle', 0.6], ['setup', 26.4, 'vo_power_up', 0.5],
  ['sense', 3.4, 'tap', 0.6], ['sense', 9.2, 'ding', 0.5], ['sense', 10.6, 'thud', 0.5], ['sense', 16.2, 'ding', 0.5], ['sense', 18.4, 'tap', 0.6], ['sense', 23.6, 'ding', 0.5],
  ['speed', 6.6, 'drumroll', 0.4], ...[9, 10.4, 11.8, 13.2].map((s) => ['speed', s, 'step_grass', 0.4]), ['speed', 16.6, 'swoosh_up', 0.6], ['speed', 17.4, 'swoosh_down', 0.6], ['speed', 18.2, 'swoosh_up', 0.6], ['speed', 28.0, 'snore', 0.5],
  ['strong', 8.0, 'drumroll', 0.5], ['strong', 12.8, 'creak', 0.6], ['strong', 28.8, 'boom', 0.6], ['strong', 29.2, 'bonk', 0.6],
  ['fly', 10.6, 'swoosh_up', 0.6], ['fly', 18.0, 'wah', 0.5], ['fly', 22.6, 'swoosh_down', 0.7], ['fly', 23.6, 'rustle', 0.8], ['fly', 23.8, 'thud', 0.6],
  ['lost', 0.4, 'crickets', 0.5], ['lost', 14.6, 'crickets', 0.4], ...[17.0, 18.0, 19.0, 21.4, 22.4].map((s) => ['lost', s, 'thud', 0.4]), ['lost', 25.4, 'riser', 0.5], ['lost', 30.0, 'rustle', 0.7], ['lost', 30.4, 'ding', 0.6],
  ['payoff', 0.4, 'jingle_win', 0.5], ['payoff', 9.4, 'sparkle', 0.6],
  ['button', 4.6, 'tap', 0.6], ['button', 7.6, 'boing', 0.5], ['button', 12.2, 'jingle_funny', 0.5],
];
const music = `
adventure(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
party(P.setup + 0.2, P.setup + 34);
sneaky(P.sense + 0.2, P.sense + 32);
jungle(P.speed + 0.2, P.speed + 34);
adventure(P.strong + 0.2, P.strong + 28.6);
adventure(P.fly + 0.2, P.fly + 22.4);
sneaky(P.fly + 25, P.fly + 34);
sadPad(P.low + 0.2, P.low + 23);
night(P.lost + 0.2, P.lost + 30);
party(P.lost + 30.4, P.lost + 40);
party(P.payoff + 0.2, P.payoff + 24);
jungle(P.button + 0.2, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('power', 'Mon 14 Dec main episode: "Turtel Discovers a Superpower?!" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 14.4, 'crowd', 'wow', 0.5], ['short', 24.6, 'crowd', 'cheer', 0.5], ['short', 36.4, 'crowd', 'laugh', 0.6]];
const cue2 = [['short', 0.2, 'swoosh_up', 0.6], ['short', 7.8, 'tap', 0.8], ['short', 9.0, 'riser', 0.5], ['short', 22.0, 'vo_power_up', 0.5], ['short', 24.0, 'sparkle', 0.6], ['short', 30.2, 'crickets', 0.5], ['short', 34.0, 'drumroll', 0.3], ['short', 36.2, 'jingle_funny', 0.5]];
const music2 = `
adventure(P.short + 0.2, P.short + 29);
party(P.short + 31.8, P.short + 38);
`;
make('powershort', 'Mon 14 Dec Short: "Captain Shell Origin in 30 Seconds" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
