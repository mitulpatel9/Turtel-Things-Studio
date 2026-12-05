// Sat 12 Dec main episode (5:00, 1920x1080): "Jungle Job Day". Pairs with the Short "If Jungle Animals Had Jobs".
// Places: the job-day garden, the mail route (forest path), Chef Mango's kitchen, the flooded garden, the news desk, Dr. Coco's office, evening, night.
// Fact reused (2 sources, see Wed 9 Dec): rabbit teeth keep growing all their life (RSPCA; PDSA).
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Coco} from '../cast/Coco';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Bunting, Table, setBoil as setTwoBoil} from '../twoday/TwoDay';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setTwoBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= PROPS =======================
export type HatKind = 'mail' | 'chef' | 'garden' | 'guard' | 'dent';
export const Hat: React.FC<{kind: HatKind; x: number; y: number; s?: number; rot?: number}> = ({kind, x, y, s = 1, rot = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}>
    {kind === 'mail' && <><path d="M -40 0 Q 0 -50 40 0 Z" fill="#4A7FB0" stroke={C.charcoal} strokeWidth={3} /><path d="M 30 0 l 34 4 l -34 6 Z" fill="#2B4E6E" stroke={C.charcoal} strokeWidth={2} /><circle cx={0} cy={-16} r={7} fill={C.mustard} /></>}
    {kind === 'chef' && <><rect x={-30} y={-20} width={60} height={22} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><circle cx={-22} cy={-36} r={20} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><circle cx={0} cy={-46} r={24} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><circle cx={22} cy={-36} r={20} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /></>}
    {kind === 'garden' && <><ellipse cx={0} cy={0} rx={62} ry={14} fill="#E8C95A" stroke={C.charcoal} strokeWidth={3} /><path d="M -32 0 Q 0 -54 32 0 Z" fill="#E8C95A" stroke={C.charcoal} strokeWidth={3} /><path d="M -30 -6 L 30 -6" stroke={C.brick} strokeWidth={6} /></>}
    {kind === 'guard' && <><path d="M -40 0 Q 0 -44 40 0 Z" fill="#2B2B2B" stroke={C.charcoal} strokeWidth={3} /><rect x={-44} y={-4} width={88} height={10} rx={4} fill="#2B2B2B" /><circle cx={0} cy={-18} r={8} fill={C.mustard} /></>}
    {kind === 'dent' && <><rect x={-40} y={-8} width={80} height={12} rx={5} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} /><circle cx={0} cy={-12} r={16} fill="#BFE0EE" stroke={C.charcoal} strokeWidth={3} /></>}
  </g></Svg>
);
const Letter: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}><rect x={-30} y={-20} width={60} height={40} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><path d="M -30 -20 L 0 4 L 30 -20" stroke={C.charcoal} strokeWidth={2.5} fill="none" /><circle cx={18} cy={10} r={5} fill={C.brick} /></g></Svg>
);
const Pot: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg><g filter={pf_()}><path d={`M ${x - 70} ${y - 90} L ${x + 70} ${y - 90} L ${x + 56} ${y} L ${x - 56} ${y} Z`} fill="#6E7A86" stroke={C.charcoal} strokeWidth={3} /><rect x={x - 78} y={y - 100} width={156} height={16} rx={6} fill="#8A96A2" stroke={C.charcoal} strokeWidth={3} /></g>
    {[0, 1, 2].map((i) => { const k = (t * 0.7 + i / 3) % 1; return <path key={i} d={`M ${x - 30 + i * 30} ${y - 110 - k * 80} q 12 -20 0 -40`} stroke="#E8E3D8" strokeWidth={6} fill="none" opacity={1 - k} />; })}</Svg>
);
const Flowers: React.FC<{x: number; y: number; flat?: number; t: number}> = ({x, y, flat = 0, t}) => (
  <Svg><g filter={pf_()}>{Array.from({length: 7}).map((_, i) => { const fx = x - 180 + i * 60, a = flat * 70 * (i % 2 ? 1 : -1); return <g key={i} transform={`rotate(${a + Math.sin(t + i) * 3} ${fx} ${y})`}><path d={`M ${fx} ${y} L ${fx} ${y - 90}`} stroke="#4E8A60" strokeWidth={6} /><circle cx={fx} cy={y - 96} r={16} fill={[C.brick, C.mustard, '#E8A0B4', '#9CC3D5'][i % 4]} stroke={C.charcoal} strokeWidth={2} /></g>; })}
    {[0, 1, 2].map((i) => <path key={'c' + i} d={`M ${x + 260 + i * 50} ${y} l -10 -50 l 20 0 Z`} fill="#E8862F" stroke={C.charcoal} strokeWidth={2} />)}</g></Svg>
);
const Sign: React.FC<{x: number; y: number; text: string; c?: string}> = ({x, y, text, c = C.brick}) => (
  <Svg><g filter={pf_()}><rect x={x - 6} y={y - 260} width={12} height={260} fill="#6A4A30" /><rect x={x - 130} y={y - 330} width={260} height={74} rx={10} fill={c} stroke={C.charcoal} strokeWidth={4} /><text x={x} y={y - 282} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={32} fill="#FBF7EE">{text}</text></g></Svg>
);
const Mic: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(-20)`} filter={pf_()}><rect x={-5} y={0} width={10} height={44} rx={4} fill="#2B2B2B" /><circle cx={0} cy={-6} r={12} fill="#9E9A8E" stroke={C.charcoal} strokeWidth={2.5} /></g></Svg>
);
// hats placed on each character (scale-aware)
const ZipHat = (x: number, y: number, s = 0.56, flip = false) => <Hat kind="mail" x={x + (flip ? -62 : 62) * s / 0.56} y={y - 150 * s / 0.56} s={0.9 * s / 0.56} rot={flip ? 10 : -10} />;
const MangoHat = (x: number, y: number, s = 0.6, flip = false) => <Hat kind="chef" x={x + (flip ? -8 : 8) * s / 0.6} y={y - 128 * s / 0.6} s={0.9 * s / 0.6} />;
const EllieHat = (x: number, y: number, s = 0.5, flip = false) => <Hat kind="garden" x={x + (flip ? -150 : 150) * s} y={y - 330 * s} s={1.0 * s / 0.5} rot={flip ? 8 : -8} />;

// ======================= PLACES =======================
const Fair: React.FC<{t: number; cam: any; eve?: number; shake?: number; children: React.ReactNode}> = ({t, cam, eve = 0, shake = 0, children}) => (
  <Garden t={t} cam={cam} eve={eve} shake={shake}>
    <SnoozeTree x={TRX} t={t} tc={t} dens={0.45} />
    <Bunting x0={200} x1={1700} y={400} t={t} />
    {children}
  </Garden>
);
const POS = {t: 360, z: 560, m: 760, e: 980, p: 1180, c: 1420};

// ======================= SCENES =======================
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 760, z: 1.6, dx: 300}, {from: 1.2, cx: POS.m, cy: 790, z: 2.8, push: 0.04}, {from: 3.8, cx: POS.m, cy: 780, z: 3.2, push: 0.06}, {from: 6.4, cx: POS.z + 100, cy: 790, z: 2.8, push: 0.05}, {from: 8.8, cx: 900, cy: 640, z: 1.1}], lt);
  const zx = lt < 1.0 ? lerp(-200, POS.m - 160, lt) : POS.m - 160;
  return (
    <Fair t={t} cam={cam}>
      <Mango x={POS.m} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 3 ? 'angry' : 'up'} shock={at(lt, 1.0, 2.4) ? 1 : 0} gesture={gest(at(lt, 3.8, 6), 'point')} autoBlink />
      <Zip x={zx} y={GG} scale={0.56} t={tc} running={lt < 1} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 6.4, 8.6), 'thumbsUp')} earLag={lt < 1 ? 30 : 0} autoBlink />
      {ZipHat(zx, GG)}
      {lt < 1 && <Speed x={zx - 40} y={GG - 80} dir={1} s={0.8} />}
      <Svg><path d={`M ${POS.m - 40} ${GG - 90} Q ${POS.m - 10} ${GG - 120} ${POS.m + 20} ${GG - 100} Q ${POS.m - 10} ${GG - 90} ${POS.m - 40} ${GG - 90} Z`} fill="#E8C95A" stroke={C.charcoal} strokeWidth={3} /></Svg>
      <Letter x={POS.m - 100} y={GG - 60} s={0.7} rot={-10} />
    </Fair>
  );
};

const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 620, z: 1.0}, {from: 0.8, cx: POS.t + 40, cy: 790, z: 2.6, push: 0.04}, {from: 8.0, cx: POS.z, cy: 790, z: 2.8, push: 0.05}, {from: 11.6, cx: POS.m, cy: 790, z: 2.8},
    {from: 14.0, cx: POS.e, cy: 760, z: 2.6}, {from: 17.4, cx: POS.p, cy: 760, z: 2.8}, {from: 21.0, cx: POS.c, cy: 800, z: 2.8, push: 0.05}, {from: 24.8, cx: POS.z, cy: 790, z: 3.2, push: 0.07}, {from: 26.4, cx: 900, cy: 620, z: 1.0}], lt);
  const hats = (k: number) => lt > k;
  return (
    <Fair t={t} cam={cam}>
      <TurtelFront x={POS.t} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 0.8, 3), 'wave')} autoBlink />
      <Zip x={POS.z} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 24 ? 'worried' : 'happy'} shock={lt > 24.8 ? 1 : 0} gesture={gest(at(lt, 8.2, 10.4), 'thumbsUp')} autoBlink />
      {hats(8.0) && ZipHat(POS.z, GG)}
      <Mango x={POS.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink />
      {hats(11.6) && MangoHat(POS.m, GG)}
      <Ellie x={POS.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
      {hats(14.0) && EllieHat(POS.e, GG)}
      <Pip x={POS.p} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      {hats(17.4) && <Mic x={POS.p + 50} y={GG - 300} />}
      <Coco x={POS.c} y={GG} scale={0.45} flip t={tc} mood={lt > 21 ? 'shy' : 'happy'} mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
      {hats(21.0) && <Hat kind="dent" x={POS.c - 76} y={GG - 70} s={0.7} />}
    </Fair>
  );
};

// ---------- MAIL (forest path) ----------
const Mail: React.FC<P> = ({t, lt, tc, pf}) => {
  const stops = [{t: 0.4, x: 1100, who: 'e'}, {t: 7.0, x: 600, who: 'm'}, {t: 13.0, x: 1500, who: 'p'}];
  const idx = stops.reduce((a, s, i) => (lt >= s.t ? i : a), 0);
  const cur = stops[idx];
  const zx = lt - cur.t < 0.6 ? lerp(idx ? stops[idx - 1].x - 120 : -200, cur.x - 120, (lt - cur.t) / 0.6) : cur.x - 120;
  const run = lt - cur.t < 0.6;
  const cam = shotAt([{from: 0, cx: 900, cy: 760, z: 1.2}, {from: 1.0, cx: 1060, cy: 790, z: 2.6}, {from: 4.0, cx: 1120, cy: 760, z: 2.8, push: 0.05}, {from: 7.0, cx: 700, cy: 760, z: 1.6}, {from: 8.0, cx: 560, cy: 790, z: 2.6},
    {from: 10.4, cx: 620, cy: 790, z: 2.8, push: 0.05}, {from: 13.0, cx: 1300, cy: 740, z: 1.6}, {from: 14.0, cx: 1440, cy: 760, z: 2.6}, {from: 16.2, cx: 1500, cy: 720, z: 3.0, push: 0.06}, {from: 19.6, cx: 300, cy: 790, z: 2.6, push: 0.04}, {from: 24.0, cx: 1380, cy: 790, z: 3.0, push: 0.06}, {from: 27.4, cx: 300, cy: 790, z: 2.8}, {from: 30.4, cx: 900, cy: 700, z: 1.2}], lt);
  return (
    <Floor t={t} cam={cam}>
      <TurtelFront x={300} y={FG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 19 ? 'up' : 'happy'} gesture={gest(at(lt, 19.8, 22), 'point')} autoBlink />
      <Ellie x={1120} y={FG} scale={0.5} t={tc} talking={talking('ellie', t)} brow={lt > 3.6 ? 'up' : 'happy'} autoBlink />
      <Mango x={600} y={FG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 10 ? 'up' : 'happy'} autoBlink />
      <Pip x={1500} y={FG - 220 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Zip x={lt > 24 && lt < 30 ? 1380 : zx} y={FG} scale={0.56} flip={lt > 24 && lt < 30} t={tc} running={run} mouth={mouthOf('zip', t, pf)} brow={lt > 24 ? 'angry' : 'happy'} gesture={gest(!run && lt < 18, 'point')} earLag={run ? 30 : 0} autoBlink />
      {ZipHat(lt > 24 && lt < 30 ? 1380 : zx, FG, 0.56, lt > 24 && lt < 30)}
      {run && <Speed x={zx - 40} y={FG - 80} dir={1} s={0.8} />}
      {lt > 1.0 && lt < 6.8 && <Letter x={1180} y={FG - 140} s={0.8} rot={10} />}
      {lt > 7.6 && lt < 12.8 && <Letter x={640} y={FG - 110} s={0.8} rot={-10} />}
      {lt > 13.6 && lt < 19.4 && <Svg><path d="M 1470 790 Q 1500 760 1530 790 Q 1500 810 1470 790 Z" fill="#5E9E6E" stroke={C.charcoal} strokeWidth={3} /></Svg>}
    </Floor>
  );
};

// ---------- CHEF MANGO ----------
const KX = 900;
const Chef: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: KX, cy: 700, z: 1.4}, {from: 0.8, cx: KX - 100, cy: 780, z: 2.6, push: 0.04}, {from: 4.2, cx: KX, cy: 840, z: 3.0}, {from: 9.0, cx: KX + 300, cy: 760, z: 2.6}, {from: 12.0, cx: KX - 140, cy: 780, z: 3.0, push: 0.06},
    {from: 16.0, cx: KX + 460, cy: 790, z: 2.8}, {from: 19.6, cx: KX - 140, cy: 780, z: 3.0, push: 0.05}, {from: 22.4, cx: KX, cy: 840, z: 3.4}, {from: 25.0, cx: KX + 660, cy: 740, z: 2.8, push: 0.05}, {from: 27.6, cx: KX, cy: 680, z: 1.2}], lt);
  const peels = lt > 11.4;
  return (
    <Fair t={t} cam={cam}>
      <Sign x={KX - 360} y={GG} text="CHEF MANGO'S" />
      <Table x={KX} y={GG} w={360} />
      <Pot x={KX + 40} y={GG - 136} t={t} />
      {peels && <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${KX - 120 + i * 30} ${GG - 140} q 10 -24 22 0 q -10 6 -22 0`} fill="#E8C95A" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
      <Mango x={KX - 140} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={at(lt, 12, 15) ? 'worried' : 'happy'} gesture={gest(at(lt, 0.8, 3.2), 'wave') ?? gest(at(lt, 4.4, 7), 'point')} autoBlink />
      {MangoHat(KX - 140, GG)}
      {at(lt, 12, 15) && <Sweat x={KX - 110} y={GG - 170} t={t} />}
      <Ellie x={KX + 300} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 9 ? 'up' : 'happy'} autoBlink />
      <Zip x={KX + 460} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="up" autoBlink />
      <Pip x={KX + 660} y={GG - 220 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      {lt > 25 && <Svg>{[0, 1].map((i) => <text key={i} x={KX + 620 + i * 50} y={GG - 330} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">★</text>)}</Svg>}
    </Fair>
  );
};

// ---------- GARDENER ELLIE ----------
const GX = 1000;
const Gard: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 760, z: 1.6}, {from: 0.8, cx: 700, cy: 760, z: 2.6, push: 0.04}, {from: 4.6, cx: 300, cy: 790, z: 2.6}, {from: 7.6, cx: 900, cy: 700, z: 1.3},
    {from: 10.6, cx: 1300, cy: 880, z: 2.6}, {from: 12.0, cx: 1500, cy: 800, z: 2.8, push: 0.05}, {from: 16.6, cx: 1060, cy: 860, z: 2.6}, {from: 19.0, cx: 1680, cy: 790, z: 2.8}, {from: 21.0, cx: 700, cy: 760, z: 2.8, push: 0.05}, {from: 25.0, cx: 900, cy: 660, z: 1.2}], lt);
  const spray = at(lt, 8.6, 12.0);
  const flood = iv(lt, [9.0, 13.0], [0, 1]);
  return (
    <Fair t={t} cam={cam} shake={spray ? Math.sin(t * 60) * 4 : 0}>
      <Flowers x={GX} y={GG} flat={flood} t={t} />
      {flood > 0 && <Svg><ellipse cx={GX + 200} cy={GG + 10} rx={560 * flood} ry={50 * flood} fill="#4A7FA8" opacity={0.9} stroke={C.charcoal} strokeWidth={3} /></Svg>}
      <TurtelFront x={300} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 8 ? 'worried' : 'happy'} gesture={gest(at(lt, 4.8, 7), 'point')} autoBlink />
      <Ellie x={620} y={GG} scale={0.55} t={tc} talking={talking('ellie', t)} brow={lt > 20 ? 'worried' : 'happy'} gesture={spray ? 'point' : undefined} earFlap={spray ? 1 : 0} autoBlink />
      {EllieHat(620, GG, 0.55)}
      {spray && <Svg>{Array.from({length: 14}).map((_, i) => { const k = ((lt * 2.2 + i / 14) % 1); return <circle key={i} cx={lerp(820, 1500, k)} cy={GG - 120 - Math.sin(k * Math.PI) * 160 + k * 80} r={10 + k * 8} fill="#9CC3D5" opacity={0.9} />; })}</Svg>}
      <Zip x={1500} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 10 ? 'worried' : 'happy'} shock={at(lt, 10.4, 14) ? 1 : 0} autoBlink />
      <Mango x={1680} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="up" autoBlink />
      <Pip x={1200} y={GG - 280 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
    </Fair>
  );
};

// ---------- REPORTER PIP ----------
const DX = 1000;
const Reporter: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: DX, cy: 740, z: 2.6, push: 0.04}, {from: 5.4, cx: DX, cy: 720, z: 3.0, push: 0.05}, {from: 9.4, cx: 600, cy: 790, z: 2.8}, {from: 12.6, cx: DX, cy: 720, z: 3.0}, {from: 15.8, cx: 1400, cy: 790, z: 2.8, push: 0.05}, {from: 20.4, cx: 380, cy: 790, z: 2.6}, {from: 24.0, cx: DX, cy: 720, z: 3.2, push: 0.07}, {from: 26.6, cx: 900, cy: 640, z: 1.1}], lt);
  return (
    <Fair t={t} cam={cam}>
      <Sign x={DX + 260} y={GG} text="JUNGLE NEWS" c="#4A7FB0" />
      <Table x={DX} y={GG} w={260} />
      <Pip x={DX - 20} y={GG - 136} scale={0.46} t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 12.6, 14.6), 'point')} autoBlink />
      <Mic x={DX + 40} y={GG - 220} />
      <Mango x={600} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="angry" gesture={gest(at(lt, 9.6, 11.6), 'point')} autoBlink />
      {MangoHat(600, GG)}
      <TurtelFront x={380} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 24 ? 'up' : 'happy'} shock={at(lt, 25, 27) ? 0.6 : 0} autoBlink />
      <Zip x={1400} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="angry" autoBlink />
      {ZipHat(1400, GG, 0.56, true)}
    </Fair>
  );
};

// ---------- DR. COCO ----------
const CX = 1100;
const Dentist: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: CX, cy: 760, z: 2.4}, {from: 4.0, cx: CX - 340, cy: 790, z: 2.8, push: 0.05}, {from: 8.0, cx: CX + 40, cy: 800, z: 2.8, push: 0.04}, {from: 13.6, cx: CX - 260, cy: 790, z: 3.0, push: 0.05},
    {from: 17.6, cx: CX - 100, cy: 820, z: 3.2}, {from: 22.6, cx: CX - 260, cy: 790, z: 3.0, push: 0.05}, {from: 27.4, cx: CX, cy: 780, z: 2.6, push: 0.04}, {from: 30.0, cx: 900, cy: 660, z: 1.2}], lt);
  const sit = lt > 6.0;
  const zx = sit ? CX - 260 : lerp(CX - 340, CX - 600, iv(lt, [4.0, 5.0], [0, 1]) - iv(lt, [5.2, 6.0], [0, 1]));
  return (
    <Fair t={t} cam={cam}>
      <Sign x={CX + 280} y={GG} text="DR. COCO" c="#3F7D5A" />
      <Svg><g filter={pf_()}><path d={`M ${CX - 360} ${GG} l 0 -60 l 200 0 l 40 -90 l 30 10 l -40 100 l 0 40 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
      <Zip x={zx} y={GG - (sit ? 60 : 0)} scale={0.56} t={tc} mouth={lt > 17.6 && lt < 22 ? 0.9 : mouthOf('zip', t, pf)} brow={lt > 22 ? 'happy' : 'worried'} shock={at(lt, 13.6, 17) ? 1 : 0} autoBlink />
      {!sit && <Speed x={zx + 80} y={GG - 80} dir={-1} s={0.7} />}
      {at(lt, 13.6, 17) && <Sweat x={CX - 230} y={GG - 270} t={t} />}
      <Coco x={CX + 40} y={GG} scale={0.5} flip t={tc} mood={lt > 27 ? 'happy' : 'smug'} mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
      <Hat kind="dent" x={CX - 44} y={GG - 78} s={0.7} />
      {lt > 17.6 && lt < 22.6 && <Svg><path d={`M ${CX - 140} ${GG - 50} L ${CX - 200} ${GG - 120}`} stroke="#8A6040" strokeWidth={6} /><circle cx={CX - 200} cy={GG - 120} r={8} fill="#BFE0EE" stroke={C.charcoal} strokeWidth={2} /></Svg>}
      {lt > 22.6 && <Svg>{[0, 1, 2].map((i) => <text key={i} x={CX - 260 + i * 36} y={GG - 290 - i * 10} fontSize={34} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">✦</text>)}</Svg>}
    </Fair>
  );
};

// ---------- LOW (evening) ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: POS.t + 40, cy: 790, z: 2.6, push: 0.04}, {from: 5.0, cx: POS.m, cy: 790, z: 2.8}, {from: 8.2, cx: POS.e, cy: 760, z: 2.6}, {from: 11.6, cx: POS.p, cy: 760, z: 2.8}, {from: 15.0, cx: POS.z, cy: 790, z: 2.8}, {from: 19.0, cx: SN.x + 20, cy: 600, z: 2.6, push: 0.04}, {from: 22.0, cx: 900, cy: 620, z: 1.0}], lt);
  return (
    <Fair t={t} cam={cam} eve={1}>
      <TurtelFront x={POS.t} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="sad" autoBlink />
      <Zip x={POS.z} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="sad" autoBlink />{ZipHat(POS.z, GG)}
      <Mango x={POS.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" autoBlink />{MangoHat(POS.m, GG)}
      <Ellie x={POS.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="sad" autoBlink />{EllieHat(POS.e, GG)}
      <Pip x={POS.p} y={GG} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow="sad" autoBlink />
      <Coco x={POS.c} y={GG} scale={0.45} flip t={tc} mood="sad" autoBlink />
    </Fair>
  );
};

// ---------- SOLUTION: teamwork ----------
const Solution: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: POS.t + 40, cy: 790, z: 2.6, push: 0.04}, {from: 4.8, cx: (POS.t + POS.z) / 2, cy: 780, z: 2.2}, {from: 10.0, cx: 900, cy: 700, z: 1.3, dx: 300}, {from: 14.4, cx: POS.e, cy: 760, z: 2.6}, {from: 19.2, cx: POS.m, cy: 790, z: 2.8, push: 0.05}, {from: 23.0, cx: POS.p, cy: 740, z: 2.8}, {from: 27.4, cx: POS.c, cy: 800, z: 2.8, push: 0.05}, {from: 30.0, cx: 900, cy: 620, z: 1.0}], lt);
  const relay = at(lt, 10.0, 14.4);
  const zx = relay ? POS.z + Math.sin((lt - 10) * 4) * 400 : POS.z;
  return (
    <Fair t={t} cam={cam} eve={0.5}>
      <TurtelFront x={POS.t} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 1, 3), 'point')} autoBlink />
      {relay && <Letter x={POS.t + 60} y={GG - 160} s={0.8} />}
      <Zip x={zx} y={GG} scale={0.56} flip={relay && Math.cos((lt - 10) * 4) < 0} t={tc} running={relay} mouth={mouthOf('zip', t, pf)} brow="happy" earLag={relay ? 30 : 0} autoBlink />{ZipHat(zx, GG, 0.56, relay && Math.cos((lt - 10) * 4) < 0)}
      {relay && <Letter x={zx + 40} y={GG - 110} s={0.6} />}
      <Mango x={POS.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 19.4, 21.6), 'thumbsUp')} autoBlink />{MangoHat(POS.m, GG)}
      <Ellie x={POS.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />{EllieHat(POS.e, GG)}
      <Pip x={POS.p} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Coco x={POS.c} y={GG} scale={0.45} flip t={tc} mood="happy" mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
    </Fair>
  );
};

// ---------- PAYOFF ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 740, z: 2.6, push: 0.04}, {from: 5.4, cx: 700, cy: 780, z: 2.6}, {from: 10.0, cx: 400, cy: 790, z: 2.6, dx: 160}, {from: 15.2, cx: 1400, cy: 760, z: 2.4}, {from: 18.6, cx: 900, cy: 620, z: 1.0}], lt);
  return (
    <Fair t={t} cam={cam}>
      <Svg><ellipse cx={1500} cy={GG + 10} rx={320} ry={40} fill="#4A7FA8" stroke={C.charcoal} strokeWidth={3} /></Svg>
      <Table x={1000} y={GG} w={260} /><Pot x={1040} y={GG - 136} t={t} />
      <Pip x={980} y={GG - 136} scale={0.44} t={t} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Mango x={700} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 5.4, 8), 'thumbsUp')} autoBlink />{MangoHat(700, GG)}
      <TurtelFront x={300} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={at(lt, 13, 15)} autoBlink />
      <Zip x={480} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 10, 12), 'thumbsUp')} autoBlink />{ZipHat(480, GG)}
      <Ellie x={1300} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />{EllieHat(1300, GG)}
      <Coco x={1560} y={GG + 10} scale={0.45} flip t={tc} swim={0.3} mood="happy" autoBlink />
    </Fair>
  );
};

// ---------- BUTTON: night guard ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 500, cy: 790, z: 2.6}, {from: 3.6, cx: SN.x + 20, cy: 600, z: 2.8, push: 0.04}, {from: 9.8, cx: 1260, cy: 740, z: 2.6, push: 0.05}, {from: 12.4, cx: 1300, cy: 560, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'rgba(14,22,50,0.5)'}} />
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun mouth={mouthOf('snooze', t, pf)} />
      <Hat kind="guard" x={SN.x + 70} y={SN.y - 40} s={0.8} rot={20} />
      <TurtelFront x={500} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" autoBlink />
      <Pip x={1260} y={GG - 260 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="angry" gesture={gest(at(lt, 10, 12), 'point')} autoBlink />
      {lt > 4 && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={SN.x + 70 + k * 60} y={SN.y - 60 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Who Ate the Last Mango? 🥭" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, mail: Mail, chef: Chef, garden: Gard, reporter: Reporter, dentist: Dentist, low: Low, solution: Solution, payoff: Payoff, button: Button, end: EndScene};
const LABELS: Record<string, string> = {mail: 'JOB 1: MAIL CARRIER ✉️', chef: 'JOB 2: CHEF 🍲', garden: 'JOB 3: GARDENER 🌻', reporter: 'JOB 4: NEWS REPORTER 📰', dentist: 'JOB 5: DENTIST 🦷'};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const JobsEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt > 0.4 && lt < 3.4 && <Tag text="JUNGLE JOB DAY 💼" lt={lt} t0={0.4} />}
      {LABELS[sc.id] && lt < 2.6 && <Tag text={LABELS[sc.id]} lt={lt} t0={0} size={60} />}
      {sc.id === 'button' && lt > 12.2 && <Tag text="Tag a friend who'd be the WORST at your job 😂" lt={lt} t0={12.2} size={52} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Chef Mango proudly serving an empty pot of hot water; Ellie's flood behind.
export const JobsEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Fair t={t} cam={{cx: 860, cy: 820, z: 2.4}}>
        <Table x={KX} y={GG} w={360} /><Pot x={KX + 40} y={GG - 136} t={t} />
        <Mango x={KX - 140} y={GG} scale={0.6} t={t} brow="happy" mouth={0.6} gesture="thumbsUp" />
        {MangoHat(KX - 140, GG)}
        <Zip x={KX + 320} y={GG} scale={0.56} flip t={t} brow="up" shock={1} />
        {ZipHat(KX + 320, GG, 0.56, true)}
      </Fair>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 118, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>YOU'RE HIRED?!</span></div>
      <div style={{position: 'absolute', right: 60, bottom: 60}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 76, padding: '6px 30px', transform: 'rotate(2deg)'}}>JOB DAY 💼</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
