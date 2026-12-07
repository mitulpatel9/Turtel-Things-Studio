// Makes movie/build.mjs and movieshort/build.mjs from ants/build.mjs (Fri 18 Dec). Run from jungle-engine/: node tools/gen/gen_movie.mjs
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
const pops = Array.from({length: 22}).map((_, i) => ['snacks', +(12.6 + i * 0.16 + (i % 3) * 0.03).toFixed(2), 'pop', 0.35 + (i % 4) * 0.08]);
const R = [
  ['cold', 1.3, 'zip', 'shh', 0.6], ['cold', 1.5, 'mango', 'shh', 0.6], ['cold', 1.7, 'ellie', 'shh', 0.6], ['cold', 5.9, 'crowd', 'laugh', 0.35], ['cold', 9.5, 'zip', 'shh', 0.6], ['cold', 9.6, 'ellie', 'shh', 0.6],
  ['plan', 21.8, 'crowd', 'laugh', 0.4], ['plan', 24.0, 'crowd', 'laugh', 0.35],
  ['screen', 11.2, 'crowd', 'laugh', 0.4], ['screen', 20.4, 'crowd', 'laugh', 0.45], ['screen', 28.6, 'crowd', 'laugh', 0.4],
  ['light', 15.1, 'zip', 'scream', 0.6], ['light', 15.6, 'crowd', 'panic', 0.45], ['light', 20.9, 'crowd', 'laugh', 0.4], ['light', 28.9, 'crowd', 'aww', 0.4],
  ['snacks', 13.0, 'crowd', 'wow', 0.35], ['snacks', 23.6, 'crowd', 'laugh', 0.4], ['snacks', 27.6, 'crowd', 'laugh', 0.45],
  ['seats', 10.6, 'crowd', 'laugh', 0.4], ['seats', 16.0, 'crowd', 'laugh', 0.4], ['seats', 26.8, 'crowd', 'cheer', 0.45],
  ['movie', 19.0, 'crowd', 'gasp', 0.4], ['movie', 24.4, 'crowd', 'laugh', 0.4], ['movie', 33.6, 'crowd', 'laugh', 0.4], ['movie', 37.4, 'zip', 'shh', 0.6], ['movie', 37.6, 'mango', 'shh', 0.6], ['movie', 37.8, 'ellie', 'shh', 0.6],
  ['low', 0.6, 'crowd', 'gasp', 0.4], ['low', 11.4, 'crowd', 'aww', 0.4],
  ['payoff', 8.6, 'crowd', 'laugh', 0.4], ['payoff', 15.0, 'crowd', 'wow', 0.35], ['payoff', 24.0, 'crowd', 'cheer', 0.5], ['payoff', 32.2, 'crowd', 'cheer', 0.45], ['payoff', 41.0, 'crowd', 'laugh', 0.5],
  ['button', 3.4, 'crowd', 'gasp', 0.4], ['button', 8.8, 'crowd', 'panic', 0.4], ['button', 15.6, 'crowd', 'laugh', 0.5],
];
const cue = [
  ['cold', 0.3, 'chomp', 0.8], ['cold', 0.65, 'chomp', 0.8], ['cold', 1.0, 'chomp', 0.8], ['cold', 3.0, 'crickets', 0.6],
  ['plan', 0.2, 'ding', 0.4], ['plan', 2.8, 'sparkle', 0.4],
  ['screen', 1.6, 'swoosh_up', 0.5], ['screen', 2.8, 'rustle', 0.7], ['screen', 4.2, 'swoosh_up', 0.6], ['screen', 4.4, 'rustle', 0.8], ['screen', 5.2, 'rustle', 0.8], ['screen', 6.6, 'thud', 0.7], ['screen', 17.8, 'boing', 0.6], ['screen', 24.8, 'tap', 0.8], ['screen', 24.9, 'punch', 0.5],
  ['light', 6.6, 'swoosh_up', 0.6], ['light', 8.8, 'swoosh_down', 0.6], ['light', 9.2, 'buzz', 0.5], ['light', 12.0, 'buzz', 0.5], ['light', 14.8, 'buzz', 0.8], ['light', 15.4, 'buzz', 0.8], ['light', 22.4, 'swoosh_up', 0.6], ['light', 23.6, 'swoosh_down', 0.6], ['light', 24.0, 'sparkle', 0.5], ['light', 27.2, 'sparkle', 0.4],
  ['snacks', 8.4, 'swoosh_up', 0.5], ['snacks', 9.4, 'swoosh_up', 0.5], ['snacks', 10.4, 'swoosh_up', 0.5], ['snacks', 11.4, 'swoosh_up', 0.5], ...pops, ['snacks', 20.6, 'chomp', 0.7], ['snacks', 21.0, 'chomp', 0.7], ['snacks', 21.4, 'chomp', 0.7], ['snacks', 27.0, 'snore', 0.5],
  ['seats', 2.6, 'thud', 0.6], ['seats', 7.0, 'thud', 0.5], ['seats', 11.8, 'thud', 0.7], ['seats', 22.8, 'boing', 0.5], ['seats', 23.3, 'boing', 0.5], ['seats', 23.8, 'boing', 0.5],
  ['movie', 0.4, 'click', 0.6], ['movie', 0.8, 'sparkle', 0.4], ['movie', 4.0, 'swoosh_up', 0.5], ['movie', 15.0, 'drumroll', 0.4], ['movie', 18.8, 'boom', 0.5], ['movie', 32.6, 'chomp', 0.7], ['movie', 33.0, 'chomp', 0.7], ['movie', 33.4, 'chomp', 0.7],
  ['low', 0.3, 'swoosh_up', 0.5], ['low', 10.8, 'wah', 0.6],
  ['payoff', 0.4, 'sparkle', 0.4], ['payoff', 10.0, 'swoosh_up', 0.6], ['payoff', 10.6, 'swoosh_down', 0.6], ['payoff', 13.4, 'thud', 0.6], ['payoff', 14.0, 'thud', 0.6], ['payoff', 26.4, 'click', 0.6], ['payoff', 26.6, 'sparkle', 0.5], ['payoff', 41.6, 'jingle_funny', 0.5],
  ['button', 2.0, 'drumroll', 0.4], ['button', 4.4, 'buzz', 0.6], ['button', 9.4, 'buzz', 0.5], ['button', 16.4, 'jingle_funny', 0.5],
];
const music = `
night(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.plan + 0.2, P.plan + 26);
party(P.screen + 0.2, P.screen + 30);
adventure(P.light + 0.2, P.light + 30);
party(P.snacks + 0.2, P.snacks + 30);
jungle(P.seats + 0.2, P.seats + 28);
adventure(P.movie + 1.0, P.movie + 40);
sadPad(P.low + 0.4, P.low + 24);
night(P.payoff + 0.2, P.payoff + 24);
party(P.payoff + 24.4, P.payoff + 44);
sneaky(P.button + 3.6, P.button + 11.8);
jungle(P.button + 12.2, P.button + 20.8);
file('theme-end-15s', P.end, 1.4);
`;
make2('movie', 'Fri 18 Dec main episode: "Superhero Movie Night in the Jungle" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 7.8, 'zip', 'ugh', 0.6], ['short', 17.0, 'crowd', 'laugh', 0.35], ['short', 20.6, 'crowd', 'laugh', 0.4], ['short', 25.4, 'zip', 'phew', 0.6], ['short', 37.1, 'crowd', 'laugh', 0.4]];
const cue2 = [['short', 6.0, 'chomp', 0.8], ['short', 6.4, 'chomp', 0.8], ['short', 6.8, 'chomp', 0.8], ['short', 7.2, 'chomp', 0.8], ['short', 13.6, 'boom', 0.3], ['short', 23.0, 'thud', 0.6], ['short', 23.1, 'pop', 0.5], ['short', 31.9, 'pop', 0.6]];
const music2 = `
adventure(P.short + 0.2, P.short + 23);
jungle(P.short + 23.4, P.short + 38);
`;
make2('movieshort', 'Fri 18 Dec Short: "POV: Your Friend Talks During the Movie" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
