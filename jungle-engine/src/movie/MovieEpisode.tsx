// Fri 18 Dec main episode (5:00, 1920x1080): "Superhero Movie Night in the Jungle". Pairs with the Short "POV: Your Friend Talks During the Movie".
// The squad builds a jungle cinema (sheet screen, firefly projector, popcorn, seats) to watch the new (made-up) hero movie "MEGA SQUAD".
// Pip talks through the whole film. The fireflies fly home before the ending, so Pip tells the ending as a shadow play... and she was right.
// Button: the after-credits scene is the Mosquito King (from Thu 17). Places: morning garden, the screen field (day), snack rock (afternoon),
// the seats (evening), the cinema (night), the shadow play (moonlight).
// Original film only: "MEGA SQUAD" and its heroes are invented. Real movie names go only in the title, tags and description.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {hops, jump, Squash} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden} from '../ants/AntEpisode';
import {MangoJ} from '../training/TrainingEpisode';
import {MosqG, setBoil as setMosqBoil} from '../mosquito/MosquitoEpisode';
import tl from './tl.json';

const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setMosqBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// close-up cameras per character (face a bit above the middle, captions stay clear)
type Cm = {cx: number; cy: number; z: number};
export const CU = {
  t: (x: number, y = GG): Cm => ({cx: x, cy: y - 225, z: 3.0}),
  z: (x: number, y = GG): Cm => ({cx: x, cy: y - 135, z: 3.2}),
  m: (x: number, y = GG): Cm => ({cx: x, cy: y - 185, z: 3.2}),
  e: (x: number, y = GG): Cm => ({cx: x, cy: y - 265, z: 2.8}),
  p: (x: number, y: number): Cm => ({cx: x, cy: y - 20, z: 3.6}),
  s: (x: number, y = GG): Cm => ({cx: x + 60, cy: y - 60, z: 3.4}),
};
const sh = (from: number, c: Cm, push?: number) => ({from, ...c, push});
const W1 = (from: number, cx = 1000, cy = 640, z = 1.3) => ({from, cx, cy, z});

// ======================= THE SCREEN =======================
export const SX = 600, SL = 280, SR = 920, ST = GG - 660, SB = GG - 80, SCY = (ST + SB) / 2;
const INK = '#26283A';
const HeroFig: React.FC<{x: number; y: number; s?: number; fly?: number; arm?: number; mask?: boolean; horns?: boolean; flip?: boolean}> = ({x, y, s = 1, fly = 0, arm = 1, mask, horns, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${fly * -70})`} fill={INK}>
    <path d="M -10 -150 L -70 -20 L 30 -40 Z" opacity={0.9} />
    <rect x={-26} y={-150} width={52} height={110} rx={18} />
    <path d="M -20 -44 L -30 0 L -14 0 L -2 -40 Z M 20 -44 L 30 0 L 14 0 L 2 -40 Z" />
    <path d={`M 18 -140 L ${40 + arm * 10} ${-150 - arm * 60}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path d="M -18 -140 L -40 -100" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <circle cx={0} cy={-180} r={32} />
    {mask && <rect x={-34} y={-196} width={68} height={22} fill={C.brick} />}
    {horns && <path d="M -24 -204 L -40 -244 L -8 -210 Z M 24 -204 L 40 -244 L 8 -210 Z" />}
  </g>
);
// what the film shows. mode picks the shot; k = 0..1 progress inside it
export type Film = {mode: 'title' | 'hero' | 'fly' | 'villain' | 'mask' | 'reveal' | 'fight' | 'hug' | 'credits' | 'after' | 'king' | 'end'; k: number; t: number; mouth?: number};
const FilmView: React.FC<{f: Film}> = ({f}) => {
  const {mode, k, t} = f;
  const y = SB - 40;
  return (
    <g>
      {mode === 'title' && <><text x={SX} y={SCY + 10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={96} fill={C.brick} transform={`rotate(-4 ${SX} ${SCY})`}>MEGA</text>
        <text x={SX} y={SCY + 100} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={96} fill={INK} transform={`rotate(-4 ${SX} ${SCY})`}>SQUAD</text>
        {[0, 1, 2, 3, 4].map((i) => <text key={i} x={SL + 70 + i * 120} y={ST + 90 + (i % 2) * 40} fontSize={40} fill={C.mustard} opacity={0.5 + 0.5 * Math.sin(t * 6 + i)}>✦</text>)}</>}
      {mode === 'hero' && <HeroFig x={SX} y={y} s={1.3} arm={0.5 + 0.5 * Math.sin(t * 3)} mask />}
      {mode === 'fly' && <HeroFig x={lerp(SL - 80, SR + 80, k)} y={SCY + 60 - Math.sin(k * Math.PI) * 120} s={1.0} fly={1} mask />}
      {mode === 'villain' && <><HeroFig x={SX - 140} y={y} s={1.1} mask /><HeroFig x={lerp(SR + 120, SX + 150, Math.min(1, k * 3))} y={y} s={1.2} horns mask flip arm={Math.abs(Math.sin(t * 4))} /></>}
      {mode === 'mask' && <><HeroFig x={SX - 140} y={y} s={1.1} mask /><HeroFig x={SX + 150} y={y} s={1.2} horns flip mask={k < 0.8} arm={1} /></>}
      {mode === 'reveal' && <><HeroFig x={SX - 140} y={y} s={1.1} mask /><HeroFig x={SX + 150} y={y} s={1.2} horns flip />
        <text x={SX} y={ST + 110} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={86} fill={C.brick}>!?</text></>}
      {mode === 'fight' && <><HeroFig x={SX - 120 + Math.sin(t * 5) * 60} y={y - Math.abs(Math.sin(t * 5)) * 60} s={1.0} mask /><HeroFig x={SX + 130 - Math.sin(t * 5) * 60} y={y} s={1.1} horns flip arm={Math.abs(Math.sin(t * 5))} />
        {Math.sin(t * 5) > 0.8 && <text x={SX} y={SCY} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={60} fill={C.brick}>POW!</text>}</>}
      {mode === 'hug' && <><HeroFig x={SX - 50} y={y} s={1.2} mask arm={0} /><HeroFig x={SX + 50} y={y} s={1.2} horns flip arm={0} />
        <text x={SX} y={ST + 120} textAnchor="middle" fontSize={70} fill={C.brick}>♥</text></>}
      {mode === 'credits' && <>{['THE END', 'Thanks for watching'].map((s, i) => <text key={i} x={SX} y={SCY - 20 + i * 70 - k * 40} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={i ? 36 : 72} fill={INK}>{s}</text>)}</>}
      {mode === 'after' && <><text x={SX} y={SCY - 30} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={56} fill={INK}>WAIT…</text><text x={SX} y={SCY + 40} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.brick}>there's more!</text></>}
      {mode === 'king' && <MosqG x={SX - 20 + Math.sin(t * 3) * 10} y={SCY + 70} s={4.2} t={t} mouth={f.mouth || 0} angry={k > 0.5} />}
    </g>
  );
};
// the sheet between two posts. lit = cinema glow; hole/patch for the screen gags; film drawn inside
export const Sheet: React.FC<{up?: number; hole?: boolean; patch?: number; lit?: number; film?: Film; wave?: number}> = ({up = 1, hole, patch = 0, lit = 0, film, wave = 0}) => {
  const bottom = lerp(ST + 20, SB, up);
  const w = (x: number) => Math.sin(x * 0.02 + wave * 6) * 10 * Math.min(1, wave);
  const paper = lit > 0 ? `rgb(${Math.round(lerp(239, 252, lit))},${Math.round(lerp(232, 246, lit))},${Math.round(lerp(214, 222, lit))})` : '#EFE8D6';
  const hx = SX, hy = GG - 420, hr = 62;
  const outline = `M ${SL} ${ST} L ${SR} ${ST} L ${SR} ${bottom + w(SR)} Q ${SX} ${bottom + 16 + w(SX)} ${SL} ${bottom + w(SL)} Z`;
  return (
    <Svg>
      <defs><clipPath id="sheetclip"><path d={outline} /></clipPath></defs>
      <g filter={pf_()}>
        <path d={`M ${SL - 30} ${GG} L ${SL - 22} ${ST - 60} M ${SR + 30} ${GG} L ${SR + 22} ${ST - 60}`} stroke="#6A4A30" strokeWidth={26} strokeLinecap="round" />
        <circle cx={SL - 22} cy={ST - 80} r={70} fill="#4E8A60" /><circle cx={SL - 80} cy={ST - 40} r={50} fill="#5E9E6E" />
        <circle cx={SR + 22} cy={ST - 80} r={70} fill="#4E8A60" /><circle cx={SR + 80} cy={ST - 40} r={50} fill="#5E9E6E" />
        <path d={hole ? outline + ` M ${hx + hr} ${hy} A ${hr} ${hr} 0 1 0 ${hx - hr} ${hy} A ${hr} ${hr} 0 1 0 ${hx + hr} ${hy} Z` : outline} fill={paper} fillRule="evenodd" stroke={C.charcoal} strokeWidth={4} />
        <path d={`M ${SL - 26} ${ST} L ${SR + 26} ${ST}`} stroke="#8A6040" strokeWidth={10} strokeLinecap="round" />
      </g>
      {film && up > 0.98 && <g clipPath="url(#sheetclip)">{lit > 0 && <rect x={SL} y={ST} width={SR - SL} height={SB - ST} fill="rgba(255,244,200,0.35)" />}<FilmView f={film} /></g>}
      {patch > 0 && <g transform={`translate(${hx} ${hy}) rotate(${-14 + Math.sin(patch * 40) * (patch < 1 ? 0 : 0)}) scale(${Math.min(1, patch * 3)})`} filter={pf_()}>
        <path d="M -90 0 Q 0 -70 90 0 Q 0 70 -90 0 Z" fill="#6FAE5E" stroke={C.charcoal} strokeWidth={4} /><path d="M -80 0 L 80 0" stroke="#4E8A60" strokeWidth={4} /></g>}
    </Svg>
  );
};
// light beam from the firefly jar to the screen
const Beam: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 ? null : (
  <Svg><path d={`M ${x - 10} ${y - 20} L ${SR} ${ST + 10} L ${SR} ${SB - 10} L ${x - 10} ${y + 10} Z`} fill={`rgba(255,240,170,${0.22 * k})`} /></Svg>
);
// firefly jar on a log ("the projector")
const Jar: React.FC<{x: number; y: number; t: number; kind?: 'empty' | 'bees' | 'flies'; open?: boolean; s?: number}> = ({x, y, t, kind = 'empty', open, s = 1}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'flies' && <circle cx={0} cy={-50} r={90} fill="rgba(255,236,140,0.35)" />}
    <g filter={pf_()}>
      <path d="M -42 -100 L 42 -100 L 48 -10 Q 0 10 -48 -10 Z" fill="rgba(220,235,245,0.75)" stroke={C.charcoal} strokeWidth={4} />
      {!open && <rect x={-46} y={-116} width={92} height={18} rx={5} fill={C.brick} stroke={C.charcoal} strokeWidth={3} />}
    </g>
    {kind === 'bees' && [0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${Math.sin(t * 9 + i * 2) * 26} ${-50 + Math.cos(t * 7 + i) * 28})`}><ellipse rx={11} ry={8} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} /><path d="M -2 -7 L -2 7 M 4 -7 L 4 7" stroke={C.charcoal} strokeWidth={3} /></g>)}
    {kind === 'flies' && [0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={Math.sin(t * 2 + i * 2) * 26} cy={-50 + Math.cos(t * 1.6 + i) * 30} r={8} fill="#FFF3A0" opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />)}
  </g></Svg>
);
const Log: React.FC<{x: number}> = ({x}) => <Svg><g filter={pf_()}><rect x={x - 110} y={GG - 70} width={220} height={70} rx={30} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} /><ellipse cx={x + 110} cy={GG - 35} rx={18} ry={33} fill="#C9A070" stroke={C.charcoal} strokeWidth={3} /></g></Svg>;
const Bees: React.FC<{x: number; y: number; t: number; n?: number; spread?: number}> = ({x, y, t, n = 9, spread = 90}) => (
  <Svg>{Array.from({length: n}).map((_, i) => <g key={i} transform={`translate(${x + Math.sin(t * 7 + i * 1.7) * spread} ${y + Math.cos(t * 9 + i * 2.3) * spread * 0.6})`}><ellipse rx={13} ry={9} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} /><path d="M -2 -8 L -2 8 M 5 -8 L 5 8" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={0} cy={-12} rx={8} ry={5} fill="#E8F2F8" opacity={0.8} /></g>)}</Svg>
);
const Flies: React.FC<{x: number; y: number; t: number; n?: number; spread?: number}> = ({x, y, t, n = 8, spread = 70}) => (
  <Svg>{Array.from({length: n}).map((_, i) => <g key={i}><circle cx={x + Math.sin(t * 1.7 + i * 2) * spread} cy={y + Math.cos(t * 1.3 + i * 1.4) * spread * 0.6} r={16} fill="rgba(255,236,140,0.35)" /><circle cx={x + Math.sin(t * 1.7 + i * 2) * spread} cy={y + Math.cos(t * 1.3 + i * 1.4) * spread * 0.6} r={7} fill="#FFF3A0" opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} /></g>)}</Svg>
);
const Bumps: React.FC<{pts: [number, number][]}> = ({pts}) => <Svg>{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="#E88A8A" stroke="#B85A5A" strokeWidth={2} />)}</Svg>;
const Kernel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={-6} cy={0} r={9} fill="#FBF3DC" stroke="#C9A86A" strokeWidth={1.5} /><circle cx={5} cy={-4} r={9} fill="#FFF8E6" stroke="#C9A86A" strokeWidth={1.5} /><circle cx={3} cy={6} r={8} fill="#F7E9C2" stroke="#C9A86A" strokeWidth={1.5} /></g>
);
export const Bucket: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}>
    {[-26, -8, 10, 26].map((d, i) => <Kernel key={i} x={d} y={-62 - (i % 2) * 10} s={1.1} />)}
    <path d="M -40 -60 L 40 -60 L 30 20 L -30 20 Z" fill="#FBF7EE" stroke={C.charcoal} strokeWidth={4} />
    {[-24, 0, 24].map((d, i) => <path key={i} d={`M ${d - 6} -60 L ${d * 0.75 - 5} 20 L ${d * 0.75 + 5} 20 L ${d + 6} -60 Z`} fill={C.brick} />)}
  </g></Svg>
);
const Pot: React.FC<{x: number; shake?: number; corn?: boolean}> = ({x, shake = 0, corn = true}) => (
  <Svg><g transform={`translate(${x + shake} ${GG})`} filter={pf_()}>
    <ellipse cx={0} cy={-20} rx={130} ry={30} fill="#9A9184" stroke={C.charcoal} strokeWidth={3} />
    <path d="M -80 -40 L 80 -40 L 66 -150 L -66 -150 Z" fill="#5A5560" stroke={C.charcoal} strokeWidth={4} />
    <path d="M -94 -110 l -20 0 M 94 -110 l 20 0" stroke={C.charcoal} strokeWidth={8} strokeLinecap="round" />
    {corn && [-40, -15, 10, 35].map((d, i) => <ellipse key={i} cx={d} cy={-156} rx={10} ry={7} fill="#F2CB3A" stroke={C.charcoal} strokeWidth={1.5} />)}
  </g></Svg>
);
// night with an optional bright spot (screen glow, moonlight)
const Dark: React.FC<{a?: number; gx?: number; gy?: number; glow?: number; t: number; moon?: boolean}> = ({a = 0.74, gx = SX, gy = SCY, glow = 0, t, moon = true}) => (
  <>
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: glow > 0
      ? `radial-gradient(ellipse 1100px 800px at ${gx + 2500}px ${gy + 2000}px, rgba(14,20,58,${a * (1 - 0.5 * glow)}) 0%, rgba(14,20,58,${a * (1 - 0.25 * glow)}) 45%, rgba(14,20,58,${a}) 100%)`
      : `rgba(14,20,58,${a})`}} />
    {moon && <Svg><circle cx={1650} cy={160} r={64} fill="#F4EBC8" opacity={0.95} />{Array.from({length: 10}).map((_, i) => <circle key={i} cx={(i * 263) % 2400 - 200} cy={60 + ((i * 97) % 300)} r={3} fill="#F4EBC8" opacity={0.4 + 0.4 * Math.abs(Math.sin(t + i))} />)}</Svg>}
  </>
);
const Poster: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g filter={pf_()}>
    <path d={`M ${x} ${y + 300} L ${x} ${GG}`} stroke="#6A4A30" strokeWidth={14} />
    <rect x={x - 140} y={y - 40} width={280} height={360} fill="#4A6FA5" stroke={C.charcoal} strokeWidth={4} transform={`rotate(-3 ${x} ${y})`} />
    <g transform={`rotate(-3 ${x} ${y})`}>
      <HeroFig x={x} y={y + 230} s={0.9} mask arm={1} />
      <text x={x} y={y + 10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={46} fill={C.mustard}>MEGA SQUAD</text>
      <text x={x} y={y + 290} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#FBF7EE">TONIGHT!</text>
    </g>
  </g></Svg>
);
// shadow play: whatever is inside is drawn as a black shadow, only inside the sheet
const Shadow: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 0.85}) => (
  <div style={{position: 'absolute', left: 0, top: 0, filter: 'brightness(0)', opacity: o, clipPath: `polygon(${SL}px ${ST}px, ${SR}px ${ST}px, ${SR}px ${SB}px, ${SL}px ${SB}px)`}}>{children}</div>
);

const Turt: React.FC<{x: number; y?: number; s?: number; t: number; tc: number; brow?: any; smug?: boolean; shock?: number; gesture?: any; blink?: boolean; talk?: boolean; look?: number}> = ({x, y = GG, s = 0.62, t, tc, brow = 'up', smug, shock, gesture, blink, talk = true, look}) => (
  <TurtelFront x={x} y={y} scale={s} t={tc} viseme={talk ? visemeAt(words, 'turtel', t) : undefined} brow={brow} smug={smug} shock={shock} gesture={gesture} blink={blink} autoBlink={!blink} look={look} />
);

// the "stadium seats": everyone on Ellie's back (seats scene end, movie, low, button)
const EX = 1720;
const Stadium: React.FC<P & {brow?: any; shock?: number; pipX?: number; pipY?: number; pipBrow?: any; zipBrow?: any; mangoBrow?: any; ellieBrow?: any; turtBrow?: any; look?: number}> = ({t, tc, pf, brow = 'up', shock = 0, pipX = 1560, pipY = GG - 440, pipBrow, zipBrow, mangoBrow, ellieBrow, turtBrow, look = -1}) => (
  <>
    <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={ellieBrow || brow} look={look} autoBlink />
    <MangoJ x={EX - 70} y={GG - 165} s={0.5} flip tc={tc} mouth={mouthOf('mango', t, pf)} brow={mangoBrow || brow} shock={shock} />
    <Zip x={EX + 40} y={GG - 175} scale={0.5} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={zipBrow || brow} shock={shock} look={look} autoBlink />
    <Turt x={EX + 150} y={GG - 160} s={0.42} t={t} tc={tc} brow={turtBrow || brow} shock={shock} />
    <Pip x={pipX} y={pipY + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={pipBrow || brow} autoBlink />
  </>
);
const ZU = (x = EX + 40) => CU.z(x, GG - 175 + 25);
const MU = (x = EX - 70) => CU.m(x, GG - 165 + 30);
const TU = () => ({cx: EX + 150, cy: GG - 160 - 150, z: 3.4});

// ======================= SCENES =======================
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const turned = lt > 0.9;
  const film: Film = {mode: lt < 6 ? 'hero' : 'fly', k: iv(lt, [6, 10], [0, 1]), t};
  const cam = shotAt([{from: 0, ...CU.p(1480, GG - 300), push: 0.05}, {from: 1.2, cx: 1150, cy: 640, z: 1.3}, {from: 2.8, ...CU.p(1480, GG - 300)}, {from: 4.9, ...CU.m(1680), push: 0.05}, {from: 6.3, ...CU.p(1480, GG - 300), push: 0.06}, {from: 9.4, cx: 1100, cy: 620, z: 1.25}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Log x={1020} />
      <Jar x={1020} y={GG - 70} t={t} kind="flies" />
      <Turt x={1170} t={t} tc={tc} brow={turned ? 'angry' : 'up'} talk={false} look={turned ? 1 : -1} />
      <Zip x={1350} y={GG} scale={0.56} flip={!turned} t={tc} mouth={mouthOf('zip', t, pf)} brow={turned ? 'angry' : 'up'} autoBlink />
      <Pip x={1480} y={GG - 300 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 2.6 && lt < 6 ? 'worried' : 'happy'} autoBlink />
      <Bucket x={1530} y={GG - 250 + Math.sin(t * 4) * 6} s={0.7} />
      <MangoJ x={1680} y={GG} flip={turned} tc={tc} mouth={mouthOf('mango', t, pf)} brow={turned ? 'angry' : 'up'} />
      <Ellie x={1960} y={GG} scale={0.5} flip t={tc} brow={turned ? 'angry' : 'up'} autoBlink />
      <Beam x={1020} y={GG - 130} k={1} />
      <Dark t={t} glow={1} gx={1400} gy={GG - 300} />
      <Sheet lit={1} film={film} />
      {at(lt, 0.3, 1.2) && <Svg><text x={1560} y={GG - 380} fontFamily={F} fontWeight={800} fontSize={40} fill="#FBF7EE" transform={`rotate(-8 1500 ${GG - 380})`}>CRUNCH!</text></Svg>}
    </Garden>
  );
};

const PlanSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const hh = hops(lt, {speed: 3.5, h: 50});
  const yay = at(lt, 6.2, 8.4);
  const cam = shotAt([{from: 0, cx: 1000, cy: 640, z: 1.3}, {from: 0.6, ...CU.t(400), push: 0.05}, {from: 2.6, ...{cx: 690, cy: GG - 500, z: 2.2}, push: 0.04}, {from: 4.8, cx: 1000, cy: 680, z: 1.5}, {from: 6.2, ...CU.z(830), push: 0.05}, {from: 8.6, ...CU.t(400)},
    {from: 11.6, ...CU.e(1650), push: 0.04}, {from: 15.8, ...CU.p(1020, GG - 330), push: 0.05}, {from: 18.6, cx: 1000, cy: 720, z: 1.8}, {from: 20.6, ...CU.p(1020, GG - 330), push: 0.08}, {from: 22.6, ...CU.m(1300), push: 0.06}, {from: 24.4, cx: 1000, cy: 640, z: 1.3}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Poster x={690} y={GG - 640} />
      <Turt x={400} t={t} tc={tc} brow={lt > 18.6 ? 'angry' : 'happy'} gesture={gest(at(lt, 2.6, 5.0), 'point')} />
      <Zip x={830} y={GG + (yay ? hh.y : 0)} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 18 ? 'angry' : 'happy'} shock={at(lt, 3.4, 5.4) ? 1 : 0} autoBlink />
      <Pip x={1020} y={GG - 330 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 18.6 ? 'worried' : 'happy'} autoBlink />
      <MangoJ x={1300} y={GG} flip tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 18 ? 'angry' : 'happy'} gesture={gest(at(lt, 22.6, 24.4), 'facepalm')} />
      <Ellie x={1650} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 18.6 ? 'angry' : 'up'} gesture={gest(at(lt, 11.6, 14.8), 'point')} autoBlink />
    </Garden>
  );
};

const ScreenSc: React.FC<P> = ({t, lt, tc, pf}) => {
  // Mango: talks at 1100, jumps to the left post top 1.6-2.6, drags the sheet across 2.8-4.2, wind 4.2-6.0 wraps him, falls 6.0-6.6
  const j = jump(lt, {t0: 1.6, dur: 1.0, from: [1100, GG], to: [SL - 10, ST - 10], h: 200});
  const drag = iv(lt, [2.8, 4.2], [0, 1]);
  const fall = iv(lt, [6.0, 6.6], [0, 1]);
  const wrapped = lt >= 5.4 && lt < 15.0;
  const sheetUp = lt >= 15.0;
  const mx = lt < 2.6 ? j.x : lt < 4.2 ? lerp(SL, SR - 60, drag) : SR - 60;
  const lumpX = lerp(SR - 60, SX, fall), lumpY = lerp(ST + 40, GG, fall);
  const wig = Math.sin(t * 14) * 6;
  const patch = iv(lt, [24.8, 25.1], [0, 1]);
  const cam = shotAt([{from: 0, ...CU.m(1100), push: 0.04}, {from: 1.6, cx: 800, cy: 600, z: 1.3}, {from: 2.8, ...{cx: 600, cy: ST + 60, z: 2.4}}, {from: 4.2, cx: 800, cy: 620, z: 1.4}, {from: 6.6, ...{cx: SX, cy: GG - 120, z: 3.2}, push: 0.05}, {from: 7.4, ...CU.z(1380)},
    {from: 9.8, ...{cx: SX, cy: GG - 120, z: 3.6}, push: 0.06}, {from: 13.2, ...CU.e(1720)}, {from: 15.0, cx: 900, cy: 620, z: 1.35}, {from: 15.6, ...CU.t(1140)}, {from: 18.0, ...{cx: SX, cy: GG - 420, z: 3.6}, push: 0.06},
    {from: 21.0, ...CU.p(1560, GG - 360), push: 0.05}, {from: 23.8, ...CU.t(1140)}, {from: 24.6, ...{cx: 800, cy: GG - 380, z: 1.9}}, {from: 26.6, ...{cx: SX, cy: GG - 410, z: 3.4}, push: 0.06}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 6.6, 7.1) ? Math.sin(t * 90) * 7 : 0}>
      {sheetUp && lt > 17.6 && <MangoJ x={SX} y={GG - 330} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 25 ? 'angry' : 'happy'} />}
      {sheetUp ? <Sheet hole={lt > 17.6} patch={patch} /> : (lt > 2.8 && <Svg><g filter={pf_()}>
        <path d={`M ${SL - 30} ${GG} L ${SL - 22} ${ST - 60} M ${SR + 30} ${GG} L ${SR + 22} ${ST - 60}`} stroke="#6A4A30" strokeWidth={26} strokeLinecap="round" />
        {!wrapped && <path d={`M ${SL} ${ST} L ${mx} ${ST} L ${mx + Math.sin(t * 9) * 40 * iv(lt, [4.2, 5.4], [0, 1])} ${ST + 300 * Math.max(drag, 0.3)} L ${SL} ${ST + 300 * Math.max(drag, 0.3)} Z`} fill="#EFE8D6" stroke={C.charcoal} strokeWidth={4} />}
      </g></Svg>)}
      {!sheetUp && lt <= 2.8 && <Svg><g filter={pf_()}><path d={`M ${SL - 30} ${GG} L ${SL - 22} ${ST - 60} M ${SR + 30} ${GG} L ${SR + 22} ${ST - 60}`} stroke="#6A4A30" strokeWidth={26} strokeLinecap="round" /></g></Svg>}
      {lt < 5.4 && <MangoJ x={mx} y={lt < 2.6 ? j.y : ST + 200} sq={lt < 2.6 ? j.squash : 0} rot={lt > 4.2 ? Math.sin(t * 9) * 12 : 0} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 4.2 ? 'worried' : 'happy'} shock={lt > 4.4 ? 1 : 0} gesture={gest(lt < 1.6, 'thumbsUp')} />}
      {wrapped && <Svg><g transform={`translate(${lumpX + (lt > 6.6 ? wig : 0)} ${lumpY})`} filter={pf_()}>
        <path d="M -70 0 Q -90 -150 -20 -220 Q 30 -250 60 -200 Q 100 -120 70 0 Z" fill="#EFE8D6" stroke={C.charcoal} strokeWidth={4} />
        <path d="M -60 -60 Q 0 -40 66 -80 M -70 -130 Q 0 -110 80 -150" stroke="#CFC6B0" strokeWidth={4} fill="none" />
        <circle cx={0} cy={-170} r={12} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} /><circle cx={30} cy={-168} r={12} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} />
        <circle cx={2} cy={-168} r={5} fill={C.charcoal} /><circle cx={32} cy={-166} r={5} fill={C.charcoal} />
      </g></Svg>}
      {at(lt, 4.2, 6.2) && <Svg>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${1300 - ((lt * 900 + i * 300) % 1400)} ${GG - 500 + i * 80} q 60 -30 120 0 t 120 0`} stroke="#FBF7EE" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />)}</Svg>}
      <Turt x={1140} t={t} tc={tc} brow={lt > 15.6 && lt < 18 ? 'worried' : lt > 6 ? 'up' : 'happy'} shock={at(lt, 6.6, 8) ? 0.6 : 0} gesture={gest(at(lt, 23.8, 25.4), 'point')} />
      <Zip x={1380} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 7 ? 'worried' : 'up'} shock={at(lt, 6.6, 9) ? 1 : 0} autoBlink />
      <Pip x={1560} y={GG - 360 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Ellie x={lt > 24.0 && lt < 26.4 ? 1100 : 1720} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 12 && lt < 15 ? 'angry' : 'up'} gesture={gest(at(lt, 24.4, 25.6), 'point')} autoBlink />
      {at(lt, 6.6, 7.2) && <Puff x={SX} y={GG} k={(lt - 6.6) / 0.6} r={60} />}
      {at(lt, 18.0, 18.6) && <Bang x={SX + 120} y={GG - 520} k={(lt - 18) / 0.6} text="BOING!" />}
    </Garden>
  );
};

const LightSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const JX = 1300;
  const out1 = at(lt, 6.6, 8.8), out2 = at(lt, 22.2, 23.6);
  const zipAway = out1 || out2;
  const run = iv(lt, [15.0, 18.6], [0, 1]);
  const back = lt >= 19.0;
  const go = (x: number) => (back ? x : lerp(x, x + 1700, run));
  const hh = hops(lt, {speed: 4.2, h: 44});
  const jarKind = lt < 8.8 ? 'empty' : lt < 15 ? 'bees' : lt < 23.6 ? 'empty' : 'flies';
  const holding = (lt >= 8.8 && lt < 15) || lt >= 23.6;
  const zx = go(1420);
  const cam = shotAt([{from: 0, cx: 900, cy: 640, z: 1.3}, {from: 0.6, ...CU.t(1140)}, {from: 2.6, ...CU.p(1520, GG - 380), push: 0.05}, {from: 5.0, ...CU.z(1420), push: 0.05}, {from: 6.6, cx: 1100, cy: 620, z: 1.2}, {from: 8.8, ...CU.z(1420)}, {from: 11.8, ...CU.e(1920)},
    {from: 13.4, ...{cx: 1330, cy: GG - 130, z: 3.4}, push: 0.06}, {from: 14.8, cx: 1200, cy: 640, z: 1.3}, {from: 16.6, cx: 2200, cy: 640, z: 1.3}, {from: 19.2, ...CU.m(1660), push: 0.06}, {from: 21.8, cx: 1100, cy: 620, z: 1.25}, {from: 23.6, ...{cx: 1330, cy: GG - 130, z: 3.2}}, {from: 24.2, ...CU.t(1140)}, {from: 27.3, ...CU.p(1520, GG - 380), push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 14.8, 15.4) ? Math.sin(t * 90) * 7 : 0}>
      <Sheet patch={1} />
      <Log x={JX - 260} />
      <Turt x={go(1140)} t={t} tc={tc} brow={lt > 14 && lt < 19 ? 'worried' : 'happy'} shock={at(lt, 14.8, 18) ? 1 : 0} />
      {!zipAway && <Zip x={zx} y={GG + (run > 0 && !back ? hh.y : 0)} scale={0.56} flip={run > 0 && !back ? false : true} running={run > 0 && !back} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 14 && lt < 21 ? 'worried' : 'happy'} shock={at(lt, 14.8, 18.6) ? 1 : 0} autoBlink />}
      {!zipAway && holding && <Jar x={zx - 150} y={GG - 20} t={t} kind={jarKind as any} open={lt > 14.8 && lt < 19} s={0.8} />}
      {out1 && <Speed x={lerp(1420, 2600, iv(lt, [6.6, 7.4], [0, 1]))} y={GG - 120} dir={1} />}
      {out2 && <Speed x={lerp(1420, 2600, iv(lt, [22.2, 23.0], [0, 1]))} y={GG - 120} dir={1} />}
      <Pip x={go(1520)} y={GG - 380 + Math.sin(t * 4) * 8} scale={0.42} flip={!(run > 0 && !back)} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 14 && lt < 21 ? 'worried' : 'happy'} autoBlink />
      <MangoJ x={go(1660)} y={GG + (run > 0 && !back ? hh.y : 0)} flip={!(run > 0 && !back)} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 14 && lt < 22 ? 'angry' : 'up'} />
      <Ellie x={go(1920)} y={GG} scale={0.5} flip={!(run > 0 && !back)} t={tc} talking={talking('ellie', t)} brow={lt > 11 && lt < 22 ? 'worried' : 'up'} autoBlink />
      {lt > 14.8 && lt < 19 && <Bees x={lerp(1420, 1420 + 1700, run) - 120} y={GG - 250} t={t} n={11} spread={lerp(40, 160, Math.min(1, (lt - 14.8) * 2))} />}
      {back && lt < 23 && <Bumps pts={[[1645, GG - 125], [1690, GG - 108], [1702, GG - 140], [1160, GG - 300]]} />}
      {lt > 23.6 && <Flies x={1520} y={GG - 440} t={t} n={lt > 26.6 ? 6 : 0} spread={90} />}
      {back && lt < 21.8 && <Svg><text x={2050} y={GG - 420} fontFamily={F} fontWeight={800} fontSize={34} fill={C.charcoal}>bzzz…</text></Svg>}
    </Garden>
  );
};

const SnackSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const PX = 1150, SNX = 250;
  const circ = lt > 8.4 && lt < 12.6;
  const ang = (lt - 8.4) * Math.PI * 3;
  const zx = circ ? PX + Math.cos(ang) * 300 : 900;
  const front = Math.sin(ang) > 0;
  const mouthX = SNX + 67, mouthY = GG - 38;
  const kernels = lt > 12.6 && lt < 17 ? Array.from({length: 26}).map((_, i) => {
    const t0 = 12.6 + i * 0.13, k = iv(lt, [t0, t0 + 1.1], [0, 1]);
    if (k <= 0) return null;
    const toSnooze = i % 3 !== 2;
    const ex = toSnooze ? mouthX : PX - 600 + ((i * 173) % 1400), ey = toSnooze ? mouthY : GG - 10;
    if (k >= 1 && toSnooze) return null;
    return <Kernel key={i} x={lerp(PX, ex, k)} y={lerp(GG - 160, ey, k) - Math.sin(k * Math.PI) * (300 + (i % 4) * 60)} s={2.2} />;
  }) : null;
  const cornLeft = lt < 12.6;
  const chew = lt > 13 && lt < 22 ? Math.abs(Math.sin(t * 9)) * 0.6 : mouthOf('snooze', t, pf);
  const cam = shotAt([{from: 0, ...CU.e(1520), push: 0.04}, {from: 2.0, ...{cx: PX, cy: GG - 140, z: 3.4}}, {from: 3.5, ...CU.z(900)}, {from: 5.2, ...CU.e(1520)}, {from: 6.8, ...CU.z(900), push: 0.06}, {from: 8.4, cx: 900, cy: 640, z: 1.3},
    {from: 10.4, ...{cx: PX, cy: 800, z: 2.4}}, {from: 12.6, cx: 750, cy: 600, z: 1.2}, {from: 14.4, ...CU.s(SNX), push: 0.05}, {from: 16.6, ...CU.p(1320, GG - 340)}, {from: 19.6, ...CU.m(1760), push: 0.05}, {from: 20.6, ...CU.s(SNX), push: 0.06}, {from: 22.0, ...CU.t(620)}, {from: 24.4, ...CU.s(SNX), push: 0.07}, {from: 27.6, cx: 900, cy: 620, z: 1.3}], lt);
  return (
    <Garden t={t} cam={cam} eve={0.25} shake={at(lt, 12.6, 13.2) ? Math.sin(t * 90) * 6 : 0}>
      <Snooze x={SNX} y={GG - 10} scale={0.5} t={tc} mouth={chew} />
      {circ && !front && <Zip x={zx} y={GG} scale={0.56} flip={Math.sin(ang) > 0} running t={tc} brow="happy" autoBlink />}
      <Pot x={PX} shake={at(lt, 11.0, 12.6) ? Math.sin(t * 60) * 8 : 0} corn={cornLeft} />
      {circ && <Svg><ellipse cx={PX} cy={GG - 60} rx={310} ry={60} fill="none" stroke="#FBF7EE" strokeWidth={8} opacity={0.6} strokeDasharray="40 30" /></Svg>}
      <Turt x={620} t={t} tc={tc} brow={lt > 13 ? 'up' : 'happy'} shock={at(lt, 12.6, 15) ? 1 : 0} />
      {(!circ || front) && <Zip x={zx} y={GG} scale={0.56} flip={circ ? Math.sin(ang) > 0 : false} running={circ} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt < 6 ? 'up' : 'happy'} autoBlink />}
      <Pip x={1320} y={GG - 340 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Ellie x={1520} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 19 ? 'worried' : 'happy'} gesture={gest(at(lt, 0.4, 2.4), 'point')} autoBlink />
      <MangoJ x={1760} y={GG} flip tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 19 ? 'worried' : 'happy'} gesture={gest(at(lt, 19.6, 21.4), 'shrug')} />
      <Svg>{kernels}</Svg>
      {lt > 15 && lt < 21 && <Svg>{[0, 1, 2, 3, 4, 5].map((i) => <Kernel key={i} x={300 + i * 260} y={GG - 8} s={1} />)}</Svg>}
      {at(lt, 12.6, 13.4) && <Bang x={PX} y={GG - 330} k={(lt - 12.6) / 0.8} text="POP!" />}
      {lt > 25 && <Svg><text x={SNX + 120} y={GG - 140 - ((t * 30) % 40)} fontFamily={F} fontWeight={800} fontSize={34} fill="#6b7a8a">z</text></Svg>}
    </Garden>
  );
};

const SeatSc: React.FC<P> = ({t, lt, tc, pf}) => {
  // Ellie: walks in front 1.4-2.6 (sits at 1000), side to 860 6.0-7.0, lies down 11.2, then everyone on her back from 22.4
  const stad = lt >= 22.4;
  const ex = lt < 2.6 ? lerp(1900, 640, iv(lt, [1.4, 2.6], [0, 1])) : lt < 6.4 ? 640 : lt < 11.2 ? lerp(640, 900, iv(lt, [6.4, 7.2], [0, 1])) : 700;
  const lying = lt >= 11.6 && lt < 22.4;
  const climb = (i: number) => iv(lt, [22.6 + i * 0.5, 23.1 + i * 0.5], [0, 1]);
  const cam = shotAt([{from: 0, cx: 1000, cy: 620, z: 1.3}, {from: 0.6, ...CU.t(1200)}, {from: 2.4, ...{cx: 760, cy: 700, z: 1.8}}, {from: 3.6, ...CU.z(1360), push: 0.05}, {from: 6.0, ...CU.e(900)}, {from: 7.2, cx: 950, cy: 620, z: 1.35}, {from: 8.8, ...CU.m(1520), push: 0.05},
    {from: 11.2, ...{cx: 900, cy: 700, z: 1.6}}, {from: 13.8, ...CU.p(1420, GG - 300), push: 0.05}, {from: 16.8, ...CU.t(1200)}, {from: 19.0, ...{cx: 720, cy: GG - 160, z: 2.6}, push: 0.05}, {from: 21.6, ...CU.t(1200), push: 0.05}, {from: 22.4, cx: 1300, cy: 620, z: 1.3}, {from: 25.0, ...{cx: EX + 20, cy: GG - 250, z: 2.3}, push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} eve={0.65}>
      <Sheet patch={1} />
      {!stad && <Svg><g filter={pf_()}><rect x={1130} y={GG - 60} width={500} height={60} rx={24} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} /></g></Svg>}
      {!stad && <>
        {lying ? <Squash x={ex} y={GG} amount={0.45}><Ellie x={ex} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 18.6 ? 'sad' : 'happy'} autoBlink /></Squash>
          : <Ellie x={ex} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 3.6 ? 'worried' : 'happy'} autoBlink />}
        {lying && lt > 12.0 && <Svg><g filter={pf_()}><path d={`M 600 ${GG - 70} C 560 ${GG - 200}, 630 ${GG - 330}, 580 ${GG - 470}`} stroke="#A9B4BE" strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M 600 ${GG - 70} C 560 ${GG - 200}, 630 ${GG - 330}, 580 ${GG - 470}`} stroke={C.charcoal} strokeWidth={3} fill="none" strokeDasharray="6 30" /></g></Svg>}
        <Turt x={1200} y={GG - 40} t={t} tc={tc} brow={lt > 16 ? 'up' : 'happy'} />
        <Zip x={1360} y={GG - 50} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 3.4 && lt < 16 ? 'angry' : 'up'} look={-1} autoBlink />
        <Pip x={1480} y={GG - 300 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
        <MangoJ x={1520} y={GG - 50} flip tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 8 && lt < 16 ? 'angry' : 'up'} />
      </>}
      {stad && <>
        <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
        <MangoJ x={lerp(1520, EX - 70, climb(0))} y={lerp(GG - 50, GG - 165, climb(0)) - Math.sin(climb(0) * Math.PI) * 120} s={0.5} flip tc={tc} brow="happy" />
        <Zip x={lerp(1360, EX + 40, climb(1))} y={lerp(GG - 50, GG - 175, climb(1)) - Math.sin(climb(1) * Math.PI) * 140} scale={0.5} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" autoBlink />
        <Turt x={lerp(1200, EX + 150, climb(2))} y={lerp(GG - 40, GG - 160, climb(2)) - Math.sin(climb(2) * Math.PI) * 100} s={lerp(0.62, 0.42, climb(2))} t={t} tc={tc} brow="happy" />
        <Pip x={1560} y={GG - 440 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} brow="happy" autoBlink />
      </>}
      {at(lt, 2.6, 3.2) && <Puff x={640} y={GG} k={(lt - 2.6) / 0.6} r={50} />}
      {at(lt, 11.6, 12.2) && <Puff x={700} y={GG} k={(lt - 11.6) / 0.6} r={60} />}
    </Garden>
  );
};

// what plays on the screen during the movie scene
const movieFilm = (lt: number, t: number): Film => lt < 2.4 ? {mode: 'title', k: 0, t} : lt < 4.0 ? {mode: 'hero', k: 0, t} : lt < 7.2 ? {mode: 'fly', k: iv(lt, [4.0, 7.2], [0, 1]), t}
  : lt < 10.6 ? {mode: 'hero', k: 0, t} : lt < 15.0 ? {mode: 'villain', k: iv(lt, [10.6, 15], [0, 1]), t} : lt < 18.8 ? {mode: 'mask', k: iv(lt, [15, 18.8], [0, 1]), t} : lt < 24 ? {mode: 'reveal', k: 0, t} : {mode: 'fight', k: 0, t};
const MovieSc: React.FC<P> = (p) => {
  const {t, lt} = p;
  const shush = lt > 37.2;
  const reveal = at(lt, 18.8, 22.4);
  const cam = shotAt([{from: 0, cx: 1150, cy: 610, z: 1.2}, {from: 1.0, ...{cx: SX, cy: SCY + 30, z: 1.55}, push: 0.04}, {from: 2.4, ...CU.p(1560, GG - 440), push: 0.05}, {from: 4.2, ...ZU()}, {from: 6.3, ...CU.p(1560, GG - 440), push: 0.06}, {from: 8.9, ...MU(), push: 0.05},
    {from: 11.0, ...{cx: SX, cy: SCY, z: 1.9}}, {from: 13.0, ...TU()}, {from: 15.0, ...{cx: SX, cy: SCY, z: 1.8}, push: 0.06}, {from: 16.6, ...CU.p(1560, GG - 440), push: 0.05}, {from: 18.8, ...{cx: SX, cy: SCY, z: 2.0}}, {from: 19.6, ...ZU(), push: 0.07},
    {from: 22.4, ...MU(), push: 0.05}, {from: 25.0, ...CU.p(1560, GG - 440)}, {from: 27.6, ...CU.e(EX - 60)}, {from: 30.4, ...CU.p(1560, GG - 440), push: 0.06}, {from: 32.6, cx: 1150, cy: 610, z: 1.25}, {from: 35.0, ...CU.p(1560, GG - 440), push: 0.05}, {from: 37.2, cx: 1200, cy: 640, z: 1.4}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 18.8, 19.3) ? Math.sin(t * 90) * 7 : 0}>
      <Log x={1300} />
      <Jar x={1300} y={GG - 70} t={t} kind="flies" />
      <Stadium {...p} brow={reveal ? 'up' : 'happy'} shock={reveal ? 1 : 0} pipBrow={lt > 30 && lt < 34 ? 'worried' : 'happy'} zipBrow={shush || at(lt, 4.2, 6) || at(lt, 8.9, 11) ? 'angry' : undefined} mangoBrow={at(lt, 8.9, 11) || at(lt, 22.4, 25) || shush ? 'angry' : undefined} ellieBrow={shush || at(lt, 27.6, 30) ? 'angry' : undefined} turtBrow={at(lt, 13, 15) || shush ? 'angry' : undefined} />
      {at(lt, 32.6, 34.2) && <><Bucket x={1610} y={GG - 380} s={0.6} /><Svg><text x={1470} y={GG - 520} fontFamily={F} fontWeight={800} fontSize={34} fill="#FBF7EE">crunch crunch</text></Svg></>}
      <Beam x={1300} y={GG - 130} k={1} />
      <Dark t={t} glow={1} gx={1650} gy={GG - 300} />
      <Sheet lit={1} film={movieFilm(lt, t)} />
    </Garden>
  );
};

const LowSc: React.FC<P> = (p) => {
  const {t, lt, tc} = p;
  const leave = iv(lt, [0.3, 4.5], [0, 1]);
  const smart = lt > 12.4;
  const cam = shotAt([{from: 0, ...{cx: 1300, cy: GG - 140, z: 3.4}, push: 0.04}, {from: 1.0, ...ZU(), push: 0.05}, {from: 4.2, cx: 1200, cy: 560, z: 1.3}, {from: 6.4, ...CU.e(EX - 60)}, {from: 9.2, ...ZU(), push: 0.06}, {from: 10.8, cx: 1150, cy: 620, z: 1.3}, {from: 12.4, ...TU()}, {from: 15.0, ...TU(), push: 0.06}, {from: 18.4, ...CU.p(1560, GG - 440), push: 0.05}, {from: 20.6, ...TU(), push: 0.07}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Log x={1300} />
      <Jar x={1300} y={GG - 70} t={t} kind="empty" open />
      <Stadium {...p} brow={smart ? 'up' : 'sad'} zipBrow={lt < 12 ? 'sad' : 'up'} turtBrow={lt > 20 ? 'happy' : smart ? 'up' : 'sad'} pipBrow={lt > 18 ? 'happy' : 'sad'} />
      {lt > 20.6 && <Svg><text x={EX + 150} y={GG - 520} fontSize={40}>💡</text></Svg>}
      <Dark t={t} a={0.66} />
      <Sheet lit={0} />
      {leave < 1 && <Flies x={lerp(1300, 1700, leave)} y={lerp(GG - 120, 200, leave)} t={t} n={8} spread={lerp(30, 140, leave)} />}
      <Svg><text x={1650} y={300} fontSize={0}>.</text></Svg>
      {lt < 4.5 && <Sweat x={EX + 60} y={GG - 420} t={t} />}
    </Garden>
  );
};

const PayoffSc: React.FC<P> = (p) => {
  const {t, lt, tc, pf} = p;
  const real = lt >= 26.4;
  const row = lt >= 27.4;
  // shadow actors behind the sheet (0-26.4): Turtel hero, Mango villain, Zip runs, Ellie giant
  const tUp = iv(lt, [1.0, 2.4], [0, 1]);
  const mIn = iv(lt, [4.4, 5.6], [0, 1]);
  const zRun = at(lt, 9.8, 13.0) ? ((lt - 9.8) % 1.0) : -1;
  const giant = lt >= 13.2 && lt < 21.4;
  const hug = lt >= 21.4;
  const lift = iv(lt, [18.6, 19.6], [0, 1]) * (lt < 21.4 ? 1 : 0);
  const cheer = lt > 24 && lt < 26.4;
  const hh = hops(lt, {speed: 3.4, h: 40});
  const film: Film = real ? {mode: 'hug', k: 0, t} : {mode: 'end', k: 0, t};
  const mx = hug ? SX + 60 : lerp(1000, 760, mIn) + (lt < 9.8 ? Math.sin(t * 8) * 6 : 0);
  const cam = shotAt(row
    ? [{from: 27.4, ...CU.z(1860), push: 0.05}, {from: 30.3, ...CU.m(2030), push: 0.06}, {from: 31.6, cx: 1450, cy: 620, z: 1.3}, {from: 33.0, ...CU.t(1660)}, {from: 36.6, ...CU.p(1500, GG - 380), push: 0.06}, {from: 40.2, cx: 1700, cy: 660, z: 1.6}, {from: 41.6, ...CU.p(1500, GG - 380), push: 0.05}]
    : [{from: 0, cx: 900, cy: 560, z: 1.3}, {from: 1.0, ...{cx: SX, cy: SCY + 30, z: 1.55}}, {from: 2.4, ...CU.p(1080, GG - 400), push: 0.05}, {from: 4.4, ...{cx: SX, cy: SCY + 30, z: 1.55}, push: 0.05}, {from: 6.6, ...{cx: SX + 120, cy: SCY + 60, z: 2.2}, push: 0.05}, {from: 8.2, ...CU.p(1080, GG - 400)},
      {from: 9.8, ...{cx: SX, cy: SCY + 30, z: 1.55}}, {from: 11.6, ...CU.p(1080, GG - 400), push: 0.05}, {from: 13.2, ...{cx: SX, cy: SCY + 30, z: 1.55}}, {from: 16.0, ...{cx: SX, cy: SCY + 30, z: 1.55}, push: 0.05}, {from: 18.6, ...{cx: SX, cy: SCY + 30, z: 1.55}}, {from: 21.4, ...{cx: SX, cy: SCY + 60, z: 2.0}, push: 0.06}, {from: 24.0, cx: 900, cy: 560, z: 1.3}, {from: 26.4, ...{cx: SX, cy: SCY + 30, z: 1.55}, push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 13.4, 13.8) || at(lt, 14.0, 14.4) ? Math.sin(t * 90) * 8 : 0}>
      <Log x={1300} />
      <Jar x={1300} y={GG - 70} t={t} kind={real ? 'flies' : 'empty'} open={!real} />
      {row ? <>
        <Pip x={1500} y={GG - 380 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 40 ? 'sad' : 'happy'} autoBlink />
        <Turt x={1660} t={t} tc={tc} brow="happy" smug={lt > 33 && lt < 36} gesture={gest(at(lt, 33, 35.6), 'thumbsUp')} />
        <Zip x={1860} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 39.8 ? 'angry' : 'up'} shock={at(lt, 27.4, 29.4) ? 1 : 0} autoBlink />
        <MangoJ x={2030} y={GG} flip tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 39.8 ? 'angry' : 'up'} shock={at(lt, 30.3, 32) ? 1 : 0} />
        <Ellie x={2300} y={GG} scale={0.5} flip t={tc} brow={lt > 39.8 ? 'angry' : 'happy'} autoBlink />
      </> : <>
        <Pip x={1080} y={GG - 400 + (cheer ? hh.y : Math.sin(t * 4) * 8)} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(lt < 24 && Math.floor(lt / 3) % 2 === 0, 'point')} autoBlink />
        {lt > 1.0 && lt < 26.4 && <Svg><circle cx={1250} cy={180} r={64} fill="#F4EBC8" /></Svg>}
      </>}
      {real && <Beam x={1300} y={GG - 130} k={1} />}
      <Dark t={t} a={0.7} glow={1} gx={real ? 1800 : SX} gy={real ? GG - 300 : SCY} />
      <Sheet lit={1} film={film} />
      {!real && <>
        <Shadow>
          {mIn > 0 && !giant && <MangoJ x={mx} y={GG - 80 + (lt < 9.8 ? hh.y * 0.5 : 0)} flip tc={tc} />}
          {zRun >= 0 && <Zip x={lerp(SL - 100, SR + 100, zRun)} y={GG - 80} scale={0.6} running t={tc} />}
          {giant && <Ellie x={SX + 90} y={GG - 60} scale={0.85} flip t={tc} gesture={gest(lt > 18.6, 'point')} />}
        </Shadow>
        <Svg><g opacity={0.85} clipPath="url(#sheetclip)">
          <HeroFig x={hug ? SX - 40 : 430} y={GG - 80 + (1 - tUp) * 300 - lift * 160} s={1.1} mask arm={hug ? 0 : 1} />
          {mIn > 0 && !giant && <path d={`M ${mx - 34} ${GG - 178} l -16 -52 l 38 34 Z M ${mx + 18} ${GG - 184} l 8 -54 l 24 42 Z`} fill="#111" />}
        </g></Svg>
      </>}
      {cheer && <Svg>{[0, 1, 2, 3, 4].map((i) => <text key={i} x={SL + 60 + i * 130} y={ST - 40 - (i % 2) * 30} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">✦</text>)}</Svg>}
    </Garden>
  );
};

const ButtonSc: React.FC<P> = (p) => {
  const {t, lt, tc, pf} = p;
  const film: Film = lt < 1.4 ? {mode: 'credits', k: lt / 1.4, t} : lt < 4.4 ? {mode: 'after', k: 0, t} : {mode: 'king', k: iv(lt, [4.4, 12], [0, 1]), t, mouth: mouthOf('king', t, pf)};
  const panic = lt > 7.4 && lt < 12.4;
  const cam = shotAt([{from: 0, ...ZU(), push: 0.05}, {from: 1.4, ...{cx: SX, cy: SCY, z: 1.9}}, {from: 3.0, cx: 1150, cy: 610, z: 1.25}, {from: 4.6, ...{cx: SX, cy: SCY + 20, z: 2.3}, push: 0.06}, {from: 7.6, ...MU(), push: 0.08}, {from: 8.6, cx: 1250, cy: 620, z: 1.3},
    {from: 9.6, ...{cx: SX, cy: SCY + 20, z: 2.4}, push: 0.05}, {from: 12.4, ...CU.s(2150), push: 0.06}, {from: 15.4, cx: 1350, cy: 640, z: 1.35}, {from: 16.6, ...TU(), push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} shake={panic && lt < 8.2 ? Math.sin(t * 90) * 6 : 0}>
      <Log x={1300} />
      <Jar x={1300} y={GG - 70} t={t} kind="flies" />
      <Stadium {...p} brow={panic ? 'worried' : lt > 15 ? 'angry' : 'up'} shock={panic ? 1 : 0} />
      <Snooze x={2150} y={GG - 10} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} awake={lt > 12.4 ? 1 : 0} brow={lt > 12.4 ? 'up' : undefined} />
      <Beam x={1300} y={GG - 130} k={1} />
      <Dark t={t} glow={1} gx={1650} gy={GG - 300} />
      <Sheet lit={1} film={film} />
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="New Friend: Hugo the Hippo 🦛" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, plan: PlanSc, screen: ScreenSc, light: LightSc, snacks: SnackSc, seats: SeatSc, movie: MovieSc, low: LowSc, payoff: PayoffSc, button: ButtonSc, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 64}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const MovieEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 && sc.id !== 'end' ? iv(lt, [0, 0.25], [0.35, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && lt < 2.2 && <Tag text="Movie night with Pip… 🍿" lt={lt} t0={0.05} />}
      {sc.id === 'snacks' && lt > 12.6 && lt < 15.4 && <Tag text="Jungle popcorn 🍿" lt={lt} t0={12.6} size={56} />}
      {sc.id === 'button' && lt > 15.4 && <Tag text="Tag a friend who talks during movies 🍿😂" lt={lt} t0={15.4} size={50} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const MovieEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 1210, cy: GG - 185, z: 2.35}}>
        <Sheet lit={1} film={{mode: 'hero', k: 0.35, t}} />
        <Svg><g filter={pf_()}>
          <rect x={840} y={GG - 70} width={720} height={70} rx={30} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} />
          <ellipse cx={1560} cy={GG - 35} rx={18} ry={33} fill="#C9A070" stroke={C.charcoal} strokeWidth={3} />
        </g></Svg>
        <Jar x={895} y={GG - 70} t={t} kind="flies" s={0.8} />
        <Zip x={1025} y={GG - 60} scale={0.72} t={t} brow="angry" shock={1} look={1} />
        <Pip x={1330} y={GG - 68} scale={0.54} flip t={t} mouth={0.9} brow="happy" />
        <Bucket x={1445} y={GG - 78} s={0.85} />
        <Dark t={t} a={0.48} glow={1} gx={1200} gy={GG - 190} moon />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 40}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 122, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>SHHH!!</span></div>
      <div style={{position: 'absolute', right: 60, bottom: 50}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 68, padding: '6px 30px', transform: 'rotate(2deg)'}}>MOVIE NIGHT 🍿</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
