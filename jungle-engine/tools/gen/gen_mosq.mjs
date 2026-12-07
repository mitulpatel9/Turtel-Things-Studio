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
const BUZZ = '  buzz: (() => { let ph = 0; return mk(1.4, (x) => { ph += 2 * Math.PI * (540 + 60 * Math.sin(x * 38) + 30 * Math.sin(x * 7)) / SR; return (2 * ((ph / (2 * Math.PI)) % 1) - 1) * 0.10 * Math.min(1, x / 0.12) * Math.min(1, (1.4 - x) / 0.25); }); })(),\n  creak:';
function make2(name, title, R, cue, music, short) { make(name, title, R, cue, music, short); const s = fs.readFileSync(name + '/build.mjs', 'utf8').replace('  creak:', BUZZ); fs.writeFileSync(name + '/build.mjs', s); }
const R = [
  ['cold', 8.8, 'crowd', 'gasp', 0.4],
  ['hq', 15.8, 'crowd', 'gasp', 0.3], ['hq', 29.0, 'crowd', 'laugh', 0.4],
  ['search', 18.4, 'crowd', 'laugh', 0.4], ['search', 32.4, 'crowd', 'laugh', 0.4],
  ['banana', 13.4, 'mango', 'ow', 0.7], ['banana', 14.2, 'crowd', 'laugh', 0.5], ['banana', 24.4, 'crowd', 'gasp', 0.4], ['banana', 28.0, 'crowd', 'laugh', 0.5],
  ['clap', 10.6, 'zip', 'huh', 0.7], ['clap', 19.8, 'crowd', 'laugh', 0.4], ['clap', 28.0, 'crowd', 'laugh', 0.4],
  ['net', 14.4, 'crowd', 'gasp', 0.4], ['net', 25.6, 'crowd', 'laugh', 0.5],
  ['picnic', 6.4, 'zip', 'scream', 0.6], ['picnic', 21.4, 'crowd', 'panic', 0.5], ['picnic', 37.8, 'crowd', 'laugh', 0.4],
  ['low', 19.6, 'crowd', 'wow', 0.4],
  ['payoff', 20.0, 'crowd', 'cheer', 0.5], ['payoff', 38.8, 'crowd', 'cheer', 0.6],
  ['button', 10.8, 'crowd', 'gasp', 0.5], ['button', 13.0, 'crowd', 'panic', 0.5],
];
const cue = [
  ['cold', 0.0, 'buzz', 0.6], ['cold', 1.2, 'punch', 0.7], ['cold', 4.6, 'buzz', 0.5],
  ['hq', 0.2, 'ding', 0.4], ['hq', 7.2, 'buzz', 0.5], ['hq', 10.4, 'drumroll', 0.3],
  ...[4.4, 6.0, 7.6, 9.2, 10.8].map((s) => ['search', s, 'swoosh_up', 0.5]), ['search', 15.8, 'buzz', 0.6], ['search', 26.8, 'buzz', 0.5], ['search', 31.0, 'swoosh_down', 0.5],
  ['banana', 3.0, 'swoosh_up', 0.6], ['banana', 4.6, 'swoosh_down', 0.5], ['banana', 11.0, 'swoosh_up', 0.6], ['banana', 13.0, 'bonk', 0.8], ['banana', 13.1, 'thud', 0.6], ['banana', 22.8, 'splash', 0.8], ['banana', 23.6, 'splash', 0.7],
  ['clap', 2.4, 'swoosh_up', 0.6], ['clap', 3.0, 'punch', 0.8], ['clap', 11.0, 'buzz', 0.5], ['clap', 14.4, 'buzz', 0.5], ['clap', 19.4, 'clang', 0.6],
  ['net', 4.2, 'rustle', 0.7], ['net', 9.6, 'swoosh_up', 0.5], ['net', 11.0, 'swoosh_up', 0.5], ['net', 12.4, 'swoosh_up', 0.5], ['net', 14.2, 'thud', 0.6], ['net', 18.4, 'buzz', 0.6],
  ['picnic', 0.2, 'ding', 0.3], ['picnic', 4.0, 'buzz', 0.6], ['picnic', 6.6, 'buzz', 0.5], ['picnic', 8.0, 'tap', 0.7], ['picnic', 10.8, 'tap', 0.7], ['picnic', 13.8, 'tap', 0.7], ['picnic', 16.0, 'buzz', 0.5], ['picnic', 21.2, 'pop', 0.5],
  ...[28.0, 28.5, 29.0, 29.5, 30.0].map((s) => ['picnic', s, 'step_grass', 0.5]), ['picnic', 31.6, 'snore', 0.5],
  ['low', 16.2, 'sparkle', 0.4],
  ['payoff', 11.6, 'bigsnore', 0.6], ['payoff', 13.6, 'buzz', 0.6], ['payoff', 19.6, 'thud', 0.7], ['payoff', 19.7, 'clang', 0.5], ['payoff', 33.0, 'pop', 0.5], ['payoff', 33.4, 'buzz', 0.5], ['payoff', 37.0, 'jingle_win', 0.5],
  ['button', 0.0, 'buzz', 0.4], ['button', 7.4, 'buzz', 0.6], ['button', 12.0, 'swoosh_up', 0.6], ['button', 12.6, 'swoosh_up', 0.5], ['button', 14.0, 'jingle_funny', 0.5],
];
const music = `
sneaky(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.hq + 0.2, P.hq + 30);
adventure(P.search + 0.2, P.search + 34);
party(P.banana + 0.2, P.banana + 30);
adventure(P.clap + 0.2, P.clap + 30);
party(P.net + 0.2, P.net + 28);
adventure(P.picnic + 0.2, P.picnic + 40);
sadPad(P.low + 0.2, P.low + 24);
sneaky(P.payoff + 0.2, P.payoff + 20);
party(P.payoff + 20.4, P.payoff + 40);
jungle(P.button + 0.2, P.button + 11.4);
adventure(P.button + 11.6, P.button + 16.8);
file('theme-end-15s', P.end, 1.4);
`;
make2('mosquito', 'Thu 17 Dec main episode: "Jungle Heroes vs the Mosquito King" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 10.6, 'crowd', 'laugh', 0.4], ['short', 18.8, 'crowd', 'laugh', 0.4], ['short', 25.2, 'crowd', 'gasp', 0.4], ['short', 28.6, 'crowd', 'laugh', 0.5]];
const cue2 = [['short', 0.0, 'buzz', 0.5], ['short', 5.6, 'buzz', 0.4], ['short', 11.0, 'buzz', 0.4], ['short', 19.6, 'drumroll', 0.4], ['short', 23.0, 'swoosh_up', 0.6], ['short', 24.8, 'boing', 0.6], ['short', 25.0, 'bonk', 0.8], ['short', 31.0, 'buzz', 0.5], ['short', 34.8, 'buzz', 0.5]];
const music2 = `
sneaky(P.short + 0.2, P.short + 20);
adventure(P.short + 20.4, P.short + 29.2);
jungle(P.short + 29.4, P.short + 38);
`;
make2('mosqshort', 'Thu 17 Dec Short: "POV: The Villain\'s Plan Is Tiny" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
