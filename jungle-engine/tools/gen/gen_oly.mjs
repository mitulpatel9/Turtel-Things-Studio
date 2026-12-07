// Makes olympics/build.mjs and olyshort/build.mjs from ants/build.mjs. Run from jungle-engine/.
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
  ['cold', 0.2, 'crowd', 'cheer', 0.7], ['cold', 9.6, 'crowd', 'laugh', 0.4],
  ['setup', 21.4, 'crowd', 'aww', 0.4], ['setup', 26.6, 'crowd', 'laugh', 0.35],
  ['sprint', 7.4, 'crowd', 'cheer', 0.7], ['sprint', 21.6, 'crowd', 'laugh', 0.5], ['sprint', 31.4, 'crowd', 'laugh', 0.5],
  ['lifting', 6.2, 'crowd', 'wow', 0.5], ['lifting', 13.2, 'crowd', 'gasp', 0.5], ['lifting', 26.2, 'crowd', 'laugh', 0.5], ['lifting', 29.6, 'crowd', 'cheer', 0.6],
  ['gym', 7.6, 'crowd', 'cheer', 0.6], ['gym', 18.6, 'zip', 'scream', 0.5], ['gym', 22.4, 'crowd', 'laugh', 0.5], ['gym', 29.4, 'crowd', 'cheer', 0.5],
  ['swim', 13.0, 'crowd', 'cheer', 0.5], ['swim', 21.8, 'crowd', 'gasp', 0.5], ['swim', 29.0, 'crowd', 'wow', 0.6], ['swim', 37.4, 'crowd', 'cheer', 0.7],
  ['low', 0.4, 'pip', 'sigh', 0.6], ['low', 25.0, 'crowd', 'laugh', 0.35],
  ['solution', 10.6, 'crowd', 'laugh', 0.4], ['solution', 20.8, 'crowd', 'cheer', 0.7], ['solution', 29.2, 'crowd', 'laugh', 0.5],
  ['payoff', 0.2, 'crowd', 'cheer', 0.6], ['payoff', 14.6, 'crowd', 'cheer', 0.5], ['payoff', 24.4, 'crowd', 'laugh', 0.5], ['payoff', 28.6, 'crowd', 'aww', 0.5], ['payoff', 32.0, 'crowd', 'cheer', 0.6],
  ['button', 4.6, 'crowd', 'cheer', 0.5], ['button', 10.4, 'crowd', 'laugh', 0.6],
];
const cue = [
  ['cold', 0.2, 'jingle_win', 0.6], ['cold', 4.0, 'boing', 0.4], ['cold', 6.6, 'snore', 0.6],
  ['setup', 0.4, 'sparkle', 0.4], ['setup', 18.6, 'wade', 0.3],
  ['sprint', 5.0, 'drumroll', 0.6], ['sprint', 7.2, 'boom', 0.4], ['sprint', 7.3, 'swoosh_up', 0.9], ['sprint', 8.0, 'ding', 0.6], ['sprint', 14.0, 'jingle_win', 0.5], ...[24.0, 25.4, 26.8].map((s) => ['sprint', s, 'step_grass', 0.3]),
  ['lifting', 4.6, 'creak', 0.6], ['lifting', 5.6, 'thud', 0.4], ['lifting', 11.6, 'creak', 0.9], ['lifting', 13.0, 'boom', 0.5], ['lifting', 20.6, 'pop', 0.4], ['lifting', 23.4, 'tink', 0.6], ['lifting', 28.2, 'jingle_win', 0.5],
  ['gym', 5.0, 'swoosh_up', 0.6], ['gym', 6.0, 'swoosh_down', 0.6], ['gym', 7.2, 'ding', 0.6], ['gym', 15.6, 'swoosh_up', 0.6], ['gym', 16.4, 'swoosh_up', 0.6], ['gym', 17.2, 'swoosh_up', 0.6], ['gym', 18.4, 'swoosh_down', 0.8], ['gym', 19.4, 'thud', 0.8], ['gym', 19.45, 'rustle', 0.9], ['gym', 28.2, 'jingle_win', 0.5],
  ['swim', 12.4, 'drumroll', 0.5], ['swim', 13.0, 'splash', 0.8], ['swim', 13.4, 'splash', 0.7], ...[14.4, 15.8, 17.2, 18.6].map((s) => ['swim', s, 'wade', 0.5]), ['swim', 21.2, 'splash', 0.8], ...[24.6, 25.4, 26.2, 27.0, 27.8, 28.6].map((s) => ['swim', s, 'wade', 0.6]), ['swim', 35.4, 'jingle_win', 0.6],
  ['low', 0.2, 'crickets', 0.0],
  ['solution', 4.8, 'ding', 0.6], ['solution', 7.0, 'riser', 0.0], ['solution', 11.4, 'scratch', 0.4], ['solution', 19.6, 'jingle_win', 0.6],
  ['payoff', 0.4, 'jingle_win', 0.5], ...[5.0, 7.4, 9.8, 12.4].map((s) => ['payoff', s, 'ding', 0.4]), ['payoff', 18.6, 'snore', 0.7], ['payoff', 21.0, 'snore', 0.6], ['payoff', 28.0, 'sparkle', 0.5],
  ['button', 0.4, 'crickets', 0.6], ...[1.0, 2.0, 3.0, 4.0].map((s) => ['button', s, 'step_grass', 0.3]), ['button', 4.4, 'ding', 0.7], ['button', 9.4, 'jingle_funny', 0.5],
];
const music = `
party(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 28);
adventure(P.sprint + 0.2, P.sprint + 14.0);
jungle(P.sprint + 14.4, P.sprint + 34);
adventure(P.lifting + 0.2, P.lifting + 32);
party(P.gym + 0.2, P.gym + 32);
adventure(P.swim + 0.2, P.swim + 35.2);
sadPad(P.low + 0.2, P.low + 28);
party(P.solution + 4.8, P.solution + 32);
party(P.payoff + 0.2, P.payoff + 34);
night(P.button + 0.2, P.button + 12.8);
file('theme-end-15s', P.end, 1.4);
`;
make('olympics', 'Fri 11 Dec main episode: "The Jungle Olympics" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 6.6, 'crowd', 'gasp', 0.5], ['short', 10.6, 'crowd', 'wow', 0.5], ['short', 25.0, 'crowd', 'cheer', 0.7], ['short', 35.6, 'crowd', 'laugh', 0.6]];
const cue2 = [['short', 0.2, 'jingle_win', 0.4], ['short', 2.0, 'snore', 0.7], ['short', 6.2, 'swoosh_down', 0.7], ['short', 6.8, 'splash', 1.0], ...[9.0, 9.8, 10.6, 11.4, 12.2, 13.0, 13.8, 14.6].map((s) => ['short', s, 'wade', 0.5]), ['short', 26.0, 'ding', 0.6], ['short', 26.4, 'jingle_win', 0.5], ['short', 29.0, 'snore', 0.5]];
const music2 = `
jungle(P.short + 0.2, P.short + 6.0);
adventure(P.short + 7.0, P.short + 26.6);
party(P.short + 26.8, P.short + 38);
`;
make('olyshort', 'Fri 11 Dec Short: "Snooze\'s Gold-Medal Event" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
