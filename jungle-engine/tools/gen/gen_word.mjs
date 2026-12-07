// Makes word/build.mjs and wordshort/build.mjs from ants/build.mjs. Run from jungle-engine/.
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
  ['cold', 5.0, 'crowd', 'murmur', 0.4], ['cold', 11.4, 'crowd', 'laugh', 0.4],
  ['setup', 27.6, 'crowd', 'gasp', 0.4],
  ['breakfast', 8.0, 'zip', 'gasp', 0.6], ['breakfast', 17.6, 'crowd', 'laugh', 0.35], ['breakfast', 29.6, 'crowd', 'laugh', 0.4],
  ['snooze', 10.8, 'crowd', 'gasp', 0.5], ['snooze', 16.2, 'crowd', 'laugh', 0.6], ['snooze', 17.4, 'zip', 'laugh', 0.6], ['snooze', 18.4, 'mango', 'laugh', 0.5],
  ['tag', 10.6, 'zip', 'ugh', 0.5], ['tag', 27.0, 'crowd', 'laugh', 0.45], ['tag', 30.6, 'crowd', 'laugh', 0.4],
  ['spread', 15.6, 'pip', 'what', 0.5], ['spread', 23.6, 'pip', 'ugh', 0.6], ['spread', 32.0, 'crowd', 'laugh', 0.45],
  ['low', 0.4, 'pip', 'sigh', 0.6], ['low', 13.6, 'crowd', 'aww', 0.4],
  ['solution', 14.4, 'crowd', 'cheer', 0.5], ['solution', 27.8, 'crowd', 'laugh', 0.4],
  ['payoff', 0.4, 'crowd', 'cheer', 0.6], ['payoff', 12.2, 'crowd', 'laugh', 0.35], ['payoff', 26.2, 'crowd', 'laugh', 0.6], ['payoff', 32.4, 'crowd', 'cheer', 0.6],
  ['button', 5.8, 'crowd', 'gasp', 0.5], ['button', 11.4, 'crowd', 'laugh', 0.55],
];
const cue = [
  ['cold', 3.4, 'scratch', 0.6], ['cold', 5.2, 'wah', 0.3],
  ['setup', 0.2, 'sparkle', 0.4], ['setup', 1.2, 'rustle', 0.6], ['setup', 8.4, 'ding', 0.5], ['setup', 9.6, 'ding', 0.5], ['setup', 10.8, 'ding', 0.6], ['setup', 24.8, 'drumroll', 0.4],
  ...[0.8, 1.2, 1.6, 2.0].map((s) => ['breakfast', s, 'chomp', 0.7]), ['breakfast', 4.2, 'ding', 0.5], ['breakfast', 8.4, 'boing', 0.5], ['breakfast', 21.8, 'ding', 0.5],
  ['snooze', 2.0, 'creak', 0.5], ['snooze', 7.0, 'ding', 0.5], ['snooze', 12.2, 'scratch', 0.7], ['snooze', 23.0, 'creak', 0.5],
  ['tag', 1.4, 'boing', 0.5], ['tag', 9.4, 'pop', 0.4], ['tag', 15.8, 'swoosh_up', 0.6], ['tag', 16.4, 'rustle', 0.8], ['tag', 18.4, 'ding', 0.4], ['tag', 24.4, 'scratch', 0.5],
  ['spread', 20.0, 'boing', 0.4], ['spread', 20.6, 'boing', 0.4], ['spread', 21.2, 'boing', 0.4], ['spread', 24.4, 'scratch', 0.6],
  ['low', 0.2, 'crickets', 0.5],
  ['solution', 12.4, 'jingle_win', 0.5], ['solution', 24.6, 'scratch', 0.4],
  ['payoff', 0.2, 'jingle_win', 0.6], ['payoff', 4.6, 'ding', 0.5], ['payoff', 12.8, 'ding', 0.5],
  ['button', 4.0, 'scratch', 0.6], ['button', 6.2, 'boom', 0.4], ['button', 10.6, 'jingle_funny', 0.5],
];
const music = `
jungle(P.cold + 0.2, P.cold + 3.2);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 24.6);
jungle(P.breakfast + 0.2, P.breakfast + 36);
sneaky(P.snooze + 0.2, P.snooze + 12.0);
file('motif-snooze', P.snooze + 13.0, 0.8);
adventure(P.tag + 0.2, P.tag + 32);
party(P.spread + 0.2, P.spread + 24.2);
sadPad(P.low + 0.2, P.low + 26);
lullaby(P.solution + 0.2, P.solution + 12.2);
jungle(P.solution + 12.6, P.solution + 34);
party(P.payoff + 0.2, P.payoff + 34);
jungle(P.button + 0.2, P.button + 4.0);
file('theme-end-15s', P.end, 1.4);
`;
make('word', 'Wed 9 Dec main episode: "Pip Learns a New Word" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 7.4, 'crowd', 'laugh', 0.35], ['short', 17.4, 'crowd', 'laugh', 0.35], ['short', 26.2, 'crowd', 'laugh', 0.4], ['short', 35.0, 'crowd', 'laugh', 0.6]];
const cue2 = [...[0.4, 3.6, 10.4, 15.6, 20.6].map((s) => ['short', s - 0.2, 'ding', 0.5]), ['short', 8.2, 'chomp', 0.6], ['short', 25.0, 'scratch', 0.6], ['short', 31.6, 'snore', 0.7]];
const music2 = `
jungle(P.short + 0.2, P.short + 26.6);
lullaby(P.short + 27.0, P.short + 38);
`;
make('wordshort', 'Wed 9 Dec Short: "and Wont Stop Saying It" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
