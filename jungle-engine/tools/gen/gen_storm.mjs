// Makes storm/build.mjs and stormshort/build.mjs from ants/build.mjs (same mixer + storm sounds). Run from jungle-engine/.
import fs from 'node:fs';
const base = fs.readFileSync('ants/build.mjs', 'utf8');
const OWN = `  thunder: (() => { let l = 0, l2 = 0; return mk(3.2, (x) => { const k = 1 - Math.exp(-2 * Math.PI * (180 + 900 * Math.exp(-x * 6)) / SR); l += k * ((rnd() * 2 - 1) - l); l2 += 0.02 * (l - l2); return (l * 1.6 + l2 * 4) * (x < 0.05 ? x / 0.05 : Math.exp(-(x - 0.05) * 1.1)) * (0.7 + 0.3 * Math.sin(x * 23)); }); })(),
  rain: (() => { let l = 0; return mk(10, (x) => { const k = 1 - Math.exp(-2 * Math.PI * 4200 / SR); l += k * ((rnd() * 2 - 1) - l); return (l * 0.5 + (rnd() < 0.004 ? (rnd() * 2 - 1) * 0.8 : 0)) * Math.min(1, x * 2, (10 - x) * 2); }); })(),
  wind: (() => { let l = 0; return mk(4, (x) => { const k = 1 - Math.exp(-2 * Math.PI * (300 + 500 * Math.sin(Math.PI * x / 4)) / SR); l += k * ((rnd() * 2 - 1) - l); return l * 1.4 * Math.sin(Math.PI * x / 4); }); })(),
  crack: mk(0.9, (x) => (rnd() * 2 - 1) * (rnd() < 0.3 ? 1 : 0.3) * Math.exp(-x * 5) * 0.9),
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
  for (const k of ["const NAME = '" + name + "'", 'const R = [', 'const cue = [', '  thunder: ']) if (!s.includes(k)) throw new Error('missing ' + k);
  fs.writeFileSync(`${name}/build.mjs`, s);
}
const R = [
  ['cold', 0.6, 'crowd', 'gasp', 0.5], ['setup', 21.6, 'crowd', 'laugh', 0.35],
  ['umbrella', 4.4, 'crowd', 'aww', 0.4], ['umbrella', 19.4, 'crowd', 'laugh', 0.45], ['umbrella', 24.8, 'ellie', 'phew', 0.5],
  ['flood', 5.0, 'pip', 'gasp', 0.6], ['flood', 26.6, 'crowd', 'gasp', 0.6], ['flood', 28.6, 'crowd', 'panic', 0.6], ['flood', 28.8, 'zip', 'scream', 0.45],
  ['coco', 6.0, 'crowd', 'gasp', 0.4], ['coco', 20.4, 'crowd', 'aww', 0.5], ['coco', 15.8, 'crowd', 'laugh', 0.35],
  ['low', 5.0, 'crowd', 'aww', 0.4], ['low', 9.8, 'pip', 'gasp', 0.6],
  ['plan', 21.6, 'crowd', 'cheer', 0.5],
  ['rescue', 29.6, 'crowd', 'gasp', 0.5], ['rescue', 33.6, 'crowd', 'cheer', 0.7],
  ['payoff', 0.4, 'crowd', 'aww', 0.4], ['payoff', 18.4, 'crowd', 'gasp', 0.4], ['payoff', 22.4, 'crowd', 'laugh', 0.5], ['payoff', 30.6, 'crowd', 'aww', 0.6],
  ['button', 9.4, 'crowd', 'laugh', 0.45], ['button', 13.2, 'crowd', 'laugh', 0.55],
];
const cue = [
  ['cold', 0.0, 'thunder', 1.0], ['cold', 0.3, 'wind', 0.8], ['cold', 1.0, 'swoosh_up', 0.7], ['cold', 5.6, 'thunder', 0.6],
  ['setup', 6.0, 'thunder', 0.3], ['setup', 18.0, 'snore', 0.8], ['setup', 20.0, 'snore', 0.7],
  ['umbrella', 2.0, 'rustle', 0.8], ['umbrella', 9.8, 'wind', 1.0], ['umbrella', 12.4, 'wind', 1.0], ['umbrella', 13.2, 'swoosh_up', 0.8], ['umbrella', 22.8, 'thud', 0.9], ['umbrella', 22.9, 'boom', 0.5], ['umbrella', 15.0, 'thunder', 0.7],
  ['flood', 0.2, 'thunder', 0.8], ['flood', 4.8, 'splash', 0.8], ...[10.6, 11.2, 11.8, 12.4].map((s) => ['flood', s, 'boing', 0.35]), ['flood', 13.6, 'scratch', 0.6], ['flood', 21.4, 'thunder', 0.5], ['flood', 24.4, 'riser', 0.7], ['flood', 26.8, 'wade', 0.8],
  ['coco', 0.6, 'splash', 0.7], ['coco', 1.0, 'wade', 0.6], ['coco', 12.6, 'sparkle', 0.4],
  ['low', 6.8, 'wade', 0.5], ['low', 8.6, 'wade', 0.4], ['low', 9.6, 'thunder', 1.0], ['low', 10.2, 'creak', 1.0], ['low', 10.4, 'crack', 0.8], ['low', 14.4, 'wind', 0.8],
  ['plan', 0.4, 'thunder', 0.4], ['plan', 4.0, 'wade', 0.6], ['plan', 21.2, 'ding', 0.6],
  ...[1.0, 5.0, 11.4, 13.0, 15.0].map((s) => ['rescue', s, 'swoosh_up', 0.5]), ...[6.0, 8.0, 18.0, 20.0].map((s) => ['rescue', s, 'wade', 0.6]), ['rescue', 21.4, 'thunder', 0.9], ['rescue', 22.6, 'creak', 1.0], ['rescue', 24.2, 'crack', 1.0], ['rescue', 27.8, 'swoosh_down', 0.7], ['rescue', 30.2, 'pop', 0.6], ['rescue', 31.6, 'boom', 0.8], ['rescue', 31.7, 'splash', 1.0],
  ['payoff', 0.2, 'jingle_win', 0.5], ['payoff', 16.4, 'sparkle', 0.5], ['payoff', 29.0, 'crack', 0.3], ['payoff', 29.4, 'pop', 0.5], ['payoff', 30.4, 'pop', 0.5], ['payoff', 31.2, 'pop', 0.5],
  ['button', 0.2, 'sparkle', 0.3], ['button', 12.6, 'jingle_funny', 0.5],
];
const music = `
for (let x = P.cold; x < P.payoff - 1; x += 9.6) add('rain', x, x < P.setup ? 0.5 : 0.32);
sneaky(P.cold + 2.4, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
night(P.setup + 0.2, P.setup + 30);
adventure(P.umbrella + 0.2, P.umbrella + 9.6);
sneaky(P.umbrella + 16.0, P.umbrella + 25.8);
adventure(P.flood + 0.2, P.flood + 21.0);
sneaky(P.flood + 21.4, P.flood + 27.0);
night(P.coco + 2.0, P.coco + 30);
sadPad(P.low + 0.2, P.low + 9.4);
adventure(P.low + 10.4, P.plan);
lullaby(P.plan + 6.0, P.plan + 20.6);
adventure(P.plan + 21.2, P.rescue + 21.0);
adventure(P.rescue + 25.0, P.rescue + 31.4);
party(P.payoff + 0.2, P.payoff + 15.8);
lullaby(P.payoff + 16.0, P.payoff + 34);
jungle(P.button + 0.2, P.button + 12.4);
file('theme-end-15s', P.end, 1.4);
`;
make('storm', 'Tue 8 Dec main episode: "The Storm Night" (5:00 incl. 15 s end screen). New animal: Coco the crocodile.', R, cue, music);
const R2 = [['short', 5.4, 'crowd', 'gasp', 0.4], ['short', 17.6, 'crowd', 'laugh', 0.4], ['short', 25.8, 'crowd', 'laugh', 0.4], ['short', 34.6, 'crowd', 'laugh', 0.6]];
const cue2 = [['short', 0.0, 'thunder', 0.8], ['short', 0.2, 'snore', 0.8], ['short', 3.0, 'snore', 0.7], ['short', 5.2, 'thunder', 1.0], ['short', 8.4, 'wind', 0.9], ['short', 9.4, 'snore', 0.8], ['short', 11.6, 'splash', 0.7], ['short', 14.6, 'snore', 0.7],
  ['short', 17.2, 'wade', 0.6], ['short', 21.6, 'thunder', 0.8], ['short', 22.4, 'snore', 0.8], ['short', 26.6, 'sparkle', 0.6], ['short', 27.0, 'jingle_win', 0.4]];
const music2 = `
for (let x = P.short; x < P.short + 26.4; x += 9.6) add('rain', x, 0.45);
night(P.short + 0.2, P.short + 26.4);
jungle(P.short + 26.8, P.short + 38);
`;
make('stormshort', 'Tue 8 Dec Short: "Snooze Sleeps Through the Whole Storm" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
