// Tue 8 Dec main episode (5:00, 1920x1080): "The Storm Night". New friend: Coco the crocodile. Pairs with the Short "Snooze Sleeps Through the Whole Storm".
// Places: stormy garden, the flooding riverside + nest tree, the cave, sunny riverside with rainbow, morning garden + intro/end screen.
// Fact (2 sources): Nile crocodile mothers gently carry their hatchlings in their mouths (National Geographic Kids "Nile crocodile"; PBS Nature "Crocodile mom scoops babies into mouth").
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Coco, CocoFront} from '../cast/Coco';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden, SN, SnoozeTree, TRX, LeafG} from '../ants/AntEpisode';
import {RiverPlace, WaterFront, RW, setBoil as setTwoBoil} from '../twoday/TwoDay';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setTwoBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);
type Pt = [number, number];
const path = (pts: Pt[], k: number) => { const n = pts.length - 1, s = Math.max(0, Math.min(0.9999, k)) * n, i = Math.floor(s), f = s - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)] as Pt; };

// ======================= STORM BITS =======================
export const Night: React.FC<{k?: number}> = ({k = 1}) => <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: `rgba(14,22,50,${0.58 * k})`}} />;
const RAIN = Array.from({length: 90}).map((_, i) => ({x: (i * 211) % 2100, y: (i * 137) % 1100, l: 30 + (i % 4) * 12, v: 1400 + (i % 5) * 160}));
export const RainFX: React.FC<{t: number; k?: number; w?: number; h?: number}> = ({t, k = 1, w = W, h = H}) => (
  <svg style={{position: 'absolute', left: 0, top: 0}} width={w} height={h}>
    {RAIN.map((r, i) => { const y = (r.y + t * r.v) % (h + 100) - 50, x = ((r.x - t * 300) % (w + 200) + w + 200) % (w + 200) - 100; return <path key={i} d={`M ${x} ${y} l ${-r.l * 0.3} ${r.l}`} stroke="#C9D6E8" strokeWidth={3} opacity={0.5 * k} strokeLinecap="round" />; })}
  </svg>
);
const Bolt: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 || k >= 1 ? null : (
  <Svg><path d={`M ${x} ${y} l -40 140 l 50 -10 l -60 170 l 120 -200 l -55 10 l 45 -110 Z`} fill="#FFF3A0" stroke="#F2B93B" strokeWidth={4} opacity={1 - k} /></Svg>
);
// a nest of eggs. hatch 0..1 (cracks, then chicks)
export const NestG: React.FC<{x: number; y: number; s?: number; eggs?: number; hatch?: number; t?: number}> = ({x, y, s = 1, eggs = 3, hatch = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: eggs}).map((_, i) => { const ex = (i - (eggs - 1) / 2) * 22, wob = hatch > 0 && hatch < 0.6 ? Math.sin(t * 30 + i) * 6 : 0; return hatch < 0.6 ? (
      <g key={i} transform={`rotate(${wob} ${ex} -22)`}><ellipse cx={ex} cy={-22} rx={13} ry={17} fill="#F3EEDD" stroke={C.charcoal} strokeWidth={2} /><circle cx={ex - 4} cy={-26} r={2.5} fill="#9CC3D5" /><circle cx={ex + 4} cy={-18} r={2} fill="#9CC3D5" />{hatch > 0.25 && <path d={`M ${ex - 9} -22 l 5 -5 l 4 5 l 5 -5 l 4 5`} stroke={C.charcoal} strokeWidth={2} fill="none" />}</g>
    ) : (
      <g key={i}><circle cx={ex} cy={-30 - Math.abs(Math.sin(t * 6 + i)) * 4} r={13} fill={C.brick} stroke={C.charcoal} strokeWidth={2} /><circle cx={ex + 4} cy={-34} r={3} fill={C.charcoal} /><path d={`M ${ex + 10} -32 l 9 3 l -9 3 Z`} fill={C.mustard} /><path d={`M ${ex - 12} -16 Q ${ex} -6 ${ex + 12} -16`} fill="#F3EEDD" stroke={C.charcoal} strokeWidth={2} /></g>
    ); })}
    <path d="M -46 -16 Q 0 18 46 -16 L 40 -4 Q 0 26 -40 -4 Z" fill="#8A6040" stroke={C.charcoal} strokeWidth={2.5} />
    {[-30, -10, 10, 30].map((o, i) => <path key={i} d={`M ${o - 16} ${-10 + (i % 2) * 6} l 30 ${i % 2 ? -8 : 8}`} stroke="#6A4A30" strokeWidth={3} />)}
  </g>
);
export const Nest: React.FC<{x: number; y: number; s?: number; eggs?: number; hatch?: number; t?: number}> = (p) => <Svg><g filter={pf_()}><NestG {...p} /></g></Svg>;
// the tall nest tree. lean in degrees (falls toward +x). nests: which nests are still in the tree
export const NESTS: Pt[] = [[-170, -470], [150, -520], [-80, -620], [180, -360], [10, -700]];
export const NestTree: React.FC<{x: number; y: number; t: number; lean?: number; nests?: boolean[]; wind?: number}> = ({x, y, t, lean = 0, nests = [true, true, true, true, true], wind = 1}) => {
  const sway = Math.sin(t * 3) * 3 * wind;
  return (
    <Svg>
      <g transform={`rotate(${lean + sway} ${x} ${y})`} filter={pb_()}>
        <path d={`M ${x - 50} ${y} L ${x - 34} ${y - 640} L ${x + 34} ${y - 640} L ${x + 54} ${y} Z`} fill="#6A4A30" />
        {NESTS.map(([nx, ny], i) => <path key={i} d={`M ${x} ${y + ny + 40} L ${x + nx} ${y + ny + 4}`} stroke="#6A4A30" strokeWidth={18} strokeLinecap="round" />)}
        {[[-200, -720, 150], [120, -760, 160], [-40, -820, 140], [240, -640, 110], [-260, -600, 110]].map(([a, b, r], i) => <circle key={i} cx={x + a + Math.sin(t * 2 + i) * 6 * wind} cy={y + b} r={r} fill={i % 2 ? '#2F6A4A' : '#3F7D5A'} />)}
      </g>
      <g transform={`rotate(${lean + sway} ${x} ${y})`} filter={pf_()}>
        {NESTS.map(([nx, ny], i) => nests[i] && <NestG key={i} x={x + nx} y={y + ny} s={0.9} eggs={3} t={t} />)}
      </g>
    </Svg>
  );
};
export const Cave: React.FC<{x: number; y: number; nests?: number; t: number; hatch?: number}> = ({x, y, nests = 0, t, hatch = 0}) => (
  <Svg>
    <g filter={pb_()}>
      <path d={`M ${x - 260} ${y} C ${x - 250} ${y - 300}, ${x + 250} ${y - 300}, ${x + 260} ${y} Z`} fill="#7E7466" />
      <path d={`M ${x - 170} ${y} C ${x - 160} ${y - 210}, ${x + 160} ${y - 210}, ${x + 170} ${y} Z`} fill="#2A2420" />
    </g>
    <g filter={pf_()}>{Array.from({length: nests}).map((_, i) => <NestG key={i} x={x - 110 + (i % 3) * 110} y={y - 6 - Math.floor(i / 3) * 50} s={0.8} hatch={hatch} t={t} />)}</g>
  </Svg>
);
const Rainbow: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <Svg>{[C.brick, '#E8862F', C.mustard, '#9BC48A', '#9CC3D5', '#8B7BB8'].map((c, i) => <path key={i} d={`M ${x - 900 + i * 22} ${y} A ${900 - i * 22} ${700 - i * 22} 0 0 1 ${x + 900 - i * 22} ${y}`} stroke={c} strokeWidth={22} fill="none" opacity={0.6 * k} />)}</Svg>
);

// ======================= GARDEN (storm) =======================
const NT = 1150, LOWN: Pt = [1210, 640];
const TX = 420, ZX = 600, MX = 780, EX0 = 960;
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1100, cy: 560, z: 1.0}, {from: 1.0, cx: 1200, cy: 600, z: 2.6, push: 0.05}, {from: 3.2, cx: 900, cy: 760, z: 2.0}, {from: 5.8, cx: TX + 60, cy: 790, z: 2.6, push: 0.04}, {from: 8.4, cx: 1000, cy: 560, z: 1.1}], lt);
  const pull = Math.sin(t * 9) * 10;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 0, 0.6) || at(lt, 5.6, 6.0) ? Math.sin(t * 90) * 10 : 0}>
      <Night />
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun />
      <NestTree x={NT} y={GG} t={t} wind={2} />
      <Nest x={LOWN[0] + pull} y={LOWN[1]} eggs={3} t={t} />
      <Pip x={LOWN[0] - 40 + pull} y={LOWN[1] + 4} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" autoBlink />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" gesture={gest(at(lt, 6.2, 8.4), 'point')} autoBlink />
      <Zip x={ZX + (lt > 3 ? 200 : 0)} y={GG} scale={0.56} t={tc} running={at(lt, 3.0, 3.6)} mouth={mouthOf('zip', t, pf)} brow="worried" gesture={gest(at(lt, 3.6, 5.4), 'point')} autoBlink />
      <Bolt x={1500} y={-60} k={lt / 0.5} />
    </Garden>
  );
};

const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 600, z: 1.0}, {from: 0.6, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 3.4, cx: 1180, cy: 640, z: 2.2}, {from: 5.6, cx: LOWN[0], cy: LOWN[1] - 20, z: 3.6}, {from: 7.4, cx: EX0 + 40, cy: 760, z: 2.6},
    {from: 11.2, cx: MX, cy: 790, z: 2.8, push: 0.05}, {from: 15.0, cx: ZX + 100, cy: 780, z: 2.4}, {from: 16.6, cx: SN.x + 20, cy: 600, z: 2.4, push: 0.04}, {from: 18.8, cx: SN.x + 160, cy: 700, z: 2.0}, {from: 23.4, cx: TX + 80, cy: 790, z: 2.6, push: 0.05}, {from: 26.6, cx: 1000, cy: 600, z: 1.0}], lt);
  const zx = lt < 15.6 ? ZX : lt < 16.6 ? lerp(ZX, SN.x - 120, (lt - 15.6)) : lt < 23 ? SN.x - 120 : lerp(SN.x - 120, ZX, Math.min(1, (lt - 23)));
  return (
    <Garden t={t} cam={cam}>
      <Night />
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun />
      <NestTree x={NT} y={GG} t={t} wind={1} />
      <Nest x={LOWN[0]} y={LOWN[1]} eggs={3} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" gesture={gest(at(lt, 23.6, 25.4), 'point')} autoBlink />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="angry" gesture={gest(at(lt, 11.4, 13.4), 'point')} autoBlink />
      <Ellie x={EX0} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="worried" look={0.5} lookY={-0.6} autoBlink />
      <Pip x={1080} y={560 + Math.sin(t * 4) * 12} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" gesture={gest(at(lt, 3.6, 6), 'point')} autoBlink />
      <Zip x={zx} y={GG} scale={0.56} flip={at(lt, 16.6, 23)} t={tc} running={at(lt, 15.6, 16.6) || at(lt, 23, 24)} mouth={mouthOf('zip', t, pf)} brow={at(lt, 18.8, 23) ? 'up' : 'worried'} gesture={gest(at(lt, 19, 21.6), 'facepalm')} autoBlink />
      <Svg>{lt > 16 && [0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={SN.x + 70 + k * 60} y={SN.y - 40 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>
      <Bolt x={300} y={-80} k={(lt - 6.0) / 0.5} />
    </Garden>
  );
};

// ---------- ATTEMPT 1: ELLIE THE UMBRELLA ----------
const Umbrella: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1100, cy: 720, z: 2.0}, {from: 0.8, cx: 1120, cy: 700, z: 2.6, push: 0.04}, {from: 5.0, cx: 1080, cy: 560, z: 3.0}, {from: 7.4, cx: 1000, cy: 600, z: 1.0},
    {from: 10.4, cx: MX, cy: 790, z: 2.8, push: 0.05}, {from: 12.4, cx: 1100, cy: 640, z: 1.6}, {from: 15.6, cx: 1150, cy: 560, z: 2.4, push: 0.05}, {from: 17.4, cx: ZX, cy: 790, z: 2.8},
    {from: 19.2, cx: 1080, cy: 640, z: 1.5}, {from: 20.4, cx: 1080, cy: 680, z: 2.4, push: 0.06}, {from: 22.8, cx: 1080, cy: 700, z: 1.6}, {from: 26.0, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 29.0, cx: 1080, cy: 560, z: 1.0}, {from: 30.0, cx: 1100, cy: 560, z: 2.6}], lt);
  const ex = 1000;
  const lift = lt < 13.2 ? 0 : lt < 22.8 ? -Math.min(1, (lt - 13.2) / 1.2) * (160 + Math.sin(lt * 3) * 30) : 0;
  const ey = GG + lift;
  const flip = lt > 12.4;
  const leafRot = lt < 9.8 ? 0 : lt < 12.4 ? lerp(0, 60, (lt - 9.8) / 2.6) : 160 + Math.sin(lt * 4) * 20;
  const tip = {x: ex + 165, y: ey - 230};
  const pipBack = lt > 26;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 22.8, 23.3) ? Math.sin(t * 90) * 12 : 0}>
      <Night />
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun />
      <NestTree x={NT} y={GG} t={t} wind={lt > 9.8 && lt < 23 ? 2.5 : 1} />
      <Nest x={LOWN[0]} y={LOWN[1]} eggs={3} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 13 ? 'worried' : 'happy'} shock={at(lt, 13.6, 16) ? 0.6 : 0} gesture={gest(at(lt, 26.2, 28.4), 'point')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" shock={at(lt, 17.2, 19.4) ? 1 : 0} gesture={gest(at(lt, 17.4, 19), 'point')} autoBlink />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 10 ? 'worried' : 'happy'} shock={at(lt, 10.4, 12.4) ? 1 : 0} autoBlink />
      <Squash x={ex} y={ey} amount={at(lt, 22.8, 23.2) ? 0.4 : 0}>
        <Ellie x={ex} y={ey} scale={0.55} t={tc} talking={talking('ellie', t)} brow={lt > 13 && lt < 23 ? 'worried' : 'happy'} gesture="wave" earFlap={lt > 13 && lt < 22.8 ? 1 : 0} autoBlink />
      </Squash>
      <Svg><g filter={pf_()}><path d={`M ${tip.x} ${tip.y} l 0 -60`} stroke="#4E8A60" strokeWidth={8} /><g transform={`rotate(${leafRot} ${tip.x} ${tip.y - 60})`}><path d={`M ${tip.x - 170} ${tip.y - 60} Q ${tip.x} ${tip.y - 200} ${tip.x + 170} ${tip.y - 60} Q ${tip.x} ${tip.y - 100} ${tip.x - 170} ${tip.y - 60} Z`} fill="#5E9E6E" stroke={C.charcoal} strokeWidth={3} /><path d={`M ${tip.x} ${tip.y - 60} L ${tip.x} ${tip.y - 150}`} stroke="#3F7D5A" strokeWidth={4} /></g></g></Svg>
      <Pip x={pipBack ? 1150 : 1250} y={pipBack ? 560 : LOWN[1] - 30} scale={0.42} flip={!pipBack} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 5.0, 7.0), 'thumbsUp')} autoBlink />
      {lt > 13.2 && lt < 22.8 && <Speed x={ex - 150} y={ey - 120} dir={-1} s={0.7} />}
      {at(lt, 22.8, 23.6) && <Puff x={ex} y={GG} k={(lt - 22.8) / 0.8} />}
      <Bolt x={1600} y={-60} k={(lt - 15.0) / 0.5} />
    </Garden>
  );
};

// ======================= RIVERSIDE =======================
const RT = 380; // nest tree on the left bank
const LB = {t: -380, z: -200, m: -40, e: 160, p: 260};
const FloodLevel: React.FC<{k: number}> = ({k}) => k <= 10 ? null : <Svg><rect x={560} y={RW - 40 - k * 40} width={1120} height={60} fill="#4A7FA8" /></Svg>;
const Riverside: React.FC<{t: number; tc: number; cam: any; shake?: number; night?: number; lean?: number; nests?: boolean[]; cave?: number; hatch?: number; flood?: number; rainbow?: number; caveX?: number; children: React.ReactNode; front?: React.ReactNode}> = ({t, tc, cam, shake = 0, night = 1, lean = 0, nests, cave = 0, hatch = 0, flood = 0, rainbow = 0, caveX = 1980, children, front}) => (
  <RiverPlace t={t} cam={cam} shake={shake} front={<><WaterFront x0={600} x1={1640} t={t} />{front}</>}>
    {rainbow > 0 && <Rainbow x={1100} y={900} k={rainbow} />}
    {night > 0 && <Night k={night} />}
    <FloodLevel k={flood} />
    <NestTree x={RT} y={GG} t={t} lean={lean} nests={nests} wind={night > 0 ? 2 : 0.4} />
    <Cave x={caveX} y={GG} nests={cave} t={t} hatch={hatch} />
    {children}
  </RiverPlace>
);

// ---------- THE FLOOD ----------
const Flood: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 800, cy: 640, z: 1.0}, {from: 0.8, cx: LB.m, cy: 790, z: 2.8, push: 0.05}, {from: 3.0, cx: 900, cy: 900, z: 1.8}, {from: 5.6, cx: LB.p, cy: 700, z: 2.6, push: 0.05},
    {from: 7.8, cx: 1000, cy: 900, z: 2.4, dx: 160}, {from: 9.8, cx: LB.z + 200, cy: 790, z: 2.4}, {from: 12.0, cx: 420, cy: 820, z: 1.8, dx: 120}, {from: 14.6, cx: 560, cy: 800, z: 2.8, push: 0.05},
    {from: 18.6, cx: LB.t + 200, cy: 790, z: 2.4}, {from: 20.4, cx: 1240, cy: 920, z: 2.6}, {from: 22.0, cx: LB.e, cy: 760, z: 2.6, push: 0.04}, {from: 24.0, cx: 1260, cy: 930, z: 4.0, push: 0.05}, {from: 27.2, cx: LB.m + 100, cy: 780, z: 2.4}, {from: 29.4, cx: 600, cy: 700, z: 1.2}], lt);
  const nk = iv(lt, [5.0, 20.0], [0, 1]);
  const [nx, ny] = path([[560, RW - 20], [800, RW - 6], [1050, RW], [1250, RW + 4]], nk);
  const zx = lt < 9.8 ? LB.z : lt < 13.6 ? lerp(LB.z, 540, (lt - 9.8) / 3.8) : lt < 16.6 ? 540 : lerp(540, LB.z + 100, Math.min(1, (lt - 16.6) / 1));
  const eyes = iv(lt, [21.0, 22.0], [0, 1]);
  const scared = lt > 27.2;
  const sj = (base: number, i: number) => (scared && lt < 28.6 ? -Math.sin(((lt - 27.2) / 1.4) * Math.PI) * (40 + i * 8) : 0);
  return (
    <Riverside t={t} tc={tc} cam={cam} flood={iv(lt, [0, 6], [0, 1])} lean={3} shake={at(lt, 27.2, 27.8) ? Math.sin(t * 90) * 8 : 0}>
      <Nest x={nx} y={ny} eggs={3} t={t} />
      {eyes > 0 && <Svg>{[0, 1].map((i) => <g key={i}><circle cx={1240 + i * 46} cy={RW + 6} r={14} fill={`rgba(255,240,140,${0.35 * eyes})`} /><ellipse cx={1240 + i * 46} cy={RW + 6} rx={8} ry={9} fill="#F3E9A0" opacity={eyes} /><ellipse cx={1242 + i * 46} cy={RW + 6} rx={2.5} ry={7} fill={C.charcoal} opacity={eyes} /></g>)}</Svg>}
      <TurtelFront x={lt < 18.6 ? LB.t : lerp(LB.t, LB.t + 300, Math.min(1, (lt - 18.6) / 2))} y={GG + sj(0, 0)} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" shock={scared ? 1 : 0} autoBlink />
      <Squash x={zx} y={GG} amount={at(lt, 13.6, 14.0) ? 0.35 : 0}><Zip x={zx} y={GG + sj(0, 1)} scale={0.55} flip={lt > 16.6 && lt < 17.6} t={tc} running={at(lt, 9.8, 13.6)} mouth={mouthOf('zip', t, pf)} brow="worried" shock={at(lt, 13.6, 15) || scared ? 1 : 0} earLag={at(lt, 9.8, 13.6) ? 30 : 0} autoBlink /></Squash>
      <Mango x={LB.m} y={GG + sj(0, 2)} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="worried" shock={scared ? 1 : 0} gesture={gest(at(lt, 27.2, 29.4), 'point')} autoBlink />
      <Ellie x={LB.e} y={GG + sj(0, 3)} scale={0.5} t={tc} talking={talking('ellie', t)} brow="worried" look={0.8} autoBlink />
      <Pip x={LB.p + 120} y={700 + Math.sin(t * 4) * 10} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" gesture={gest(at(lt, 5.8, 7.6), 'point')} autoBlink />
      {scared && lt < 29 && <Bang x={600} y={520} k={(lt - 27.2) / 1.8} text="AAAH!" />}
      <Bolt x={900} y={-60} k={lt / 0.5} /><Bolt x={1500} y={-40} k={(lt - 21.4) / 0.5} />
    </Riverside>
  );
};

// ---------- COCO APPEARS ----------
const CocoScene: React.FC<P> = ({t, lt, tc, pf}) => {
  const front = (a: number, b: number) => at(lt, a, b);
  const cam = shotAt([{from: 0, cx: 1240, cy: 900, z: 2.4}, {from: 1.6, cx: 1100, cy: 880, z: 2.6, push: 0.04}, {from: 4.0, cx: 700, cy: 760, z: 1.3}, {from: 6.6, cx: LB.p + 60, cy: 700, z: 2.8},
    {from: 9.0, cx: 900, cy: 760, z: 2.8, push: 0.04}, {from: 13.4, cx: LB.z + 120, cy: 790, z: 2.6}, {from: 16.8, cx: 900, cy: 740, z: 3.0, push: 0.05}, {from: 21.4, cx: LB.e + 60, cy: 760, z: 2.6, push: 0.05}, {from: 24.6, cx: LB.t + 220, cy: 790, z: 2.6}, {from: 27.0, cx: 500, cy: 700, z: 1.3}], lt);
  const cx = lt < 1.0 ? 1180 : lt < 6.0 ? lerp(1180, 760, (lt - 1) / 5) : 760;
  const swim = lt < 1.0 ? lerp(1, 0.3, lt) : 0.3;
  const hasNest = lt < 8.0;
  const closeUp = front(9.0, 13.4) || front(16.8, 21.4);
  return (
    <Riverside t={t} tc={tc} cam={cam} flood={1} lean={3} front={closeUp ? <CocoFront x={900} y={RW - 30} scale={0.6} t={tc} mood={lt > 16.8 ? 'shy' : 'happy'} viseme={visemeAt(words, 'coco', t)} autoBlink /> : undefined}>
      {!closeUp && <Coco x={cx} y={RW - 10} scale={0.55} flip t={tc} swim={swim} mood={lt < 6 ? 'shy' : 'happy'} mouth={mouthOf('coco', t, pf) * 0.6} look={-0.6} autoBlink />}
      {hasNest && !closeUp ? <Nest x={cx - 180} y={RW - 40 + swim * 30} s={0.85} eggs={3} t={t} /> : !hasNest && <Nest x={560} y={GG - 4} eggs={3} t={t} />}
      <TurtelFront x={LB.t + 300} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 24 ? 'happy' : 'worried'} gesture={gest(at(lt, 24.8, 26.6), 'wave')} autoBlink />
      <Zip x={LB.z + 100} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" shock={lt < 6 ? 1 : 0} look={1} autoBlink />
      <Mango x={LB.m} y={GG} scale={0.6} t={tc} brow="up" shock={lt < 8 ? 1 : 0} autoBlink />
      <Ellie x={LB.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow={lt > 20 ? 'happy' : 'up'} look={1} autoBlink />
      <Pip x={LB.p + 160} y={lt < 7 ? 700 : GG - 20} scale={0.42} t={t} flap={lt < 7 ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
    </Riverside>
  );
};

// ---------- LOW: everyone runs away / the tree is falling ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 740, z: 3.0, push: 0.04}, {from: 4.0, cx: 900, cy: 700, z: 1.6}, {from: 6.2, cx: 1100, cy: 860, z: 2.2, dx: 300}, {from: 9.6, cx: RT, cy: 520, z: 1.3},
    {from: 10.6, cx: LB.p + 100, cy: 700, z: 2.8, push: 0.05}, {from: 13.0, cx: RT + 60, cy: 460, z: 2.0}, {from: 15.0, cx: LB.t + 220, cy: 790, z: 2.6, push: 0.04}, {from: 19.4, cx: LB.z + 120, cy: 790, z: 2.6}, {from: 21.4, cx: 800, cy: 700, z: 1.1}, {from: 23.2, cx: LB.m, cy: 790, z: 2.8, push: 0.05}, {from: 26.6, cx: 600, cy: 620, z: 1.0}], lt);
  const leaving = lt > 6.2;
  const cx = leaving ? lerp(760, 1500, (lt - 6.2) / 4) : 760;
  const lean = 3 + iv(lt, [9.6, 12], [0, 9]);
  const closeUp = lt < 6.2;
  return (
    <Riverside t={t} tc={tc} cam={cam} flood={1} lean={lean} shake={at(lt, 9.6, 10.4) ? Math.sin(t * 90) * 10 : 0} front={closeUp && lt < 4 ? <><CocoFront x={900} y={RW - 30} scale={0.6} t={tc} mood="sad" viseme={visemeAt(words, 'coco', t)} lookY={0.6} autoBlink /><WaterFront x0={600} x1={1640} t={t} /></> : undefined}>
      {!(closeUp && lt < 4) && <Coco x={cx} y={RW - 10} scale={0.55} flip={!leaving} t={tc} swim={leaving ? 0.6 : 0.3} mood="sad" mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />}
      <Nest x={560} y={GG - 4} eggs={3} t={t} />
      <TurtelFront x={LB.t + 300} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" look={-0.8} gesture={gest(at(lt, 15.2, 17), 'point')} autoBlink />
      <Zip x={LB.z + 100} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" autoBlink />
      <Mango x={LB.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" autoBlink />
      <Ellie x={LB.e} y={GG} scale={0.5} t={tc} brow="sad" autoBlink />
      <Pip x={LB.p + 160} y={lt < 10 ? GG - 20 : 680} scale={0.42} t={t} flap={lt > 10 ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow="worried" gesture={gest(at(lt, 10.8, 12.6), 'point')} look={-1} autoBlink />
      {at(lt, 9.6, 11) && <Bang x={RT + 80} y={260} k={(lt - 9.6) / 1.4} text="CRACK!" />}
      <Bolt x={RT + 300} y={-80} k={(lt - 9.6) / 0.5} />
    </Riverside>
  );
};

// ---------- THE PLAN ----------
const Plan: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 640, z: 1.6, dx: 200}, {from: 3.8, cx: 1250, cy: 880, z: 2.6}, {from: 6.0, cx: 960, cy: 720, z: 2.8, push: 0.04}, {from: 10.0, cx: 900, cy: 740, z: 3.0, push: 0.05},
    {from: 16.8, cx: LB.t + 220, cy: 790, z: 2.6, push: 0.04}, {from: 21.0, cx: 900, cy: 740, z: 3.2, push: 0.07}, {from: 24.0, cx: 400, cy: 640, z: 1.0}], lt);
  const pip = lt < 6 ? {x: lerp(LB.p + 160, 1150, lt / 3.5), y: 700 + Math.sin(t * 4) * 10} : {x: 1020, y: 720};
  const cx = lt < 3.8 ? 1500 : lt < 6.0 ? lerp(1500, 760, (lt - 3.8) / 2.2) : 760;
  const closeUp = at(lt, 6.0, 16.8) || at(lt, 21.0, 24.0);
  return (
    <Riverside t={t} tc={tc} cam={cam} flood={1} lean={12} front={closeUp ? <CocoFront x={900} y={RW - 30} scale={0.6} t={tc} mood={lt > 21 ? 'happy' : lt > 10 ? 'smug' : 'shy'} viseme={visemeAt(words, 'coco', t)} autoBlink /> : undefined}>
      {!closeUp && <Coco x={cx} y={RW - 10} scale={0.55} flip t={tc} swim={0.35} mood="shy" mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />}
      <Nest x={560} y={GG - 4} eggs={3} t={t} />
      <TurtelFront x={LB.t + 300} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 17, 19), 'point')} autoBlink />
      <Zip x={LB.z + 100} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 24, 26), 'thumbsUp')} autoBlink />
      <Mango x={LB.m} y={GG} scale={0.6} t={tc} brow="happy" autoBlink />
      <Ellie x={LB.e} y={GG} scale={0.5} t={tc} brow="happy" look={1} autoBlink />
      <Pip x={pip.x} y={pip.y} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(lt < 3, 'wave')} autoBlink />
    </Riverside>
  );
};

// ---------- THE RESCUE ----------
const TRIPS = [1.0, 9.0, 17.0];
const Rescue: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: RT, cy: 520, z: 1.8}, {from: 2.6, cx: 400, cy: 800, z: 2.2}, {from: 5.0, cx: 900, cy: 860, z: 2.2, dx: 500}, {from: 8.4, cx: 1800, cy: 800, z: 1.8},
    {from: 11.0, cx: 1500, cy: 820, z: 2.4, dx: 300}, {from: 14.4, cx: 1000, cy: 640, z: 1.0}, {from: 16.0, cx: 1100, cy: 760, z: 2.4}, {from: 19.0, cx: 1200, cy: 880, z: 2.6, dx: 300},
    {from: 21.4, cx: RT + 80, cy: 480, z: 1.6}, {from: 22.0, cx: LB.t + 220, cy: 790, z: 2.6, push: 0.06}, {from: 24.0, cx: RT + 120, cy: 460, z: 2.2}, {from: 25.6, cx: 700, cy: 620, z: 1.2}, {from: 28.4, cx: 900, cy: 880, z: 2.6}, {from: 31.4, cx: 700, cy: 600, z: 1.0}, {from: 34.4, cx: LB.e + 60, cy: 760, z: 2.6, push: 0.04}, {from: 37.0, cx: 900, cy: 600, z: 1.0}], lt);
  const trip = TRIPS.reduce((a, s, i) => (lt >= s ? i : a), -1);
  const tk = trip >= 0 ? lt - TRIPS[trip] : 0;
  // Coco shuttles 760 -> 1520 -> 760 every trip
  const cx = trip < 0 ? 760 : tk < 1.6 ? 760 : tk < 4.4 ? lerp(760, 1520, (tk - 1.6) / 2.8) : tk < 7.2 ? lerp(1520, 760, (tk - 4.4) / 2.8) : 760;
  const back = trip >= 0 && tk > 4.4 && tk < 7.2;
  const delivered = TRIPS.filter((s) => lt > s + 6.0).length + (lt > 33.6 ? 1 : 0);
  const inTree = [lt < 1.6, lt < 9.6, lt < 17.6, lt < 25.6, lt < 25.6];
  const lean = lt < 21.4 ? 12 : lt < 31.6 ? lerp(12, 34, (lt - 21.4) / 10) : lerp(34, 82, Math.min(1, (lt - 31.6) / 0.6));
  // the moving nest of this trip
  let mv: Pt | null = null;
  if (trip >= 0 && tk < 6.0) mv = tk < 0.6 ? path([[RT + NESTS[trip][0], GG + NESTS[trip][1]], [LB.e + 160, GG - 230]], tk / 0.6) : tk < 1.6 ? path([[LB.e + 160, GG - 230], [cx - 175, RW - 10]], (tk - 0.6)) : tk < 4.4 ? [cx + 175 * 0 - 175, RW - 10] : path([[1690, GG - 4], [1980, GG - 6]], (tk - 4.4) / 1.6);
  if (trip >= 0 && tk >= 1.6 && tk < 4.4) mv = [cx + 180, RW - 40];
  // last nest: Mango jumps with it
  const mj = jump(lt, {t0: 25.6, dur: 1.4, from: [RT + 60, GG - 520], to: [880, RW - 60], h: 160});
  const zipX = trip >= 0 && tk > 4.4 && tk < 6.0 ? lerp(1690, 1900, (tk - 4.4) / 1.6) : 1700;
  return (
    <Riverside t={t} tc={tc} cam={cam} flood={1} lean={lean} nests={inTree} cave={Math.min(5, delivered)} shake={at(lt, 31.6, 32.4) ? Math.sin(t * 90) * 14 : at(lt, 21.4, 22) ? Math.sin(t * 90) * 6 : 0}
      front={<>{at(lt, 31.6, 32.6) && <Puff x={900} y={RW} k={(lt - 31.6) / 1.0} color="#9CC3D5" r={50} />}{at(lt, 31.6, 32.8) && <Bang x={800} y={480} k={(lt - 31.6) / 1.2} text="SPLASH!" />}</>}>
      <Nest x={560} y={GG - 4} eggs={3} t={t} />
      <Coco x={cx} y={RW - 10} scale={0.55} flip={back} t={tc} swim={0.3} mood={lt > 30 ? 'happy' : 'smug'} mouth={0.15} autoBlink />
      {mv && <Nest x={mv[0]} y={mv[1]} s={0.85} eggs={3} t={t} />}
      <TurtelFront x={LB.t + 260} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" shock={at(lt, 21.4, 24) ? 0.7 : 0} gesture={gest(at(lt, 22.2, 24), 'point')} autoBlink />
      <Ellie x={LB.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(TRIPS.some((s) => at(lt, s, s + 1.6)), 'wave')} autoBlink />
      {lt < 25.6 ? <Mango x={RT + 60} y={GG - 520} scale={0.5} t={tc} mouth={mouthOf('mango', t, pf)} brow="worried" gesture={gest(TRIPS.some((s) => at(lt, s - 0.4, s + 0.6)), 'point')} autoBlink />
        : <Squash x={lt < 27 ? mj.x : 880} y={lt < 27 ? mj.y : RW - 60} amount={mj.squash}><Mango x={lt < 27 ? mj.x : 880} y={lt < 27 ? mj.y : RW - 60} scale={0.5} t={tc} mouth={mouthOf('mango', t, pf)} brow="worried" shock={lt < 28 ? 1 : 0} autoBlink /></Squash>}
      {at(lt, 25.6, 30.4) && <Nest x={lt < 27 ? mj.x + 50 : lerp(930, 870, (lt - 27) / 3.4)} y={lt < 27 ? mj.y - 140 : lerp(RW - 200, RW - 20, (lt - 27) / 3.4)} s={0.85} eggs={3} t={t} />}
      <Zip x={zipX} y={GG} scale={0.55} flip={false} t={tc} running={trip >= 0 && tk > 4.4 && tk < 6.0} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 11.6, 13.6), 'thumbsUp')} autoBlink />
      <Pip x={1180} y={640 + Math.sin(t * 4) * 12} scale={0.42} flip={Math.sin(lt * 0.8) > 0} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 16.2, 18.4), 'point')} autoBlink />
      <Bolt x={RT + 300} y={-80} k={(lt - 21.4) / 0.5} />
    </Riverside>
  );
};

// ---------- PAYOFF: morning, rainbow, hatching ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1750, cy: 560, z: 0.95}, {from: 1.0, cx: 1900, cy: 720, z: 2.6, push: 0.04}, {from: 5.8, cx: 1700, cy: 800, z: 2.0}, {from: 9.0, cx: 1560, cy: 880, z: 2.8, push: 0.05},
    {from: 12.4, cx: 2000, cy: 780, z: 2.4}, {from: 16.0, cx: 1560, cy: 880, z: 2.8, push: 0.07}, {from: 18.0, cx: 1850, cy: 760, z: 1.6}, {from: 20.6, cx: 1700, cy: 790, z: 2.8}, {from: 25.0, cx: 1840, cy: 790, z: 2.6, push: 0.04}, {from: 28.6, cx: 2380, cy: 900, z: 3.0, push: 0.05}, {from: 31.6, cx: 1900, cy: 600, z: 1.0}], lt);
  const smile = at(lt, 16.0, 18.2);
  const flinch = at(lt, 16.6, 19.0);
  const fj = (i: number) => (flinch ? -Math.sin(((lt - 16.6) / 2.4) * Math.PI) * (30 + i * 6) : 0);
  return (
    <Riverside t={t} tc={tc} cam={cam} night={0} lean={82} nests={[false, false, false, false, false]} cave={5} caveX={2380} hatch={iv(lt, [29.4, 31.4], [0, 1])} rainbow={1}>
      <Coco x={1440} y={RW - 10} scale={0.55} t={tc} swim={0.3} mood={smile ? 'happy' : lt > 9 ? 'shy' : 'happy'} mouth={smile ? 1 : mouthOf('coco', t, pf) * 0.7} autoBlink />
      <Mango x={1700} y={GG + fj(2)} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 20 ? 'up' : 'happy'} shock={flinch ? 1 : 0} autoBlink />
      <TurtelFront x={1840} y={GG + fj(0)} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" shock={flinch ? 0.8 : 0} gesture={gest(at(lt, 25.2, 27), 'wave')} look={-0.8} autoBlink />
      <Zip x={1980} y={GG + fj(1)} scale={0.55} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" shock={flinch ? 1 : 0} gesture={gest(at(lt, 5.8, 7.6), 'thumbsUp')} autoBlink />
      <Ellie x={2130} y={GG + fj(3)} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" earFlap={at(lt, 12.4, 14) ? 1 : 0} autoBlink />
      <Pip x={1900} y={600 + Math.sin(t * 4) * 10} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      {smile && <Svg>{[0, 1, 2, 3].map((i) => <text key={i} x={1560 + i * 40} y={GG - 200 - i * 12} fontSize={38} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">✦</text>)}</Svg>}
    </Riverside>
  );
};

// ---------- BUTTON: Snooze wakes up ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: SN.x + 20, cy: 600, z: 2.6, push: 0.03}, {from: 6.6, cx: SN.x - 80, cy: 720, z: 1.8}, {from: 9.0, cx: SN.x + 20, cy: 600, z: 3.0, push: 0.06}, {from: 12.4, cx: 1400, cy: 600, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} mouth={mouthOf('snooze', t, pf)} awake={iv(lt, [0.4, 1.2], [0, 0.8])} />
      <Svg><g filter={pf_()}>{[[1300, GG + 10], [1500, GG + 20], [1000, GG + 14]].map(([x, y], i) => <LeafG key={i} x={x} y={y} s={0.6} rot={i * 50} />)}<ellipse cx={1250} cy={GG + 30} rx={160} ry={14} fill="#9CC3D5" opacity={0.7} /></g></Svg>
      <Zip x={SN.x - 160} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" shock={at(lt, 7, 9) ? 1 : 0} gesture={gest(at(lt, 7.0, 9), 'point')} autoBlink />
      <Coco x={SN.x - 520} y={GG} scale={0.45} t={tc} mood="happy" autoBlink />
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Pip Learns a New Word 🦜" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, umbrella: Umbrella, flood: Flood, coco: CocoScene, low: Low, plan: Plan, rescue: Rescue, payoff: Payoff, button: Button, end: EndScene};
const STORMY = new Set(['cold', 'setup', 'umbrella', 'flood', 'coco', 'low', 'plan', 'rescue']);
const FLASHES: Record<string, number[]> = {cold: [0, 5.6], setup: [6.0], umbrella: [15.0], flood: [0.2, 21.4], low: [9.6], plan: [0.4], rescue: [21.4]};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const StormEpisode: React.FC = () => {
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
  const light = (FLASHES[sc.id] || []).reduce((a, s) => (lt >= s && lt < s + 0.35 ? Math.max(a, (Math.floor((lt - s) / 0.07) % 2 ? 0.25 : 0.6) * (1 - (lt - s) / 0.35)) : a), 0);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {STORMY.has(sc.id) && <RainFX t={t} />}
      {light > 0 && <AbsoluteFill style={{background: 'rgba(244,248,255,1)', opacity: light}} />}
      {sc.id === 'cold' && lt > 0.6 && lt < 3.6 && <Tag text="STORM NIGHT ⛈️ SAVE THE NESTS!" lt={lt} t0={0.6} size={64} />}
      {sc.id === 'payoff' && lt < 1.0 && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><span style={{background: C.cream, padding: '14px 44px', fontFamily: F, fontWeight: 800, fontSize: 96, color: C.charcoal, transform: `scale(${pop(lt, 0, 0.3)}) rotate(-3deg)`}}>NEXT MORNING ☀️</span></AbsoluteFill>}
      {sc.id === 'button' && lt > 12.0 && <Tag text="Tag a friend who sleeps through EVERYTHING 😴" lt={lt} t0={12.0} size={54} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Coco in the dark flood water with a nest of eggs in his mouth, lightning, Pip shocked.
export const StormEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Riverside t={t} tc={t} cam={{cx: 1060, cy: 880, z: 3.0}} flood={1} lean={8}>
        <Coco x={1200} y={RW - 10} scale={0.62} flip t={t} swim={0.25} mood="shy" look={-0.6} />
        <Nest x={1200 - 205} y={RW - 50} s={1.1} eggs={3} t={t} />
        <Bolt x={1380} y={560} k={0.1} />
      </Riverside>
      <RainFX t={t} />
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 120, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>CROCODILE?!</span></div>
      <div style={{position: 'absolute', right: 60, bottom: 60}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 78, padding: '6px 30px', transform: 'rotate(2deg)'}}>SAVE THE EGGS 🥚</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
