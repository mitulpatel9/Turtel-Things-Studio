// Thu 17 Dec main episode (5:00, 1920x1080): "Jungle Heroes vs the Mosquito King". Pairs with the Short "POV: The Villain's Plan Is Tiny".
// A tiny villain announces a tiny plan (bite everyone at the Big Picnic). Every hero power fails against something so small.
// Fact payoff: mosquitoes follow the air we breathe out, so big-breather Snooze becomes the bait. Button: only GIRL mosquitoes bite.
// Places: night garden, Squad HQ (morning), the search field, the picnic (evening), the night trap, the swamp (morning).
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
import {hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, Zs, Cake, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden} from '../ants/AntEpisode';
import {Cape} from '../power/PowerEpisode';
import {Blur} from '../heroes/HeroesEpisode';
import {JumpTree, BushT, MangoJ, setBoil as setTrainBoil} from '../training/TrainingEpisode';
import tl from './tl.json';

const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setTrainBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= THE MOSQUITO KING (and Queen) =======================
export const MosqG: React.FC<{x: number; y: number; s?: number; t: number; mouth?: number; queen?: boolean; flip?: boolean; shock?: number; bent?: boolean; angry?: boolean}> = ({x, y, s = 1, t, mouth = 0, queen, flip, shock = 0, bent, angry}) => {
  const fl = Math.abs(Math.sin(t * 2 * Math.PI * 9));
  const body = queen ? '#7C6A78' : '#6F6A73';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={-8} cy={-34} rx={15} ry={30 * (0.55 + 0.45 * fl)} fill="#DCEBF5" opacity={0.8} stroke={C.charcoal} strokeWidth={2} transform="rotate(-28 -8 -10)" />
      <ellipse cx={4} cy={-34} rx={13} ry={26 * (0.55 + 0.45 * fl)} fill="#E8F2F8" opacity={0.8} stroke={C.charcoal} strokeWidth={2} transform="rotate(18 4 -10)" />
      {!queen && <path d="M -2 -10 Q -26 -2 -40 20 L -12 12 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={2} />}
      {[-14, -2, 10].map((lx, i) => <path key={i} d={`M ${lx} 6 L ${lx - 10 + i * 6} 26 L ${lx - 16 + i * 8} 40`} stroke={C.charcoal} strokeWidth={2.5} fill="none" strokeLinecap="round" />)}
      <ellipse cx={-34} cy={6} rx={27} ry={11} fill={body} stroke={C.charcoal} strokeWidth={2.5} transform="rotate(14 -34 6)" />
      {[-46, -36, -26].map((sx, i) => <path key={i} d={`M ${sx} ${-1 + i * 2} l 3 15`} stroke="#B9B2BC" strokeWidth={3} />)}
      <circle cx={0} cy={0} r={14} fill="#5A5560" stroke={C.charcoal} strokeWidth={2.5} />
      <circle cx={20} cy={-8} r={15} fill="#857F8B" stroke={C.charcoal} strokeWidth={2.5} />
      <path d={bent ? 'M 32 -2 L 42 4 L 40 14' : 'M 32 -2 L 60 10'} stroke="#3A3540" strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={24} cy={-12} r={8.5} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} />
      <circle cx={25.5 + (shock ? 0 : 1.5)} cy={-12} r={shock ? 2.2 : 3.8} fill={C.charcoal} />
      {angry && <path d="M 16 -23 L 31 -18" stroke={C.charcoal} strokeWidth={3} strokeLinecap="round" />}
      {queen && <path d="M 18 -21 l -3 -5 M 23 -22 l -1 -6 M 28 -21 l 1 -6" stroke={C.charcoal} strokeWidth={1.8} />}
      <ellipse cx={30} cy={0} rx={3.6} ry={1 + mouth * 3.6} fill="#3A1F1F" />
      {!queen ? <path d="M 9 -20 L 10 -33 L 15 -25 L 20 -36 L 25 -25 L 30 -33 L 31 -20 Z" fill={C.mustard} stroke={C.charcoal} strokeWidth={2} />
        : <><path d="M 4 -20 l -12 -8 l 0 14 Z M 4 -20 l 12 -9 l 1 14 Z" fill="#E77FA6" stroke={C.charcoal} strokeWidth={2} /><circle cx={4} cy={-20} r={4} fill="#C95684" stroke={C.charcoal} strokeWidth={1.5} /></>}
    </g>
  );
};
export const Mosq: React.FC<React.ComponentProps<typeof MosqG>> = (p) => <Svg><g filter={pf_()}><MosqG {...p} /></g></Svg>;

// flight path [time, x, y] with a buzzy wobble
export const fly = (lt: number, pts: [number, number, number][], wob = 1) => {
  let x = pts[0][1], y = pts[0][2];
  for (let i = 0; i < pts.length; i++) {
    const [t0, x0, y0] = pts[i];
    if (lt >= t0) { x = x0; y = y0; const n = pts[i + 1]; if (n && lt < n[0]) { const k = (lt - t0) / (n[0] - t0), e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); x = lerp(x0, n[1], e); y = lerp(y0, n[2], e); } }
  }
  return {x: x + Math.sin(lt * 7.3) * 14 * wob, y: y + Math.sin(lt * 11.1) * 9 * wob, dir: Math.cos(lt * 7.3)};
};

// ======================= PROPS =======================
const Night: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, rgba(14,20,58,0.66) 0%, rgba(24,34,80,0.52) 60%, rgba(10,16,40,0.6) 100%)'}} />
    <Svg><g><circle cx={1650} cy={170} r={70} fill="#F4EBC8" opacity={0.95} /><circle cx={1680} cy={150} r={64} fill="rgba(20,28,70,0.5)" />
      {Array.from({length: 14}).map((_, i) => { const x = (i * 263) % 2200 - 100, y = GG - 120 - ((i * 151) % 520); const on = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i)); return <circle key={i} cx={x + Math.sin(t * 0.7 + i) * 20} cy={y + Math.cos(t * 0.9 + i) * 14} r={6} fill="#F7E58A" opacity={on} />; })}
    </g></Svg>
  </>
);
const Bumps: React.FC<{pts: [number, number][]; k?: number}> = ({pts, k = 1}) => k <= 0 ? null : <Svg><g opacity={Math.min(1, k)}>{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#E88A8A" stroke="#B85A5A" strokeWidth={2} />)}</g></Svg>;
const Sign: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
  <Svg><g filter={pf_()}><path d={`M ${x - 360} ${y} L ${x + 360} ${y} L ${x + 330} ${y + 90} L ${x - 330} ${y + 90} Z`} fill={C.mustard} stroke={C.charcoal} strokeWidth={4} />
    <path d={`M ${x - 330} ${y} L ${x - 330} ${GG} M ${x + 330} ${y} L ${x + 330} ${GG}`} stroke="#6A4A30" strokeWidth={12} />
    <text x={x} y={y + 64} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill={C.charcoal}>{text}</text></g></Svg>
);
const Pebble: React.FC<{x: number}> = ({x}) => <Svg><g filter={pf_()}><ellipse cx={x} cy={GG - 6} rx={46} ry={22} fill="#A59C8E" stroke={C.charcoal} strokeWidth={3} /></g></Svg>;
const Banana: React.FC<{x: number; y: number; rot: number; s?: number}> = ({x, y, rot, s = 1}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}><path d="M -50 -10 Q 0 40 50 -10 Q 0 18 -50 -10 Z" fill="#F2CB3A" stroke={C.charcoal} strokeWidth={3} /><path d="M 50 -10 l 8 -6" stroke="#6A4A30" strokeWidth={6} strokeLinecap="round" /></g></Svg>
);
const Picnic: React.FC<{x: number; crumbs?: boolean}> = ({x, crumbs}) => (
  <>
    <Svg><g filter={pf_()}>
      <path d={`M ${x - 330} ${GG + 30} L ${x + 330} ${GG + 30} L ${x + 260} ${GG - 40} L ${x - 260} ${GG - 40} Z`} fill="#E5E0D2" stroke={C.charcoal} strokeWidth={3} />
      {[-200, -100, 0, 100, 200].map((d, i) => <path key={i} d={`M ${x + d - 20} ${GG - 40} L ${x + d * 1.25 - 26} ${GG + 30}`} stroke={C.brick} strokeWidth={22} opacity={0.75} />)}
      <rect x={x + 150} y={GG - 120} width={110} height={90} rx={10} fill="#B07A45" stroke={C.charcoal} strokeWidth={3} /><path d={`M ${x + 160} ${GG - 120} Q ${x + 205} ${GG - 190} ${x + 250} ${GG - 120}`} stroke="#8A6040" strokeWidth={8} fill="none" />
      <path d={`M ${x - 230} ${GG - 20} A 50 50 0 0 1 ${x - 130} ${GG - 20} Z`} fill="#E86A5A" stroke={C.charcoal} strokeWidth={3} /><path d={`M ${x - 222} ${GG - 22} A 42 42 0 0 1 ${x - 138} ${GG - 22}`} stroke="#6FAE5E" strokeWidth={7} fill="none" />
    </g></Svg>
    {crumbs ? <Svg>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x - 40 + i * 18} cy={GG - 10 - (i % 2) * 6} r={5} fill="#E8C98A" />)}</Svg> : <Cake x={x} y={GG - 30} s={0.6} />}
  </>
);
const Net: React.FC<{cx: number; cy: number; rx: number; ry: number; k: number}> = ({cx, cy, rx, ry, k}) => k <= 0 ? null : (
  <Svg><defs><clipPath id={`netc${Math.round(cx)}`}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath></defs>
    <g clipPath={`url(#netc${Math.round(cx)})`} opacity={Math.min(1, k)}>{Array.from({length: 40}).map((_, i) => <path key={i} d={`M ${cx - rx + i * 60 - 600} ${cy - ry} l 600 ${ry * 2} M ${cx - rx + i * 60} ${cy - ry} l -600 ${ry * 2}`} stroke="#EDE3C8" strokeWidth={4} />)}</g>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#EDE3C8" strokeWidth={8} opacity={Math.min(1, k)} /></Svg>
);
const Coconut: React.FC<{x: number; y: number; s?: number; wob?: number}> = ({x, y, s = 1, wob = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${wob}) scale(${s})`} filter={pf_()}><path d="M -70 0 A 70 70 0 0 1 70 0 Z" fill="#7A5232" stroke={C.charcoal} strokeWidth={4} />{[-40, -10, 20, 45].map((d, i) => <path key={i} d={`M ${d} -${50 - Math.abs(d) / 3} l 10 14`} stroke="#5A3A22" strokeWidth={4} />)}<rect x={-74} y={-4} width={148} height={10} rx={5} fill="#E9DCC0" stroke={C.charcoal} strokeWidth={2} /></g></Svg>
);
const Pond: React.FC<{x: number}> = ({x}) => (
  <Svg><g filter={pf_()}><ellipse cx={x} cy={GG + 30} rx={560} ry={70} fill="#5E8FA8" stroke={C.charcoal} strokeWidth={3} />
    {[-380, -150, 120, 330].map((d, i) => <ellipse key={i} cx={x + d} cy={GG + 30 + (i % 2) * 14} rx={46} ry={14} fill="#6FAE5E" stroke={C.charcoal} strokeWidth={2} />)}
    {[-640, -600, 600, 640, 680].map((d, i) => <path key={i} d={`M ${x + d} ${GG + 30} Q ${x + d + 10} ${GG - 140} ${x + d + (i % 2 ? 26 : -18)} ${GG - 220 - i * 10}`} stroke="#4E8A60" strokeWidth={9} fill="none" />)}
  </g></Svg>
);
const Breath: React.FC<{x: number; y: number; t: number; big?: number}> = ({x, y, t, big = 0}) => {
  const k = (t * 0.55) % 1;
  return <Svg><g opacity={0.6 * (1 - k)}><circle cx={x + 40 + k * 120} cy={y - 20 - k * 60} r={18 + k * 40 + big * 60} fill="#E9F0F5" stroke="#B8C7D3" strokeWidth={2} /></g></Svg>;
};
const Spray: React.FC<{x0: number; y0: number; x1: number; y1: number; lt: number}> = ({x0, y0, x1, y1, lt}) => (
  <Svg>{[0, 1, 2, 3, 4, 5].map((i) => { const k = (lt * 2.2 + i / 6) % 1; return <circle key={i} cx={lerp(x0, x1, k)} cy={lerp(y0, y1, k) - Math.sin(k * Math.PI) * 120} r={22 - k * 6} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />; })}</Svg>
);
const Drips: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <Svg>{[0, 1, 2, 3].map((i) => { const k = (t * 1.4 + i / 4) % 1; return <ellipse key={i} cx={x - 60 + i * 40} cy={y + k * 140} rx={7} ry={11} fill="#9CC3D5" opacity={1 - k} />; })}</Svg>;
const Slap: React.FC<{x: number; y: number; lt: number; t0: number}> = ({x, y, lt, t0}) => at(lt, t0, t0 + 0.8) ? <Bang x={x} y={y} k={(lt - t0) / 0.8} text="SLAP!" /> : null;

const Turt: React.FC<{x: number; t: number; tc: number; brow?: any; smug?: boolean; shock?: number; gesture?: any; blink?: boolean; talk?: boolean}> = ({x, t, tc, brow = 'up', smug, shock, gesture, blink, talk = true}) => (
  <><Cape x={x} y={GG} s={0.99} t={t} /><TurtelFront x={x} y={GG} scale={0.62} t={tc} viseme={talk ? visemeAt(words, 'turtel', t) : undefined} brow={brow} smug={smug} shock={shock} gesture={gesture} blink={blink} autoBlink={!blink} /></>
);

// ======================= SCENES =======================
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const k = fly(lt, [[0, 1250, GG - 300], [0.6, 1040, GG - 280], [1.1, 1160, GG - 250], [1.4, 1300, GG - 380], [5.0, 1250, GG - 420]]);
  const awake = lt > 1.2;
  const cam = shotAt([{from: 0, cx: 1120, cy: GG - 260, z: 3.4, push: 0.05}, {from: 1.2, cx: 1100, cy: GG - 300, z: 3.8}, {from: 1.8, cx: 1000, cy: 800, z: 2.6}, {from: 4.0, cx: 820, cy: 820, z: 3.4, push: 0.05}, {from: 5.6, cx: 1250, cy: GG - 420, z: 5.0, push: 0.06}, {from: 8.9, cx: 1000, cy: 640, z: 1.3}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Turt x={450} t={t} tc={tc} blink={lt < 8.9} brow={lt > 8.9 ? 'worried' : 'up'} talk={false} />
      <Zip x={800} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} blink={lt < 3.9} brow={lt > 3.9 ? 'angry' : 'up'} />
      <MangoJ x={1100} y={GG} tc={tc} mouth={mouthOf('mango', t, pf)} brow={awake ? 'angry' : 'happy'} shock={at(lt, 1.2, 2.4) ? 1 : 0} gesture={gest(at(lt, 1.2, 2.2), 'facepalm')} />
      <Ellie x={1500} y={GG} scale={0.5} flip t={tc} brow="worried" blink={lt < 8.9} />
      {lt < 8.9 && <Zs x={1540} y={GG - 380} t={t} s={0.8} />}
      {!awake && <Zs x={1150} y={GG - 300} t={t} s={0.6} />}
      <Mosq x={k.x} y={k.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip={k.dir < 0 && lt < 5} />
      <Slap x={1100} y={GG - 420} lt={lt} t0={1.2} />
      <Night t={t} />
    </Garden>
  );
};

const KX = 820;
const HQ: React.FC<P> = ({t, lt, tc, pf}) => {
  const kingIn = lt > 7.4;
  const down = lt > 9.8;
  const cam = shotAt([{from: 0, cx: 1000, cy: 600, z: 1.2}, {from: 0.8, cx: 450, cy: 760, z: 3.0, push: 0.05}, {from: 4.2, cx: 700, cy: GG - 300, z: 3.2}, {from: 6.4, cx: 1000, cy: 640, z: 1.4},
    {from: 7.6, cx: KX, cy: GG - 50, z: 5.0, push: 0.05}, {from: 9.8, cx: 950, cy: 760, z: 2.0}, {from: 11.0, cx: KX, cy: GG - 60, z: 5.6, push: 0.08}, {from: 14.0, cx: 950, cy: 700, z: 1.8},
    {from: 16.6, cx: 1000, cy: 790, z: 3.2, push: 0.05}, {from: 18.6, cx: 950, cy: 700, z: 1.8}, {from: 20.2, cx: KX, cy: GG - 60, z: 6.0, push: 0.08}, {from: 23.8, cx: 1600, cy: 700, z: 2.8, push: 0.05}, {from: 27.0, cx: 1250, cy: 800, z: 3.4, push: 0.06}, {from: 29.0, cx: 1000, cy: 620, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Sign x={1000} y={GG - 560} text="JUNGLE SQUAD HQ" />
      <Turt x={450} t={t} tc={tc} brow={lt > 16 ? 'angry' : 'up'} />
      <Pip x={700} y={GG - 300 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" lookY={down ? 1 : 0} autoBlink />
      <Blur x={1000} y={GG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow={at(lt, 16, 19) ? 'angry' : 'up'} />
      <MangoJ x={1250} y={GG} tc={tc} flip mouth={mouthOf('mango', t, pf)} brow="sad" />
      <Ellie x={1600} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="up" lookY={down ? 1 : 0} autoBlink />
      <Bumps pts={[[990, GG - 250], [1270, GG - 230], [1238, GG - 280], [1560, GG - 300]]} />
      {at(lt, 26.6, 30) && <Sweat x={1300} y={GG - 330} t={t} />}
      <Pebble x={KX} />
      {kingIn && <Mosq x={KX} y={GG - 66} s={0.7} t={tc} mouth={mouthOf('king', t, pf)} angry={lt > 20} />}
      {at(lt, 7.4, 8.2) && <Puff x={KX} y={GG - 40} k={(lt - 7.4) / 0.8} r={30} />}
    </Garden>
  );
};

const Search: React.FC<P> = ({t, lt, tc, pf}) => {
  // Blur zooms left/right 4.4-12.4 while the King naps on a leaf next to Turtel
  const run = lt > 4.4 && lt < 12.4;
  const seg = Math.floor((lt - 4.4) / 1.6), kk = ((lt - 4.4) % 1.6) / 1.6;
  const zx = !run ? 800 : seg % 2 === 0 ? lerp(-300, 2300, kk) : lerp(2300, -300, kk);
  const nose = lt > 15.8;
  const k = lt < 15.4 ? {x: 600, y: GG - 360, dir: 1} : lt < 23 ? {x: 872, y: GG - 66, dir: 1} : fly(lt, [[23, 872, GG - 66], [24, 900, GG - 380], [28.0, 1240, GG - 330], [30.6, 1260, GG - 320], [32.4, 1300, GG - 620]]);
  const pipUp = iv(lt, [31.0, 33.0], [0, 1]);
  const hh = hops(lt, {speed: 4, h: 50});
  const panic = at(lt, 19.2, 22.6);
  const cam = shotAt([{from: 0, cx: 600, cy: 760, z: 2.8, push: 0.04}, {from: 3.6, cx: 850, cy: 790, z: 3.0}, {from: 4.4, cx: 1100, cy: 600, z: 1.2}, {from: 7.6, cx: 610, cy: GG - 360, z: 4.4, push: 0.05}, {from: 10.8, cx: 1100, cy: 600, z: 1.2},
    {from: 12.6, cx: 760, cy: 790, z: 2.8}, {from: 15.6, cx: 850, cy: GG - 100, z: 4.0, push: 0.06}, {from: 19.2, cx: 900, cy: 700, z: 2.0}, {from: 23.2, cx: 1300, cy: GG - 300, z: 3.6, push: 0.05}, {from: 27.4, cx: 1250, cy: GG - 330, z: 3.0}, {from: 30.6, cx: 1300, cy: 560, z: 1.6}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Svg><g filter={pf_()}><path d={`M 560 ${GG} Q 590 ${GG - 200} 600 ${GG - 330}`} stroke="#4E8A60" strokeWidth={8} fill="none" /><ellipse cx={600} cy={GG - 335} rx={60} ry={18} fill="#6FAE5E" stroke={C.charcoal} strokeWidth={2.5} /></g></Svg>
      <Turt x={420} t={t} tc={tc} brow={lt > 16 ? 'worried' : 'up'} />
      <Blur x={zx + (panic ? Math.sin(lt * 9) * 120 : 0)} y={GG + (panic ? hh.y : 0)} t={t} tc={tc} flip={run ? seg % 2 === 1 : false} running={run || panic} trail={run ? (seg % 2 === 0 ? 1 : -1) : 0} mouth={mouthOf('zip', t, pf)} brow={nose ? 'worried' : 'happy'} shock={nose ? 1 : 0} />
      {run && <Speed x={zx} y={GG - 150} dir={seg % 2 === 0 ? 1 : -1} s={1} />}
      <Pip x={1300} y={GG - 320 - pipUp * 600 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 30 ? 'worried' : 'happy'} autoBlink />
      <MangoJ x={1650} y={GG} tc={tc} flip brow="up" />
      <Ellie x={1950} y={GG} scale={0.5} flip t={tc} brow="up" autoBlink />
      {(lt < 4.4 || lt > 12.4) && <Mosq x={k.x} y={k.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip={lt > 28} />}
      {run && <Mosq x={600} y={GG - 360} s={0.6} t={tc} />}
      {run && at(lt, 7.6, 10.8) && <Zs x={640} y={GG - 420} t={t} s={0.4} />}
    </Garden>
  );
};

const Bananas: React.FC<P> = ({t, lt, tc, pf}) => {
  const MX = 700, KX2 = 1300, KY = GG - 360;
  // banana: out 3.0-4.8 (past the King), away, back 11.0-13.0 into Mango's head
  const bOut = iv(lt, [3.0, 4.8], [0, 1]), bBack = iv(lt, [11.0, 13.0], [0, 1]);
  const bx = lt < 11 ? lerp(MX + 80, 2300, bOut) : lerp(2300, MX + 20, bBack);
  const by = lt < 11 ? KY - Math.sin(bOut * Math.PI) * 60 : GG - 420 + Math.sin(bBack * Math.PI) * -160 + bBack * 100;
  const showB = (lt > 3.0 && lt < 4.8) || (lt > 11.0 && lt < 13.0);
  const k = fly(lt, [[0, KX2, KY], [4.3, KX2, KY], [4.6, KX2, KY - 140], [5.4, KX2, KY - 120], [22.4, KX2, KY - 60], [23.0, KX2 + 40, KY - 260], [26, KX2 + 40, KY - 240]]);
  const wet = lt > 23.6;
  const cam = shotAt([{from: 0, cx: MX, cy: 800, z: 3.0, push: 0.05}, {from: 2.6, cx: 1000, cy: 620, z: 1.3}, {from: 4.4, cx: KX2, cy: KY - 80, z: 4.0, push: 0.05}, {from: 6.4, cx: MX + 40, cy: 790, z: 3.2},
    {from: 11.0, cx: 1000, cy: 640, z: 1.4}, {from: 13.0, cx: MX, cy: 800, z: 3.4, push: 0.07}, {from: 15.6, cx: MX + 20, cy: 820, z: 3.2}, {from: 18.0, cx: 1100, cy: 620, z: 1.3},
    {from: 19.6, cx: 1800, cy: 740, z: 2.8, push: 0.05}, {from: 22.8, cx: 1550, cy: 680, z: 1.6}, {from: 24.6, cx: 1350, cy: 850, z: 3.2, push: 0.06}, {from: 28.0, cx: KX2 + 40, cy: KY - 240, z: 4.0, push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 13.0, 13.5) ? Math.sin(t * 90) * 7 : 0}>
      <Turt x={350} t={t} tc={tc} brow="worried" talk={false} />
      <MangoJ x={MX} y={GG} sq={at(lt, 13, 13.4) ? 0.3 : 0} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 13 ? 'sad' : 'happy'} gesture={gest(at(lt, 0.6, 3.0), 'point')} />
      {lt > 13.0 && lt < 20 && <Stars x={MX + 20} y={GG - 250} t={t} />}
      <Blur x={1350} y={GG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow={wet ? 'angry' : 'up'} shock={at(lt, 23.6, 25.6) ? 1 : 0} />
      {wet && <Drips x={1350} y={GG - 280} t={t} />}
      <Ellie x={1800} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 24 ? 'worried' : 'up'} gesture={gest(at(lt, 21.6, 24), 'point')} autoBlink />
      {at(lt, 22.6, 24.4) && <Spray x0={1640} y0={GG - 260} x1={1350} y1={GG - 260} lt={lt} />}
      <Pip x={1000} y={GG - 520 + Math.sin(t * 4) * 8} scale={0.4} t={t} flap={1} brow="up" autoBlink />
      {showB && <Banana x={bx} y={by} rot={lt * 900} />}
      {lt < 3.0 && <Banana x={MX + 90} y={GG - 230} rot={-30} s={0.8} />}
      <Mosq x={k.x} y={k.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip />
      {lt > 27.8 && <Svg><text x={KX2 + 90} y={KY - 300} fontFamily={F} fontWeight={800} fontSize={34} fill={C.charcoal}>hee hee!</text></Svg>}
    </Garden>
  );
};

const Clap: React.FC<P> = ({t, lt, tc, pf}) => {
  const TX = 500, ZX = 950;
  const k = lt < 11.4 ? {x: ZX + 60, y: GG - 420, dir: 1} : fly(lt, [[11.4, ZX + 60, GG - 420], [12.4, TX + 70, GG - 260], [15.0, TX + 70, GG - 250], [18.6, TX + 70, GG - 250], [19.4, TX + 60, GG - 200], [20.0, TX + 70, GG - 250]], lt > 15 ? 0.3 : 1);
  const cam = shotAt([{from: 0, cx: ZX, cy: 840, z: 3.0, push: 0.05}, {from: 2.4, cx: ZX, cy: 850, z: 3.4}, {from: 4.4, cx: ZX, cy: 840, z: 3.2}, {from: 8.0, cx: 1250, cy: GG - 300, z: 3.0}, {from: 10.6, cx: ZX, cy: 850, z: 3.4, push: 0.05},
    {from: 11.8, cx: TX + 40, cy: GG - 260, z: 4.4}, {from: 15.0, cx: TX + 70, cy: GG - 230, z: 5.5, push: 0.06}, {from: 19.4, cx: TX + 70, cy: GG - 230, z: 6.0}, {from: 20.6, cx: TX + 70, cy: GG - 240, z: 5.0}, {from: 23.4, cx: 800, cy: 640, z: 1.4}, {from: 25.0, cx: TX, cy: 760, z: 3.0, push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 3.0, 3.5) || at(lt, 19.4, 19.9) ? Math.sin(t * 90) * 7 : 0}>
      <Turt x={TX} t={t} tc={tc} brow={lt > 19.4 ? 'happy' : 'up'} smug={lt > 25} shock={at(lt, 12, 15) ? 0.5 : 0} />
      <Blur x={ZX} y={GG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow={lt > 10.6 ? 'worried' : 'happy'} shock={at(lt, 10.6, 12) ? 1 : 0} gesture={gest(at(lt, 10.6, 12.4), 'shrug')} />
      {at(lt, 2.4, 3.0) && <Speed x={ZX + 60} y={GG - 300} dir={1} s={0.8} />}
      {at(lt, 3.0, 3.9) && <Bang x={ZX + 60} y={GG - 260} k={(lt - 3.0) / 0.9} text="CLAP!" />}
      <Pip x={1250} y={GG - 300 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <MangoJ x={1550} y={GG} tc={tc} flip brow="up" />
      <Ellie x={1850} y={GG} scale={0.5} flip t={tc} brow="up" autoBlink />
      {lt > 11.4 && <Mosq x={k.x} y={k.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip bent={lt > 19.4} shock={at(lt, 19.4, 21) ? 1 : 0} angry={lt > 20} />}
      {at(lt, 19.4, 20.2) && <Bang x={TX + 70} y={GG - 340} k={(lt - 19.4) / 0.8} text="TINK!" />}
      {lt > 19.6 && lt < 24 && <Stars x={TX + 60} y={GG - 300} t={t} />}
    </Garden>
  );
};

const NetSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const CX = 1100;
  const runK = iv(lt, [9.6, 14.2], [0, 1]);
  const ang = runK * Math.PI * 4;
  const zrun = lt > 9.6 && lt < 14.2;
  const zx = zrun ? CX + Math.cos(ang) * 620 : lt < 9.6 ? 1650 : 1750;
  const front = Math.sin(ang) > 0;
  const wrap = iv(lt, [10.4, 14.2], [0, 1]);
  const k = lt < 18 ? {x: 1900, y: GG - 640, dir: 1} : fly(lt, [[18.0, 1900, GG - 640], [19.0, 1250, GG - 420], [20.0, 1050, GG - 300], [21.0, 900, GG - 380], [22.0, 1150, GG - 500], [24, 1400, GG - 700]]);
  const cam = shotAt([{from: 0, cx: 800, cy: 760, z: 3.0, push: 0.05}, {from: 4.0, cx: 1400, cy: 700, z: 2.6}, {from: 7.2, cx: 1650, cy: 790, z: 3.0}, {from: 9.6, cx: CX, cy: 620, z: 1.3}, {from: 12.0, cx: CX, cy: 700, z: 1.8},
    {from: 14.2, cx: CX, cy: 680, z: 1.6}, {from: 15.4, cx: 950, cy: 860, z: 2.6, push: 0.05}, {from: 18.4, cx: CX, cy: GG - 380, z: 2.6}, {from: 21.6, cx: CX, cy: 620, z: 1.4}, {from: 23.6, cx: 1180, cy: GG - 270, z: 4.0, push: 0.06}], lt);
  const Z = <Blur x={zx} y={GG} t={t} tc={tc} flip={zrun ? Math.sin(ang) < 0 : true} running={zrun} trail={zrun ? 1 : 0} mouth={mouthOf('zip', t, pf)} brow={lt > 15 ? 'worried' : 'happy'} />;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 14.2, 14.7) ? Math.sin(t * 90) * 7 : 0}>
      <Picnic x={CX} />
      {zrun && !front && Z}
      <Turt x={800} t={t} tc={tc} brow={wrap > 0.9 ? 'worried' : 'up'} />
      <MangoJ x={1000} y={GG} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 15 ? 'angry' : 'up'} />
      <Pip x={1180} y={GG - 250 + (wrap > 0.9 ? 0 : Math.sin(t * 4) * 8)} scale={0.42} flip t={t} flap={wrap > 0.9 ? 0 : 1} mouth={lt > 23.6 ? 0 : mouthOf('pip', t, pf)} brow={lt > 23 ? 'worried' : 'up'} autoBlink />
      {lt > 23.6 && <Svg><path d={`M 1130 ${GG - 270} l 80 20 M 1135 ${GG - 250} l 80 -14`} stroke="#EDE3C8" strokeWidth={6} /></Svg>}
      <Ellie x={1400} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 15 ? 'worried' : 'happy'} gesture={gest(lt > 4 && lt < 10, 'point')} autoBlink />
      {lt > 4 && lt < 10.4 && <Svg><path d={`M 1240 ${GG - 300} Q 1000 ${GG - 700} 700 ${GG - 380}`} stroke="#EDE3C8" strokeWidth={6} fill="none" strokeDasharray="14 10" /></Svg>}
      <Net cx={CX} cy={GG - 230} rx={560} ry={330} k={wrap} />
      {(!zrun || front) && Z}
      <Mosq x={k.x} y={k.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip={lt > 20} />
      {at(lt, 14.2, 14.8) && <Puff x={CX} y={GG} k={(lt - 14.2) / 0.6} r={70} />}
    </Garden>
  );
};

const PicnicSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const CX = 1100;
  const k = fly(lt, [[0, 2300, GG - 700], [4.0, 1500, GG - 520], [6.4, 1430, GG - 300], [8.0, 1460, GG - 260], [9.6, 1760, GG - 360], [11.0, 1810, GG - 330], [12.6, 860, GG - 260], [14.0, 880, GG - 250], [16.4, 950, GG - 430], [22.4, 950, GG - 430], [28.4, 700, GG - 380], [31.4, -400, GG - 300]]);
  const run = iv(lt, [28.4, 31.4], [0, 1]);
  const hh = hops(lt, {speed: 4, h: 40});
  const bumpK = iv(lt, [8, 9], [0, 1]);
  const cam = shotAt([{from: 0, cx: CX, cy: 620, z: 1.3}, {from: 0.8, cx: 600, cy: 760, z: 3.0, push: 0.04}, {from: 4.0, cx: 1500, cy: GG - 500, z: 3.0}, {from: 6.4, cx: CX, cy: 680, z: 1.6},
    {from: 8.4, cx: 1430, cy: 820, z: 3.4, push: 0.06}, {from: 11.2, cx: 1760, cy: 720, z: 2.8, push: 0.05}, {from: 14.2, cx: 860, cy: 800, z: 3.4, push: 0.06}, {from: 16.4, cx: CX, cy: 640, z: 1.4},
    {from: 18.6, cx: 950, cy: GG - 430, z: 5.0, push: 0.07}, {from: 23.0, cx: CX + 40, cy: GG - 340, z: 3.2}, {from: 27.4, cx: 600, cy: 760, z: 3.0}, {from: 28.4, cx: 900, cy: 620, z: 1.2}, {from: 31.4, cx: 600, cy: 800, z: 3.0, push: 0.04}, {from: 33.4, cx: 1900, cy: 860, z: 3.6, push: 0.06}], lt);
  const gone = (x: number) => lerp(x, x - 1800, run);
  return (
    <Garden t={t} cam={cam} eve={0.6}>
      <Picnic x={CX} crumbs={lt > 31} />
      <Turt x={600 - run * 260} t={t} tc={tc} brow={lt > 4.6 ? 'worried' : 'happy'} shock={at(lt, 4.6, 6) ? 0.6 : 0} />
      {lt > 31.4 && <Sweat x={420} y={GG - 380} t={t} />}
      <Blur x={gone(850)} y={GG + (at(lt, 14, 16) ? hh.y : 0)} t={t} tc={tc} running={run > 0} flip={run > 0} mouth={mouthOf('zip', t, pf)} brow="worried" shock={at(lt, 14, 16) ? 1 : 0} />
      <MangoJ x={gone(1430)} y={GG + (run > 0 ? hh.y : 0)} sq={run > 0 ? hh.squash : 0} flip={run > 0 ? true : true} tc={tc} mouth={mouthOf('mango', t, pf)} brow="angry" gesture={gest(at(lt, 8.0, 9.4), 'facepalm')} />
      <Ellie x={gone(1760)} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="worried" gesture={gest(at(lt, 10.8, 12.2), 'coverEyes')} autoBlink />
      <Pip x={gone(CX + 40)} y={GG - 330 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" autoBlink />
      <Snooze x={1900} y={GG - 10} scale={0.42} t={tc} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 33.2, 37) ? 0.5 : 0} />
      {lt < 33 && <Zs x={1950} y={GG - 230} t={t} s={0.6} />}
      <Bumps pts={[[1470, GG - 300], [1800, GG - 320], [870, GG - 240], [890, GG - 200], [600, GG - 360]]} k={bumpK} />
      <Slap x={1430} y={GG - 440} lt={lt} t0={8.0} /><Slap x={1760} y={GG - 460} lt={lt} t0={10.8} /><Slap x={850} y={GG - 400} lt={lt} t0={13.8} />
      <Mosq x={k.x} y={k.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip={lt > 22.4} />
      {at(lt, 9.4, 14.6) && <Mosq x={1840 + Math.sin(t * 6) * 30} y={GG - 280 + Math.sin(t * 9) * 12} s={0.45} t={tc} queen flip />}
      {at(lt, 21.0, 22.0) && <Svg><text x={990} y={GG - 500} fontFamily={F} fontWeight={800} fontSize={30} fill={C.charcoal}>*burp*</text></Svg>}
    </Garden>
  );
};

const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 620, z: 1.3}, {from: 1.0, cx: 1100, cy: 800, z: 3.2, push: 0.05}, {from: 4.6, cx: 800, cy: 800, z: 3.2}, {from: 9.0, cx: 1600, cy: 720, z: 2.8},
    {from: 11.6, cx: 1000, cy: 640, z: 1.4}, {from: 13.0, cx: 450, cy: 760, z: 3.2, push: 0.05}, {from: 16.4, cx: 1250, cy: GG - 300, z: 3.4, push: 0.05}, {from: 20.6, cx: 450, cy: 760, z: 3.6, push: 0.07}], lt);
  return (
    <Garden t={t} cam={cam} eve={0.9}>
      <JumpTree x={1450} by={GG - 420} />
      <Turt x={450} t={t} tc={tc} brow={lt > 13 ? (lt > 20.4 ? 'happy' : 'up') : 'sad'} smug={lt > 21} />
      <Blur x={800} y={GG} t={t} tc={tc} mouth={mouthOf('zip', t, pf)} brow="sad" />
      <MangoJ x={1100} y={GG} tc={tc} mouth={mouthOf('mango', t, pf)} brow="sad" />
      <Pip x={1250} y={GG - 300 + Math.sin(t * 3) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 16 ? 'happy' : 'sad'} autoBlink />
      <Ellie x={1600} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="sad" autoBlink />
      <Bumps pts={[[790, GG - 240], [1120, GG - 250], [1560, GG - 300], [430, GG - 360]]} />
      <Svg><g opacity={0.5}><path d={`M 1700 ${GG + 10} q 60 -30 120 0`} stroke="#6A4A30" strokeWidth={6} fill="none" /></g></Svg>
    </Garden>
  );
};

const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const swamp = lt >= 27.4;
  const SX = 1100;
  const k = fly(lt, [[0, 2300, GG - 700], [13.6, 1500, GG - 420], [15.2, SX + 140, GG - 150], [19.6, SX + 150, GG - 110]], lt > 15 ? 0.4 : 1);
  const shellX = lerp(860, SX + 150, iv(lt, [18.8, 19.6], [0, 1])), shellY = lerp(GG - 280, GG - 52, iv(lt, [18.8, 19.6], [0, 1]));
  const caught = lt > 19.6;
  const wob = caught && lt < 27.4 ? Math.sin(t * 30) * (at(lt, 24.8, 27.4) ? 8 : 2) : 0;
  const rel = fly(lt, [[33.0, 1500, GG - 260], [34.0, 1600, GG - 520], [36.4, 2400, GG - 760]]);
  const cam = shotAt(swamp
    ? [{from: 27.4, cx: 1100, cy: 640, z: 1.3}, {from: 30.0, cx: 1560, cy: 860, z: 2.4, push: 0.05}, {from: 32.6, cx: 1600, cy: GG - 420, z: 3.0}, {from: 35.0, cx: 1100, cy: 620, z: 1.3}, {from: 37.0, cx: 1000, cy: 700, z: 1.8, push: 0.04}]
    : [{from: 0, cx: SX, cy: 640, z: 1.4}, {from: 1.2, cx: 650, cy: 790, z: 3.0}, {from: 3.0, cx: SX, cy: 880, z: 3.4}, {from: 5.0, cx: 860, cy: 760, z: 3.0, push: 0.05}, {from: 9.4, cx: SX, cy: 880, z: 3.8, push: 0.06},
      {from: 11.6, cx: SX, cy: 720, z: 1.8}, {from: 13.6, cx: 1350, cy: GG - 300, z: 3.4}, {from: 15.2, cx: SX + 140, cy: GG - 170, z: 5.0, push: 0.06}, {from: 18.4, cx: 1000, cy: 800, z: 2.2},
      {from: 19.6, cx: SX + 150, cy: GG - 90, z: 3.6}, {from: 21.0, cx: 900, cy: 760, z: 3.2, push: 0.05}, {from: 23.4, cx: 1000, cy: 640, z: 1.4}, {from: 25.0, cx: SX + 150, cy: GG - 70, z: 5.0, push: 0.05}], lt);
  if (swamp) {
    const cheer = lt > 37;
    const hh = hops(lt, {speed: 3.2, h: 36});
    return (
      <Garden t={t} cam={cam}>
        <Pond x={1100} />
        <Turt x={450} t={t} tc={tc} brow="happy" smug={lt > 36} />
        <Blur x={750} y={GG + (cheer ? hh.y : 0)} t={t} tc={tc} mouth={mouthOf('zip', t, pf)} brow="happy" />
        <MangoJ x={1000} y={GG + (cheer ? hh.y : 0)} sq={cheer ? hh.squash : 0} tc={tc} brow="happy" gesture={gest(cheer, 'thumbsUp')} />
        <Ellie x={1650} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(at(lt, 30, 33), 'wave')} autoBlink />
        {lt < 33 && <Coconut x={1500} y={GG - 230} s={0.8} wob={Math.sin(t * 20) * 4} />}
        {lt >= 33 && <Coconut x={1450} y={GG - 10} s={0.8} />}
        {lt >= 33 && <Mosq x={rel.x} y={rel.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} angry />}
        <Pip x={1250} y={GG - 380 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
        {at(lt, 33.0, 33.6) && <Puff x={1500} y={GG - 230} k={(lt - 33) / 0.6} r={40} />}
      </Garden>
    );
  }
  const big = at(lt, 11.6, 13.6) ? 1 : 0;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 19.6, 20.1) ? Math.sin(t * 90) * 7 : 0}>
      <BushT x={600} s={0.9} />
      <Blur x={560} y={GG - 140} s={0.42} t={t} tc={tc} mouth={mouthOf('zip', t, pf)} brow="up" />
      <MangoJ x={700} y={GG - 150} s={0.45} tc={tc} brow="up" />
      <Snooze x={SX} y={GG - 10} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 9.2, 12) ? 0.3 : 0} />
      <Breath x={SX + 40} y={GG - 170} t={t} big={big} />
      {!caught && <Zs x={SX + 60} y={GG - 300} t={t} s={0.6} />}
      <Turt x={860} t={t} tc={tc} brow={caught ? 'happy' : 'up'} smug={lt > 21} gesture={gest(at(lt, 21, 23), 'thumbsUp')} />
      <Ellie x={1650} y={GG} scale={0.5} flip t={tc} brow="up" autoBlink />
      <Pip x={1700} y={GG - 420 + Math.sin(t * 4) * 8} scale={0.4} flip t={t} flap={1} brow="up" autoBlink />
      {!caught && <Mosq x={k.x} y={k.y} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip />}
      {lt > 15.6 && <Coconut x={shellX} y={shellY} s={0.8} wob={wob} />}
      {at(lt, 19.6, 20.4) && <Bang x={SX + 150} y={GG - 300} k={(lt - 19.6) / 0.8} text="CLONK!" />}
      {caught && at(lt, 24.8, 27.4) && <Svg><text x={SX + 70} y={GG - 140} fontFamily={F} fontWeight={800} fontSize={26} fill="#FBF7EE">let me out!</text></Svg>}
      <Night t={t} />
    </Garden>
  );
};

const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const run = iv(lt, [12.0, 15.0], [0, 1]);
  const q = lt < 7.4 ? {x: 2300, y: GG - 500, dir: 1} : fly(lt, [[7.4, 1300, GG - 400], [7.8, 1000, GG - 280], [11.6, 1000, GG - 280], [13.0, 600, GG - 300], [16, -300, GG - 260]]);
  const hh = hops(lt, {speed: 4.5, h: 44});
  const cam = shotAt([{from: 0, cx: 1500, cy: GG - 600, z: 3.6, push: 0.05}, {from: 2.6, cx: 1100, cy: 640, z: 1.4}, {from: 5.4, cx: 850, cy: 790, z: 3.2, push: 0.05}, {from: 7.8, cx: 1000, cy: GG - 270, z: 5.0, push: 0.06},
    {from: 10.8, cx: 1000, cy: 760, z: 2.4}, {from: 11.6, cx: 1150, cy: 790, z: 3.4, push: 0.06}, {from: 12.4, cx: 1000, cy: 620, z: 1.2}], lt);
  const go = (x: number) => lerp(x, x - 2000, run);
  return (
    <Garden t={t} cam={cam}>
      <Pond x={1100} />
      <Turt x={go(450)} t={t} tc={tc} brow="worried" shock={at(lt, 7.8, 12) ? 1 : 0} talk={false} />
      <Blur x={go(850)} y={GG + (run > 0 ? hh.y : 0)} t={t} tc={tc} running={run > 0} flip={run > 0} mouth={mouthOf('zip', t, pf)} brow="worried" shock={lt > 7.8 ? 1 : 0} />
      <MangoJ x={go(1150)} y={GG + (run > 0 ? hh.y : 0)} sq={run > 0 ? hh.squash : 0} flip tc={tc} mouth={mouthOf('mango', t, pf)} brow="worried" shock={lt > 10.8 ? 1 : 0} />
      <Ellie x={go(1650)} y={GG} scale={0.5} flip t={tc} brow="worried" gesture={gest(lt > 8, 'coverEyes')} autoBlink />
      <Pip x={go(1350)} y={GG - 400 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} brow="worried" autoBlink />
      <Mosq x={1500 + Math.sin(t * 7) * 14} y={GG - 600 + Math.sin(t * 11) * 9} s={0.6} t={tc} mouth={mouthOf('king', t, pf)} flip />
      <Mosq x={q.x} y={q.y} s={0.6} t={tc} mouth={mouthOf('queen', t, pf)} queen flip={lt > 11.6} />
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Superhero Movie Night in the Jungle 🍿" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, hq: HQ, search: Search, banana: Bananas, clap: Clap, net: NetSc, picnic: PicnicSc, low: Low, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 64}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const MosquitoEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt < 1.8 && <Tag text="3 AM in the jungle… 🦟" lt={lt} t0={0.05} />}
      {sc.id === 'low' && lt > 16.4 && lt < 21 && <Tag text="REAL FACT: mosquitoes follow the air we breathe out" lt={lt} t0={16.4} size={44} />}
      {sc.id === 'button' && lt > 13.4 && <Tag text="Tag a friend who ALWAYS gets bitten 🦟😂" lt={lt} t0={13.4} size={52} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const MosquitoEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 900, cy: 760, z: 2.4}}>
        <Cape x={620} y={GG} s={0.99} t={0.3} />
        <TurtelFront x={620} y={GG} scale={0.62} t={t} brow="up" shock={1} viseme="open" />
        <Mosq x={1150} y={GG - 330} s={2.4} t={0.05} mouth={0.5} angry flip />
        <Bumps pts={[[600, GG - 380], [650, GG - 330]]} />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 40}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 112, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>TINY VILLAIN?!</span></div>
      <div style={{position: 'absolute', right: 70, bottom: 70}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 70, padding: '6px 30px', transform: 'rotate(2deg)'}}>HUGE PROBLEM 🦟</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
