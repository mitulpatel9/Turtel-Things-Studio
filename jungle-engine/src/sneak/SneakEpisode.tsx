// Fri 4 Dec main episode (5:00, 1920x1080): "Ellie Tries to Sneak Past Sleeping Leo". Pairs with the Short "POV: An Elephant Trying to Be Quiet".
// 12 scenes in 6 places (night bridge, dusk clearing, riverbank, under the bridge, Star Hill, + intro/end screen), ~140 camera shots.
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Leo} from '../cast/Leo';
import {JungleMorning} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops, wobble} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; };
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
export type P = {t: number; lt: number; tc: number; pf: number};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.max(0, Math.min(1, k));
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>{children}</svg>;
export const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>;
const Big: React.FC<{c: string}> = ({c}) => <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: c}} />;
export const at = (lt: number, a: number, b: number) => lt >= a && lt < b;
// decaying bounce after each BOOM (px)
export const bounceAt = (lt: number, booms: number[], amp = 34) => booms.reduce((s, b) => (lt >= b ? s + amp * Math.exp(-(lt - b) * 4) * Math.cos((lt - b) * 20) : s), 0);
// Ellie stomp: lift before each step, slam + squash on the step
export const stomp = (lt: number, steps: number[]) => {
  let dy = 0, sq = 0;
  for (const s of steps) {
    if (lt > s - 0.4 && lt < s) dy -= 34 * Math.sin(((lt - (s - 0.4)) / 0.4) * Math.PI / 2);
    if (lt >= s && lt < s + 0.5) sq += 0.45 * Math.exp(-(lt - s) * 8) * Math.cos((lt - s) * 18);
  }
  return {dy, sq};
};

// ---------------- shared bits ----------------
export const Zs: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => <Svg>{[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <text key={i} x={x + k * 80 * s} y={y - k * 160 * s} fontSize={(40 + k * 30) * s} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>;
const Notes: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <Svg>{[0, 1, 2, 3].map((i) => { const k = (t * 0.8 + i / 4) % 1; return <text key={i} x={x + 30 + k * 260 * (i % 2 ? 1 : -0.4)} y={y - 30 - k * 120 + Math.sin(k * 9) * 20} fontSize={58} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} paintOrder="stroke" opacity={1 - k}>♪</text>; })}</Svg>;
const SnoreBubble: React.FC<{x: number; y: number; t: number; s?: number; on?: boolean}> = ({x, y, t, s = 1, on = true}) => !on ? null : <Svg><circle cx={x} cy={y} r={(10 + 26 * Math.abs(Math.sin(t * 1.6))) * s} fill="rgba(200,230,255,0.55)" stroke="#9CC3D5" strokeWidth={3} /></Svg>;
export const Puff: React.FC<{x: number; y: number; k: number; color?: string; r?: number}> = ({x, y, k, color = '#E8DCC4', r = 30}) => k <= 0 || k >= 1 ? null : (
  <Svg><g opacity={1 - k}>{[-1, 0, 1].map((i) => <circle key={i} cx={x + i * 60 * (0.5 + k)} cy={y - 20 - Math.abs(i) * 10 - k * 40} r={r + k * 40} fill={color} stroke={C.charcoal} strokeWidth={3} />)}</g></Svg>
);
export const Speed: React.FC<{x: number; y: number; dir: number; s?: number}> = ({x, y, dir, s = 1}) => <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${x - dir * 80 * s} ${y - 80 * s + i * 40 * s} l ${-dir * 130 * s} 0`} stroke={C.cream} strokeWidth={7} strokeLinecap="round" />)}</Svg>;
export const Bang: React.FC<{x: number; y: number; k: number; text?: string}> = ({x, y, k, text = 'BOOM!'}) => k <= 0 || k >= 1 ? null : (
  <div style={{position: 'absolute', left: x - 200, top: y - 60, width: 400, textAlign: 'center', transform: `scale(${0.6 + 0.6 * Math.min(1, k * 4)}) rotate(-6deg)`, opacity: k > 0.7 ? (1 - k) / 0.3 : 1}}>
    <span style={{fontFamily: F, fontWeight: 800, fontSize: 92, color: C.mustard, WebkitTextStroke: `4px ${C.charcoal}`}}>{text}</span>
  </div>
);
const Firefly: React.FC<{x: number; y: number; t: number; n?: number; spread?: number}> = ({x, y, t, n = 8, spread = 600}) => (
  <Svg>{Array.from({length: n}).map((_, i) => { const px = x + Math.sin(t * 0.7 + i * 2.3) * spread * 0.5 + (i - n / 2) * spread / n, py = y + Math.cos(t * 0.9 + i * 1.7) * 80; const a = 0.5 + 0.5 * Math.sin(t * 3 + i); return <g key={i}><circle cx={px} cy={py} r={16} fill={`rgba(255,240,140,${0.25 * a})`} /><circle cx={px} cy={py} r={5} fill="#FFF3A0" opacity={0.6 + 0.4 * a} /></g>; })}</Svg>
);
// 3-layer picnic cake: mango, banana, coconut
export const Cake: React.FC<{x: number; y: number; s?: number; rot?: number; bites?: number}> = ({x, y, s = 1, rot = 0, bites = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}>
      <ellipse cx={0} cy={4} rx={86} ry={14} fill="#E9E2D2" stroke={C.charcoal} strokeWidth={3} />
      <rect x={-70} y={-44} width={140} height={44} rx={8} fill="#F2B93B" stroke={C.charcoal} strokeWidth={3} />
      <rect x={-58} y={-82} width={116} height={40} rx={8} fill="#F7E3A0" stroke={C.charcoal} strokeWidth={3} />
      <rect x={-46} y={-116} width={92} height={36} rx={8} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} />
      <path d="M -46 -104 q 10 14 20 0 q 10 14 20 0 q 10 14 20 0 q 10 14 20 0 q 6 8 6 0" fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} />
      <path d="M -6 -118 q 14 -26 30 -8 q -14 6 -30 8 Z" fill="#E8862F" stroke={C.charcoal} strokeWidth={3} />
      <circle cx={-14} cy={-124} r={10} fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
      {bites > 0 && <circle cx={64} cy={-34} r={26 * bites} fill={C.cream} />}
    </g>
  </Svg>
);
// Ellie with the cake on her back (cake moves with her)
export const EllieCake: React.FC<{x: number; y: number; s: number; flip?: boolean; t: number; dy?: number; sq?: number; cake?: boolean; children?: React.ReactNode} & Record<string, any>> = ({x, y, s, flip, t, dy = 0, sq = 0, cake = true, children, ...rest}) => (
  <Squash x={x} y={y} amount={sq}>
    <Ellie x={x} y={y + dy} scale={s} flip={flip} t={t} {...rest} />
    {cake && <Cake x={x + (flip ? 30 : -30) * s} y={y + dy - 300 * s} s={s * 0.9} rot={Math.sin(t * 3) * 3 + wobble(t, 0, 0)} />}
    {children}
  </Squash>
);
// Bush disguise over Ellie: n leaves left (0..14)
const BUSH_LEAVES = Array.from({length: 16}).map((_, i) => ({a: (i / 16) * Math.PI * 2, r: i % 2 ? 1 : 0.8}));
export const BushSuit: React.FC<{x: number; y: number; s: number; n: number; t: number}> = ({x, y, s, n, t}) => (
  <Svg>
    <g filter={pb_()}>
      {BUSH_LEAVES.slice(0, Math.max(0, Math.round(n))).map((l, i) => {
        const cx = x + (-10 + Math.cos(l.a) * 190 * l.r) * s, cy = y + (-200 + Math.sin(l.a) * 120 * l.r) * s;
        return <circle key={i} cx={cx + Math.sin(t * 6 + i) * 3} cy={cy} r={70 * s} fill={i % 3 === 0 ? '#3F7D5A' : i % 3 === 1 ? '#4E8A60' : '#5E9E6E'} />;
      })}
      {n > 6 && <circle cx={x + 140 * s} cy={y - 320 * s} r={66 * s} fill="#4E8A60" />}
      {n > 10 && <circle cx={x - 40 * s} cy={y - 330 * s} r={80 * s} fill="#5E9E6E" />}
    </g>
  </Svg>
);
export const FallingLeaves: React.FC<{x: number; y: number; t: number; t0: number; n?: number}> = ({x, y, t, t0, n = 6}) => (
  <Svg>{Array.from({length: n}).map((_, i) => { const k = t - t0 - i * 0.5; if (k < 0 || k > 2.2) return null; return <ellipse key={i} cx={x + Math.sin(k * 4 + i) * 40 + (i - n / 2) * 30} cy={y + k * 120} rx={26} ry={11} fill="#5E9E6E" transform={`rotate(${k * 200 + i * 40} ${x + Math.sin(k * 4 + i) * 40 + (i - n / 2) * 30} ${y + k * 120})`} filter={pf_()} />; })}</Svg>
);

// ======================= PLACE 1: THE NIGHT BRIDGE =======================
export const BX0 = 400, BX1 = 1520, DY = 786, SAG = 26, GY = 792, RIVER = 930, LX = 960;
export const deckY = (x: number, b = 0) => (x < BX0 || x > BX1 ? GY : DY + (SAG + b) * Math.sin(Math.PI * (x - BX0) / (BX1 - BX0)));
const STARS = Array.from({length: 60}).map((_, i) => ({x: ((i * 397) % 3600) - 900, y: ((i * 211) % 560) - 300, r: 2 + (i % 3)}));
const NightSky: React.FC<{t: number; moon?: [number, number]}> = ({t, moon = [1480, 170]}) => (
  <>
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, #141E3A 0%, #22325A 40%, #3C5680 62%, #5E7698 75%, #2B3F55 100%)'}} />
    <Svg>
      {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF8DC" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i))} />)}
      <circle cx={moon[0]} cy={moon[1]} r={150} fill="rgba(255,248,220,0.12)" />
      <g filter={pb_()}><circle cx={moon[0]} cy={moon[1]} r={92} fill="#FBF3D5" /><circle cx={moon[0] - 26} cy={moon[1] - 18} r={16} fill="#EDE2BC" /><circle cx={moon[0] + 30} cy={moon[1] + 22} r={11} fill="#EDE2BC" /></g>
    </Svg>
  </>
);
const Lanterns: React.FC<{x0: number; x1: number; y: number; t: number; swing?: number}> = ({x0, x1, y, t, swing = 0}) => (
  <Svg>
    <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + 60} ${x1} ${y}`} stroke="#2a2a2a" strokeWidth={3} fill="none" />
    {Array.from({length: 9}).map((_, i) => { const k = (i + 0.5) / 9, x = x0 + (x1 - x0) * k, yy = y + 4 * 60 * k * (1 - k) / 2 * 2; const r = Math.sin(t * 2 + i) * 4 + swing * Math.sin(t * 12 + i) * 30; const c = ['#F2B93B', '#E8862F', '#C8553D', '#F7E3A0'][i % 4];
      return <g key={i} transform={`rotate(${r} ${x} ${yy})`}><circle cx={x} cy={yy + 30} r={34} fill={c} opacity={0.25} /><rect x={x - 14} y={yy + 10} width={28} height={36} rx={10} fill={c} stroke={C.charcoal} strokeWidth={3} /></g>; })}
  </Svg>
);
const StarHillFar: React.FC<{t: number}> = ({t}) => (
  <>
    <Svg><g filter={pb_()}><path d="M 1500 900 C 1800 640, 2050 430, 2300 420 C 2560 410, 2800 600, 3200 900 Z" fill="#2F5A4A" /></g></Svg>
    <Lanterns x0={2080} x1={2520} y={380} t={t} />
  </>
);
const FarTrees: React.FC = () => (
  <Svg><g filter={pb_()}>
    {[-700, -420, -150, 1700, 2650, 2950].map((x, i) => <g key={i}><rect x={x - 22} y={420} width={44} height={420} fill="#2B2B33" /><circle cx={x} cy={420} r={150 + (i % 2) * 30} fill={i % 2 ? '#1F3B34' : '#244539'} /><circle cx={x - 90} cy={500} r={100} fill="#1F3B34" /></g>)}
    <path d="M -1500 760 C -900 640, -300 700, 200 740 L 200 1000 L -1500 1000 Z" fill="#203A33" />
  </g></Svg>
);
const River: React.FC<{t: number; y?: number; moonX?: number}> = ({t, y = RIVER, moonX = 1480}) => (
  <Svg>
    <rect x={-2500} y={y} width={8000} height={1400} fill="#24406A" />
    <rect x={-2500} y={y} width={8000} height={50} fill="#2F5482" />
    {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={moonX + Math.sin(t * 2 + i) * 14} cy={y + 30 + i * 18} rx={90 - i * 5} ry={4} fill="#FBF3D5" opacity={0.55 - i * 0.03} />)}
    {Array.from({length: 26}).map((_, i) => { const x = ((i * 233 + t * 40) % 3600) - 900; return <path key={i} d={`M ${x} ${y + 60 + (i % 5) * 40} q 30 -10 60 0`} stroke="#5E86B8" strokeWidth={4} fill="none" />; })}
  </Svg>
);
const Banks: React.FC = () => (
  <Svg><g filter={pb_()}>
    <path d={`M -2500 ${GY} L ${BX0 + 10} ${GY} C ${BX0 + 60} ${GY + 40}, ${BX0 + 60} ${RIVER + 20}, ${BX0 + 120} ${RIVER + 60} L -2500 ${RIVER + 60} Z`} fill="#3E6B48" />
    <path d={`M 5000 ${GY} L ${BX1 - 10} ${GY} C ${BX1 - 60} ${GY + 40}, ${BX1 - 60} ${RIVER + 20}, ${BX1 - 120} ${RIVER + 60} L 5000 ${RIVER + 60} Z`} fill="#3E6B48" />
    <rect x={-2500} y={GY} width={2900} height={14} fill="#4F7F57" /><rect x={BX1} y={GY} width={3500} height={14} fill="#4F7F57" />
  </g></Svg>
);
const Bridge: React.FC<{b?: number; broken?: boolean; front?: boolean}> = ({b = 0, broken, front}) => {
  const n = 30, rail = (dy: number) => `M ${BX0} ${DY - 110 + dy} Q ${(BX0 + BX1) / 2} ${DY - 110 + dy + (SAG + b) * 2} ${BX1} ${DY - 110 + dy}`;
  if (front) return <Svg><path d={rail(10)} stroke="#B98A56" strokeWidth={8} fill="none" /></Svg>;
  return (
    <Svg>
      <g filter={pf_()}>
        {[BX0, BX1].map((x) => <g key={x}><rect x={x - 14} y={DY - 140} width={28} height={170} rx={6} fill="#7a5a3a" stroke={C.charcoal} strokeWidth={3} /><circle cx={x} cy={DY - 140} r={18} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /></g>)}
        <path d={rail(0)} stroke="#A57A48" strokeWidth={8} fill="none" />
        {Array.from({length: n}).map((_, i) => { const x = BX0 + ((i + 0.5) / n) * (BX1 - BX0); if (broken && i === 6) return null; const y = deckY(x, b); return <g key={i}><line x1={x} y1={y} x2={x} y2={DY - 110 + (y - DY) * 2 + (y - DY)} stroke="#A57A48" strokeWidth={3} opacity={0.6} /><rect x={x - 17} y={y - 8} width={34} height={18} rx={3} fill={i % 2 ? '#9C6B3E' : '#B07B48'} stroke={C.charcoal} strokeWidth={2.5} transform={`rotate(${(i - n / 2) * 0.4} ${x} ${y})`} /></g>; })}
        {broken && <path d={`M ${BX0 + 6.5 * (BX1 - BX0) / n - 17} ${deckY(BX0 + 6.5 * (BX1 - BX0) / n, b) + 30} l 12 40 l 14 -8 l 6 34`} stroke="#9C6B3E" strokeWidth={10} fill="none" />}
      </g>
    </Svg>
  );
};
// Leo asleep on his back across the bridge (eyes closed, snore bubble, Zs)
export const SleepLeo: React.FC<{t: number; tc: number; b?: number; dy?: number; eye?: number; mouth?: number; smile?: boolean; snore?: boolean; awake?: boolean; tailUp?: number}> = ({t, tc, b = 0, dy = 0, eye = 0, mouth = 0, smile, snore = true, awake}) => {
  const y = deckY(LX, b) - 8 + dy, s = 0.55;
  const breathe = Math.sin(t * 1.6) * 0.03;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${LX}px ${y}px`, transform: `scale(${1 + breathe}, ${1 - breathe})`}}>
        <Leo x={LX + 20} y={y - 95} scale={s} t={tc} tilt={-84} blink={!awake && eye < 0.5} mouth={mouth} brow={smile ? 'happy' : awake ? 'up' : undefined} shock={awake ? 1 : 0} />
      </div>
      {snore && !awake && <SnoreBubble x={LX - 150} y={y - 110} t={t} />}
      {snore && !awake && <Zs x={LX - 120} y={y - 160} t={t} />}
    </>
  );
};
type BW = {t: number; tc: number; cam: {cx: number; cy: number; z: number}; shake?: number; b?: number; broken?: boolean; children: React.ReactNode; leo?: React.ReactNode; front?: React.ReactNode; rot?: number; vw?: number; vh?: number};
export const BridgeWorld: React.FC<BW> = ({t, cam, shake = 0, b = 0, broken, children, leo, front, rot = 0, vw = W, vh = H}) => (
  <Camera W={vw} H={vh} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake} rot={rot}>
    <NightSky t={t} />
    <StarHillFar t={t} />
    <FarTrees />
    <River t={t} />
    <Banks />
    <Bridge b={b} broken={broken} />
    {leo}
    {children}
    {front}
    <Svg><rect x={-2500} y={-2000} width={8000} height={5000} fill="rgba(30,40,90,0.12)" /></Svg>
  </Camera>
);
// Snooze on a branch on the far side
export const SNZ = {x: 2160, y: 610};
export const SnoozeBranch: React.FC<{t: number; tc: number; mouth?: number; yawn?: number; awake?: number}> = ({t, tc, mouth = 0, yawn = 0, awake = 0}) => (
  <>
    <Svg><g filter={pb_()}><rect x={2250} y={380} width={60} height={440} fill="#5a4030" /><path d={`M 2280 ${SNZ.y + 4} L 1990 ${SNZ.y - 6} L 1990 ${SNZ.y + 14} L 2280 ${SNZ.y + 26} Z`} fill="#6a4a30" /><circle cx={2280} cy={360} r={170} fill="#2F5E45" /><circle cx={2170} cy={420} r={110} fill="#28503B" /></g></Svg>
    <Snooze x={SNZ.x} y={SNZ.y} scale={0.5} t={tc} mouth={Math.max(mouth, yawn)} awake={awake} />
    {yawn > 0.05 && <Svg><ellipse cx={SNZ.x + 134 * 0.5} cy={SNZ.y - 22} rx={6 * yawn} ry={8 * yawn} fill="#5a2a22" stroke={C.charcoal} strokeWidth={2} /></Svg>}
  </>
);

// positions on the bridge world
const NEAR = {e: 230, z: 30, t: -80, m: -200, p: -60};
export const FAR = {z: 1650, m: 1790, t: 1930, p: 1545};

// ---------------- SCENE: COLD OPEN ----------------
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 380, cy: 700, z: 2.3, push: 0.05}, {from: 2.1, cx: 820, cy: 660, z: 1.2}, {from: 3.4, cx: 330, cy: 640, z: 2.7, push: 0.04},
    {from: 7.0, cx: 1720, cy: 690, z: 2.6}, {from: 8.2, cx: 1580, cy: 600, z: 3.0}, {from: 9.3, cx: 960, cy: 700, z: 2.5, push: 0.05}, {from: 10.6, cx: 960, cy: 620, z: 1.05},
  ], lt);
  const st = stomp(lt, [2.1]);
  const b = bounceAt(lt, [2.1]);
  const hop = lt > 2.1 && lt < 2.6 ? -Math.sin(((lt - 2.1) / 0.5) * Math.PI) * 70 : 0;
  const zipHop = lt > 2.2 && lt < 2.7 ? -Math.sin(((lt - 2.2) / 0.5) * Math.PI) * 90 : 0;
  return (
    <BridgeWorld t={t} tc={tc} cam={cam} b={b} shake={at(lt, 2.1, 2.6) ? Math.sin(t * 90) * 14 * (2.6 - lt) : 0}
      leo={<SleepLeo t={t} tc={tc} b={b} dy={hop} snore={!at(lt, 2.1, 8.8)} />}>
      <EllieCake x={270} y={GY} s={0.5} t={tc} dy={st.dy} sq={st.sq} talking={talking('ellie', t)} brow={lt > 2.1 ? 'worried' : 'up'} look={lt > 2.3 && lt < 3.4 ? 0.8 : 0} autoBlink />
      {at(lt, 2.1, 2.6) && <Puff x={380} y={GY} k={(lt - 2.1) / 0.5} />}
      <Bang x={520} y={560} k={(lt - 2.1) / 0.9} />
      <Zip x={FAR.z} y={GY + zipHop} scale={0.48} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 2.1 ? 1 : 0} brow="angry" />
      <Mango x={FAR.m} y={GY} scale={0.48} flip t={tc} shock={lt > 2.1 ? 1 : 0} autoBlink />
      <TurtelFront x={FAR.t} y={GY} scale={0.5} t={tc} shock={lt > 2.1 ? 0.6 : 0} autoBlink />
      <Pip x={FAR.p} y={DY - 160} scale={0.42} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 8 ? 'angry' : undefined} gesture={at(lt, 8.2, 9.4) ? 'point' : undefined} />
      {lt > 3.4 && lt < 7 && <Sweat x={430} y={560} t={t} />}
    </BridgeWorld>
  );
};

// ---------------- SCENE: SETUP (dusk clearing) ----------------
const TA = {x: 700, y: 990}, ZA = {x: 920, y: 970}, MA = {x: 1160, y: 975}, EA = {x: 1480, y: 985}, CK = {x: 1700, y: 930};
const Dusk: React.FC<{t: number; cam: {cx: number; cy: number; z: number}; shake?: number; children: React.ReactNode}> = ({t, cam, shake = 0, children}) => (
  <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Big c="#F3E9D2" />
    <JungleMorning camX={-80} t={t} />
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, rgba(232,134,47,0.35) 0%, rgba(200,85,61,0.18) 60%, rgba(60,40,80,0.15) 100%)'}} />
    <div style={{position: 'absolute', left: -2500, top: 1000, width: 8000, height: 1400, background: '#5E8F50'}} />
    <Svg><g filter={pf_()}><rect x={CK.x - 70} y={CK.y} width={140} height={60} rx={10} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={CK.x} cy={CK.y} rx={78} ry={18} fill="#B07B48" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
    {children}
  </Camera>
);
const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1100, cy: 640, z: 1.05}, {from: 0.7, cx: TA.x, cy: 760, z: 2.4, push: 0.04}, {from: 3.4, cx: ZA.x, cy: 820, z: 2.6}, {from: 5.4, cx: MA.x, cy: 830, z: 2.6},
    {from: 6.8, cx: 1560, cy: 760, z: 1.8}, {from: 8.4, cx: 1640, cy: 780, z: 2.6, push: 0.05}, {from: 13.1, cx: MA.x, cy: 820, z: 3.0, push: 0.06}, {from: 15.0, cx: 960, cy: 600, z: 1.15},
    {from: 16.4, cx: 560, cy: 880, z: 2.8}, {from: 19.7, cx: TA.x, cy: 760, z: 2.6, push: 0.04}, {from: 22.2, cx: ZA.x, cy: 820, z: 2.6}, {from: 24.4, cx: MA.x, cy: 820, z: 2.5}, {from: 26.6, cx: 1100, cy: 660, z: 1.15},
  ], lt);
  const reveal = lt > 8.3;
  const pipJ = jump(lt, {t0: 14.9, dur: 0.8, from: [-200, 300], to: [560, 960], h: -100, antic: 0.01});
  const bad = lt > 16.6;
  const zh = hops(lt, {speed: 2.4, h: 26});
  return (
    <Dusk t={t} cam={cam} shake={at(lt, 15.7, 16.1) ? Math.sin(t * 90) * 8 : 0}>
      <Cake x={CK.x} y={CK.y} s={0.85} />
      {!reveal && <Svg><g filter={pf_()} transform={`translate(${CK.x} ${CK.y})`}><path d="M -90 4 C -90 -150, 90 -150, 90 4 Z" fill="#C8553D" stroke={C.charcoal} strokeWidth={3} /><circle cx={0} cy={-128} r={10} fill={C.cream} /></g></Svg>}
      {at(lt, 8.3, 9.4) && <Svg>{[0, 1, 2, 3, 4].map((i) => <text key={i} x={CK.x - 120 + i * 60} y={CK.y - 150 - ((lt - 8.3) * 120 + i * 13) % 80} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">✦</text>)}</Svg>}
      <Ellie x={EA.x} y={EA.y} scale={0.55} t={tc} talking={talking('ellie', t)} brow={bad ? 'worried' : 'happy'} gesture={at(lt, 8.4, 12.6) ? 'point' : undefined} autoBlink earFlap={at(lt, 8.3, 9) ? 1 : 0} />
      <Mango x={MA.x} y={MA.y} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={at(lt, 13, 16) ? 'sad' : bad ? 'worried' : 'happy'} shock={at(lt, 15.6, 17) ? 1 : 0} gesture={at(lt, 5.6, 7) ? 'point' : undefined} tailWag={Math.sin(t * 5) * 12} autoBlink />
      {at(lt, 13.1, 16.2) && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${MA.x + 70 + i * 34} ${MA.y - 220 + ((lt * 140 + i * 40) % 90)} c 6 10 6 16 0 20 c -6 -4 -6 -10 0 -20 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
      <Squash x={ZA.x} y={ZA.y} amount={at(lt, 3.4, 5.4) ? zh.squash : 0}>
        <Zip x={ZA.x} y={ZA.y + (at(lt, 3.4, 5.4) ? zh.y : 0)} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} brow={bad ? 'worried' : 'happy'} shock={at(lt, 15.6, 17) ? 1 : 0} gesture={at(lt, 3.6, 5.2) ? 'point' : undefined} autoBlink />
      </Squash>
      <TurtelFront x={TA.x} y={TA.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={bad ? 'worried' : 'happy'} gesture={at(lt, 0.8, 2.6) ? 'wave' : undefined} shock={at(lt, 15.6, 17) ? 0.6 : 0} autoBlink />
      <Squash x={pipJ.x} y={pipJ.y} amount={pipJ.squash}><Pip x={pipJ.x} y={pipJ.y} scale={0.5} t={t} flap={pipJ.air ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={bad ? 'worried' : undefined} gesture={at(lt, 16.6, 19.6) ? 'point' : undefined} /></Squash>
      {at(lt, 15.7, 16.3) && <Puff x={560} y={970} k={(lt - 15.7) / 0.6} color="#9BC48A" />}
      {at(lt, 15.7, 17.2) && <Stars x={560} y={800} t={t} r={50} />}
    </Dusk>
  );
};

// ---------------- SCENE: THE PROBLEM ----------------
const Problem: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1000, cy: 560, z: 0.78, push: 0.05}, {from: 1.6, cx: LX, cy: 700, z: 2.4, push: 0.05}, {from: 2.8, cx: -20, cy: 650, z: 1.9}, {from: 5.2, cx: 960, cy: 640, z: 1.2},
    {from: 7.8, cx: 1680, cy: 700, z: 2.4}, {from: 9.3, cx: -160, cy: 620, z: 2.0}, {from: 10.4, cx: 960, cy: 560, z: 1.0}, {from: 12.6, cx: -40, cy: 560, z: 2.2},
    {from: 13.4, cx: 960, cy: 540, z: 1.0}, {from: 15.0, cx: -80, cy: 700, z: 2.4}, {from: 16.0, cx: 520, cy: 700, z: 1.7, dx: 60}, {from: 17.8, cx: 1500, cy: 700, z: 2.3},
    {from: 21.4, cx: 1720, cy: 650, z: 1.8}, {from: 22.4, cx: 200, cy: 640, z: 2.6, push: 0.05}, {from: 26.9, cx: FAR.p, cy: 600, z: 2.8}, {from: 28.0, cx: 1680, cy: 700, z: 2.4},
  ], lt);
  // Zip hops over Leo
  const zj = lt < 7.6 ? jump(lt, {t0: 5.4, dur: 0.8, from: [NEAR.z, GY], to: [LX - 90, deckY(LX - 90) - 4], h: 120}) : null;
  const zj2 = jump(lt, {t0: 6.3, dur: 0.9, from: [LX - 90, deckY(LX - 90) - 4], to: [FAR.z, GY], h: 260});
  const zip = lt < 6.3 ? (zj ?? {x: NEAR.z, y: GY, squash: 0, air: false}) : zj2;
  // Mango swings over on a vine
  const sw = iv(lt, [10.4, 12.2], [0, 1]);
  const ang = lerp(-60, 60, sw) * Math.PI / 180;
  const mango = lt < 10.4 ? {x: NEAR.m, y: GY} : lt < 12.2 ? {x: LX + Math.sin(ang) * 900, y: -100 + Math.cos(ang) * 760} : {x: FAR.m, y: GY};
  // Pip flies over
  const pk = iv(lt, [13.3, 14.8], [0, 1]);
  const pip = lt < 13.3 ? {x: NEAR.p, y: GY - 260} : lt < 14.8 ? {x: lerp(NEAR.p, FAR.p, pk), y: GY - 260 - Math.sin(pk * Math.PI) * 200} : {x: FAR.p, y: DY - 160};
  // Turtel walks (slowly) then "10 MINUTES LATER"
  const turtel = lt < 15.9 ? {x: NEAR.t + 120, walk: false} : lt < 17.6 ? {x: lerp(NEAR.t + 120, 470, (lt - 15.9) / 1.7), walk: true} : lt < 20.3 ? {x: lerp(1420, FAR.t - 120, (lt - 17.8) / 2.5), walk: true} : {x: FAR.t, walk: false};
  const turtelFront = lt >= 20.3;
  const lookLeft = lt > 21.4;
  return (
    <BridgeWorld t={t} tc={tc} cam={cam} leo={<SleepLeo t={t} tc={tc} />}>
      <EllieCake x={NEAR.e} y={GY} s={0.5} t={tc} talking={talking('ellie', t)} brow={lt > 21.6 ? 'worried' : undefined} look={lt > 5 && lt < 21 ? 0.8 : 0} autoBlink />
      {at(lt, 10.4, 12.2) && <Svg><path d={`M ${LX} -100 L ${mango.x} ${mango.y - 120}`} stroke="#3F7D5A" strokeWidth={10} /></Svg>}
      <Mango x={mango.x} y={mango.y} scale={0.48} flip={lt > 12.2} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 9 && lt < 13 ? 'happy' : undefined} look={lookLeft ? 0.6 : 0} tailWag={Math.sin(t * 6) * 15} autoBlink />
      <Squash x={zip.x} y={zip.y} amount={zip.squash}><Zip x={zip.x} y={zip.y} scale={0.48} flip={lt > 7.4} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt < 8 ? 'happy' : undefined} gesture={at(lt, 8.2, 9.4) || at(lt, 28, 30) ? 'thumbsUp' : undefined} running={zip.air} autoBlink /></Squash>
      {zip.air && <Speed x={zip.x} y={zip.y - 40} dir={1} s={0.7} />}
      <Pip x={pip.x} y={pip.y} scale={0.42} flip={lt > 14.8} t={t} flap={lt < 14.8 && lt > 13 ? 1 : 0} mouth={mouthOf('pip', t, pf)} autoBlink />
      {!turtelFront ? (
        <Turtel x={turtel.x} y={lt > 15.9 && lt < 20.3 ? deckY(turtel.x) - 4 : GY} scale={0.36} t={tc} walking={turtel.walk} stepFrame={pf} mouth={mouthOf('turtel', t, pf)} autoBlink />
      ) : (
        <TurtelFront x={FAR.t} y={GY} scale={0.5} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt < 21.4 ? 'happy' : 'worried'} autoBlink look={lookLeft ? -0.8 : 0} />
      )}
      {at(lt, 20.3, 22) && <Sweat x={FAR.t + 40} y={GY - 160} t={t} />}
    </BridgeWorld>
  );
};

// ---------------- SCENE: ATTEMPT 1 — TIPTOE ----------------
const Tiptoe: React.FC<P> = ({t, lt, tc, pf}) => {
  const steps = [4.4, 5.6, 6.8];
  const cam = shotAt([
    {from: 0, cx: 250, cy: 640, z: 2.4, push: 0.04}, {from: 3.8, cx: 360, cy: 760, z: 3.0}, {from: 4.4, cx: 760, cy: 650, z: 1.2}, {from: 5.6, cx: 1720, cy: 650, z: 2.2},
    {from: 6.8, cx: 760, cy: 650, z: 1.2}, {from: 7.4, cx: 1680, cy: 680, z: 2.6}, {from: 8.6, cx: LX, cy: 700, z: 2.8, push: 0.06}, {from: 9.6, cx: 480, cy: 640, z: 2.6},
    {from: 10.6, cx: 1760, cy: 640, z: 2.0}, {from: 11.2, cx: LX, cy: 700, z: 2.8, push: 0.05}, {from: 14.4, cx: 800, cy: 640, z: 1.4}, {from: 15.2, cx: 500, cy: 650, z: 2.4},
    {from: 17.8, cx: 580, cy: 780, z: 3.2}, {from: 19.6, cx: 540, cy: 650, z: 2.6}, {from: 20.8, cx: LX, cy: 690, z: 3.2, push: 0.06}, {from: 21.4, cx: 520, cy: 640, z: 1.4},
    {from: 22.4, cx: LX, cy: 700, z: 2.8}, {from: 24.2, cx: 1800, cy: 680, z: 2.4}, {from: 26.8, cx: 180, cy: 640, z: 2.6}, {from: 29.9, cx: FAR.p, cy: 600, z: 2.8}, {from: 32.2, cx: 960, cy: 600, z: 1.0},
  ], lt);
  const b = bounceAt(lt, steps) + (at(lt, 18, 20) ? bounceAt(lt, [19.0], 18) : 0);
  const st = stomp(lt, steps);
  const ex = lt < 3.9 ? 280 : lt < 7 ? lerp(280, 520, (lt - 3.9) / 3.0) : lt < 18 ? 520 : lt < 21.4 ? 560 : lt < 22.0 ? lerp(560, 200, (lt - 21.4) / 0.6) : 200;
  const sink = at(lt, 19.0, 21.4) ? 30 : 0;
  const onDeck = ex > BX0;
  const ey = onDeck ? deckY(ex + 60, b) + sink : GY;
  const frozen = at(lt, 8.6, 14.4);
  const fly = (s: number) => steps.reduce((a, x) => (lt > x + 0.05 && lt < x + 0.65 ? a - Math.sin(((lt - x - 0.05) / 0.6) * Math.PI) * (80 + s) : a), 0);
  const leoEye = at(lt, 20.8, 22.2) ? 1 : 0;
  return (
    <BridgeWorld t={t} tc={tc} cam={cam} b={b} broken={lt > 19.0} shake={steps.some((s) => at(lt, s, s + 0.4)) ? Math.sin(t * 90) * 12 : at(lt, 19.0, 19.3) ? Math.sin(t * 90) * 6 : 0}
      leo={<SleepLeo t={t} tc={tc} b={b} dy={fly(-20)} snore={!at(lt, 8.6, 14.6) && !at(lt, 20.8, 22.4)} eye={leoEye} mouth={mouthOf('leo', t, pf)} />}>
      <EllieCake x={ex} y={ey} s={0.5} t={tc} dy={st.dy} sq={st.sq} flip={at(lt, 21.4, 22.0)} talking={talking('ellie', t)} brow={lt < 4 ? 'happy' : frozen || lt > 19 ? 'worried' : 'up'} gesture={at(lt, 27.4, 29.5) ? 'thumbsUp' : undefined} autoBlink />
      {at(lt, 21.4, 22.0) && <Speed x={ex} y={ey - 120} dir={-1} />}
      {steps.map((s) => at(lt, s, s + 0.9) && <Bang key={s} x={ex + 160} y={560} k={(lt - s) / 0.9} />)}
      {steps.map((s) => at(lt, s, s + 0.5) && <Puff key={s} x={ex + 60} y={ey} k={(lt - s) / 0.5} />)}
      {frozen && <Sweat x={ex + 90} y={ey - 220} t={t} />}
      <Zip x={FAR.z} y={GY + fly(40)} scale={0.48} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 4.4 && lt < 15 ? 1 : 0} brow={lt > 4.4 ? 'worried' : 'happy'} earLag={fly(40) < -10 ? 30 : 0} autoBlink />
      {at(lt, 6.0, 10.4) && <Stars x={FAR.z + 20} y={GY - 230} t={t} r={50} />}
      <Mango x={FAR.m} y={GY + fly(10)} scale={0.48} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={frozen ? 1 : 0} brow={lt > 24 ? 'up' : undefined} gesture={at(lt, 24.4, 26.2) ? 'shrug' : undefined} autoBlink />
      <TurtelFront x={FAR.t} y={GY + fly(0)} scale={0.5} t={tc} shock={frozen ? 0.6 : 0} brow={frozen ? 'worried' : undefined} autoBlink />
      <Pip x={FAR.p} y={DY - 160 + fly(-30)} scale={0.42} flip t={t} mouth={mouthOf('pip', t, pf)} gesture={at(lt, 30.1, 31.9) ? 'facepalm' : undefined} brow={lt > 29 ? 'angry' : undefined} autoBlink />
      {frozen && <Sweat x={FAR.m} y={GY - 180} t={t + 0.3} />}
    </BridgeWorld>
  );
};

// ---------------- SCENE: ATTEMPT 2 — BUSH DISGUISE ----------------
const Bush: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1800, cy: 680, z: 2.4}, {from: 2.2, cx: 200, cy: 640, z: 2.0}, {from: 3.3, cx: 230, cy: 600, z: 2.6, push: 0.05}, {from: 7.2, cx: FAR.t, cy: 690, z: 2.6, push: 0.05},
    {from: 8.6, cx: 560, cy: 640, z: 1.4, dx: 120}, {from: 12.2, cx: LX, cy: 690, z: 3.0, push: 0.06}, {from: 12.8, cx: 680, cy: 620, z: 2.6}, {from: 13.4, cx: LX, cy: 700, z: 2.8},
    {from: 16.4, cx: 760, cy: 640, z: 2.6}, {from: 19.2, cx: LX, cy: 700, z: 2.8}, {from: 21.0, cx: 820, cy: 640, z: 1.6}, {from: 24.0, cx: 860, cy: 620, z: 2.5},
    {from: 26.2, cx: 920, cy: 660, z: 2.0}, {from: 27.3, cx: 600, cy: 640, z: 1.15}, {from: 29.2, cx: FAR.p, cy: 600, z: 2.6}, {from: 31.6, cx: 170, cy: 620, z: 2.6},
  ], lt);
  const leaves = lt < 2.4 ? 0 : lt < 22.2 ? Math.min(16, (lt - 2.4) * 20) : Math.max(0, 16 - (lt - 22.2) * 4.2);
  const walk = [8.8, 9.8, 10.8, 11.8, 22.4, 23.4, 24.4, 25.4];
  const ex = lt < 8.6 ? 230 : lt < 12.2 ? lerp(230, 640, (lt - 8.6) / 3.4) : lt < 22.2 ? 640 : lt < 26.2 ? lerp(640, 800, (lt - 22.2) / 4) : lt < 27.3 ? 800 : lt < 28.4 ? lerp(800, 160, (lt - 27.3) / 1.1) : 160;
  const bob = walk.reduce((a, s) => (lt > s - 0.3 && lt < s + 0.3 ? a - Math.sin(((lt - s + 0.3) / 0.6) * Math.PI) * 10 : a), 0);
  const ey = (ex > BX0 ? deckY(ex + 60) : GY) + bob;
  const air = at(lt, 27.3, 28.4) ? -Math.sin(((lt - 27.3) / 1.1) * Math.PI) * 220 : 0;
  const leoEye = at(lt, 12.2, 20.6);
  const roll = at(lt, 27.0, 27.6) ? 1 : 0;
  return (
    <BridgeWorld t={t} tc={tc} cam={cam} shake={at(lt, 28.4, 28.8) ? Math.sin(t * 90) * 10 : 0}
      leo={<SleepLeo t={t} tc={tc} eye={leoEye ? 1 : 0} mouth={mouthOf('leo', t, pf)} snore={!leoEye} dy={roll ? -20 : 0} />}>
      <Rot x={ex} y={ey + air} deg={air ? (lt - 27.3) * -300 : 0}>
        <EllieCake x={ex} y={ey + air} s={0.5} t={tc} talking={talking('ellie', t)} brow={leoEye || lt > 27 ? 'worried' : 'happy'} look={at(lt, 12.8, 16) ? 0.9 : 0} blink={lt > 32 ? true : undefined} autoBlink />
        <BushSuit x={ex} y={ey + air} s={0.5} n={leaves} t={t} />
      </Rot>
      {at(lt, 2.4, 3.2) && <Puff x={ex} y={ey - 60} k={(lt - 2.4) / 0.8} color="#7FB07A" />}
      {at(lt, 22.2, 27) && <FallingLeaves x={ex} y={ey - 200} t={lt} t0={22.2} n={8} />}
      {at(lt, 27.0, 27.6) && <Bang x={LX} y={560} k={(lt - 27.0) / 0.6} text="SWAT!" />}
      {lt > 28.4 && lt < 29.4 && <Stars x={170} y={GY - 260} t={t} r={60} />}
      <Zip x={FAR.z} y={GY} scale={0.48} flip t={tc} shock={leoEye ? 1 : 0} brow={leoEye ? 'worried' : undefined} autoBlink />
      <Mango x={FAR.m} y={GY} scale={0.48} flip t={tc} mouth={mouthOf('mango', t, pf)} gesture={at(lt, 0.6, 2.4) ? 'point' : undefined} brow={lt < 3 ? 'happy' : undefined} autoBlink />
      <TurtelFront x={FAR.t} y={GY} scale={0.5} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={at(lt, 7, 10) ? 'worried' : undefined} smug={at(lt, 7.4, 9)} autoBlink />
      <Pip x={FAR.p} y={DY - 160} scale={0.42} flip t={t} mouth={mouthOf('pip', t, pf)} autoBlink brow={lt > 29 ? 'happy' : undefined} />
      {lt > 29.2 && <Svg><g transform={`translate(${FAR.p - 90} ${DY - 260}) rotate(-8)`} filter={pf_()}><rect x={-40} y={-34} width={80} height={60} rx={6} fill={C.cream} stroke={C.charcoal} strokeWidth={3} /><text x={0} y={12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={38} fill={C.brick}>10</text></g></Svg>}
    </BridgeWorld>
  );
};

// ---------------- SCENE: ATTEMPT 3 — LULLABY + CONTAGIOUS YAWN ----------------
const PILE = [{k: 'z', x: 1650}, {k: 'm', x: 1790}, {k: 't', x: 1930}];
const Lullaby: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: FAR.p, cy: 600, z: 2.4}, {from: 3.6, cx: LX, cy: 560, z: 1.6, push: 0.05}, {from: 6.6, cx: LX, cy: 690, z: 2.8}, {from: 7.4, cx: SNZ.x + 20, cy: 540, z: 2.4},
    {from: 10.8, cx: SNZ.x + 40, cy: 560, z: 3.2, push: 0.06}, {from: 12.6, cx: SNZ.x + 60, cy: 560, z: 3.8}, {from: 14.0, cx: FAR.z, cy: 700, z: 3.0}, {from: 15.2, cx: FAR.m, cy: 720, z: 3.0},
    {from: 16.4, cx: LX, cy: 480, z: 3.0}, {from: 17.6, cx: FAR.t, cy: 700, z: 3.0}, {from: 18.8, cx: FAR.t, cy: 690, z: 2.4, push: 0.04}, {from: 21.6, cx: 1820, cy: 640, z: 1.5},
    {from: 24.2, cx: 180, cy: 620, z: 2.4}, {from: 26.4, cx: 960, cy: 580, z: 0.85}, {from: 28.4, cx: 1800, cy: 700, z: 2.2}, {from: 29.8, cx: 180, cy: 620, z: 2.6}, {from: 33.4, cx: 200, cy: 700, z: 3.0, push: 0.06}, {from: 36.8, cx: 180, cy: 600, z: 1.8},
  ], lt);
  const yawnAt = (s: number) => (lt > s && lt < s + 1.3 ? Math.sin(((lt - s) / 1.3) * Math.PI) : 0);
  const asleep = (s: number) => lt > s;
  const fall = (s: number) => iv(lt, [s, s + 0.4], [0, 1]);
  const pipFly = lt > 3.4 && lt < 16.4;
  const pip = lt < 3.4 ? {x: FAR.p, y: DY - 160} : lt < 16.4 ? {x: lerp(FAR.p, LX + 40, (lt - 3.4) / 1.2) + Math.sin(t * 2) * 20, y: lerp(DY - 160, 430, (lt - 3.4) / 1.2) + Math.sin(t * 5) * 10} : {x: lerp(LX + 40, 1720, (lt - 16.4) / 1.4), y: lerp(430, GY - 30, (lt - 16.4) / 1.4)};
  const mouthYawn = (who: string, s: number) => Math.max(mouthOf(who, t, pf), yawnAt(s));
  return (
    <BridgeWorld t={t} tc={tc} cam={cam}
      leo={<SleepLeo t={t} tc={tc} smile={at(lt, 4, 24)} />}
      front={<>{at(lt, 3.8, 16.4) && <Notes x={pip.x} y={pip.y - 40} t={t} />}</>}>
      <SnoozeBranch t={t} tc={tc} mouth={mouthOf('snooze', t, pf)} yawn={yawnAt(12.4) * 1.4} awake={at(lt, 7.6, 10.6) ? 1 : 0} />
      {asleep(20) && <Zs x={1700} y={GY - 160} t={t} />}{asleep(20) && <Zs x={1900} y={GY - 180} t={t + 1} />}
      <EllieCake x={NEAR.e} y={GY} s={0.5} t={tc} talking={talking('ellie', t)} brow={lt > 22 ? 'sad' : 'worried'} look={lt > 22 && lt < 33 ? 0.9 : 0} autoBlink />
      {(() => {
        const zf = fall(21.8), mf = fall(22.3), tf = fall(22.8);
        return (
          <>
            <Rot x={FAR.z} y={GY} deg={zf * -80}><Zip x={FAR.z} y={GY} scale={0.48} flip t={tc} mouth={mouthYawn('zip', 14.0)} blink={asleep(15.1)} brow={asleep(14) ? 'sad' : undefined} autoBlink /></Rot>
            <Rot x={FAR.m} y={GY} deg={mf * 80}><Mango x={FAR.m} y={GY} scale={0.48} flip t={tc} mouth={mouthYawn('mango', 15.2)} blink={asleep(16.3)} autoBlink /></Rot>
            <Rot x={FAR.t} y={GY} deg={tf * 70}><TurtelFront x={FAR.t} y={GY} scale={0.5} t={tc} viseme={yawnAt(17.6) > 0.2 ? 'open' : visemeAt(words, 'turtel', t)} blink={asleep(21.2)} brow={asleep(17.6) ? 'sad' : undefined} autoBlink /></Rot>
          </>
        );
      })()}
      <Pip x={pip.x} y={pip.y} scale={0.42} flip={lt < 3.4 || lt > 16.4} t={t} flap={pipFly ? 1 : 0} mouth={mouthYawn('pip', 16.4)} blink={asleep(17.6)} brow={pipFly ? 'happy' : undefined} autoBlink />
      {asleep(23) && <SnoreBubble x={1790} y={GY - 130} t={t} s={0.6} />}
    </BridgeWorld>
  );
};

// ======================= PLACE 2: RIVERBANK (LOW POINT) =======================
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 960, cy: 560, z: 1.0, push: 0.04}, {from: 1.8, cx: 760, cy: 700, z: 2.2, push: 0.04}, {from: 5.0, cx: 960, cy: 480, z: 1.3}, {from: 6.0, cx: 880, cy: 700, z: 2.8},
    {from: 7.8, cx: 760, cy: 700, z: 2.3, push: 0.04}, {from: 12.0, cx: 1320, cy: 920, z: 2.0}, {from: 13.6, cx: 1060, cy: 880, z: 2.4}, {from: 16.0, cx: 820, cy: 660, z: 3.0, push: 0.06},
    {from: 19.4, cx: 760, cy: 640, z: 2.2}, {from: 22.0, cx: 960, cy: 560, z: 1.0},
  ], lt);
  const EX = 660, EY = 900;
  const sit = lt > 0.6 && lt < 21.8 ? 0.25 : 0;
  const fl = iv(lt, [6.0, 7.0], [0, 1]);
  const fish = lt > 12.2 && lt < 13.4 ? jump(lt, {t0: 12.2, dur: 1.1, from: [1260, 960], to: [1420, 960], h: 160, antic: 0.01}) : null;
  const dip = at(lt, 14.0, 16.0) ? 1 : 0;
  const idea = lt > 16.2;
  return (
    <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
      <NightSky t={t} moon={[1420, 200]} />
      <FarTrees />
      <River t={t} y={930} moonX={1420} />
      <Svg><g filter={pb_()}><path d="M -2500 900 L 900 900 C 980 910, 1020 940, 1080 980 L -2500 1100 Z" fill="#3E6B48" /><rect x={-2500} y={1000} width={3600} height={800} fill="#3E6B48" /></g></Svg>
      <Firefly x={900} y={560} t={t} n={9} spread={900} />
      <EllieCake x={EX} y={EY} s={0.6} t={tc} sq={sit} cake={false} talking={talking('ellie', t)} brow={idea ? 'happy' : 'sad'} look={at(lt, 6, 7.8) ? 0.6 : at(lt, 12, 16) ? 1 : 0} lookY={at(lt, 12, 16) ? 0.8 : 0} gesture={at(lt, 19.6, 21.6) ? 'point' : undefined} earFlap={idea && lt < 17.2 ? 1 : 0} autoBlink />
      <Cake x={EX - 230} y={EY} s={0.55} />
      {fl > 0 && fl < 1 && <Firefly x={lerp(1100, EX + 175, fl)} y={lerp(500, EY - 60, fl)} t={0} n={1} spread={1} />}
      {lt > 7 && lt < 12 && <Firefly x={EX + 175} y={EY - 64} t={0} n={1} spread={1} />}
      {fish && <Svg><g transform={`translate(${fish.x} ${fish.y}) rotate(${(lt - 12.2) * 160 - 80})`} filter={pf_()}><ellipse cx={0} cy={0} rx={34} ry={16} fill="#E8862F" stroke={C.charcoal} strokeWidth={3} /><path d="M -30 0 l -24 -16 l 0 32 Z" fill="#E8862F" stroke={C.charcoal} strokeWidth={3} /><circle cx={18} cy={-4} r={4} fill={C.charcoal} /></g></Svg>}
      {dip > 0 && <Svg>{[0, 1, 2].map((i) => <ellipse key={i} cx={EX + 160} cy={935} rx={30 + ((lt * 60 + i * 30) % 90)} ry={8 + ((lt * 15 + i * 8) % 22)} fill="none" stroke="#9CC3D5" strokeWidth={3} opacity={1 - ((lt * 60 + i * 30) % 90) / 90} />)}</Svg>}
      {at(lt, 16.2, 18.6) && <Stars x={EX + 110} y={EY - 330} t={t} r={70} />}
      <Svg><rect x={-2500} y={-2000} width={8000} height={5000} fill="rgba(30,40,90,0.15)" /></Svg>
    </Camera>
  );
};

// ======================= PLACE 3: UNDER THE BRIDGE (RIVER CROSSING) =======================
const UY = 430, WS = 860;
const UnderBridge: React.FC<{t: number; tc: number; cam: {cx: number; cy: number; z: number}; shake?: number; tail?: number; children: React.ReactNode; front?: React.ReactNode}> = ({t, tc, cam, shake = 0, tail = 0, children, front}) => (
  <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <NightSky t={t} moon={[1500, 120]} />
    <FarTrees />
    <River t={t} y={WS} moonX={1500} />
    <Svg><g filter={pb_()}><path d={`M -2500 ${WS - 40} L 120 ${WS - 40} C 180 ${WS - 20}, 200 ${WS + 30}, 240 ${WS + 80} L -2500 ${WS + 300} Z`} fill="#3E6B48" /><path d={`M 5000 ${WS - 40} L 1800 ${WS - 40} C 1740 ${WS - 20}, 1720 ${WS + 30}, 1680 ${WS + 80} L 5000 ${WS + 300} Z`} fill="#3E6B48" /></g></Svg>
    {/* the bridge high above */}
    <Svg><g filter={pf_()}>{[150, 1770].map((x) => <rect key={x} x={x - 16} y={UY - 120} width={32} height={WS - UY + 100} fill="#7a5a3a" stroke={C.charcoal} strokeWidth={3} />)}
      <path d={`M 150 ${UY} Q 960 ${UY + 70} 1770 ${UY}`} stroke="#9C6B3E" strokeWidth={26} fill="none" /><path d={`M 150 ${UY - 100} Q 960 ${UY - 30} 1770 ${UY - 100}`} stroke="#A57A48" strokeWidth={8} fill="none" /></g></Svg>
    <Leo x={LX + 30} y={UY - 30} scale={0.5} t={tc} tilt={-84} blink />
    <SnoreBubble x={LX - 120} y={UY - 50} t={t} s={0.8} />
    <Zs x={LX - 100} y={UY - 90} t={t} s={0.8} />
    {tail > 0 && <Svg><path d={`M ${LX + 70} ${UY + 20} C ${LX + 90} ${UY + 120 * tail}, ${LX + 40} ${UY + 220 * tail}, ${LX + 60} ${UY + 300 * tail}`} stroke="#E2B258" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={LX + 60 + Math.sin(t * 9) * 8} cy={UY + 300 * tail + 10} r={20} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} /></Svg>}
    {children}
    {/* water in front of Ellie */}
    <Svg><path d={`M -2500 ${WS + 20} ${Array.from({length: 40}).map((_, i) => `Q ${-2500 + i * 200 + 50} ${WS + 10 + Math.sin(t * 3 + i) * 6} ${-2500 + i * 200 + 100} ${WS + 20} T ${-2500 + (i + 1) * 200} ${WS + 20}`).join(' ')} L 5500 3000 L -2500 3000 Z`} fill="rgba(36,64,106,0.88)" /></Svg>
    {front}
    <Svg><rect x={-2500} y={-2000} width={8000} height={5000} fill="rgba(30,40,90,0.12)" /></Svg>
  </Camera>
);
const RiverX: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 260, cy: 640, z: 2.0, push: 0.04}, {from: 4.6, cx: 960, cy: 560, z: 0.95}, {from: 6.4, cx: 640, cy: 760, z: 2.6}, {from: 7.8, cx: 700, cy: 680, z: 2.6},
    {from: 9.4, cx: LX, cy: 480, z: 2.2}, {from: 10.6, cx: 960, cy: 640, z: 2.2}, {from: 12.0, cx: 1040, cy: 700, z: 3.2, push: 0.06}, {from: 13.2, cx: 980, cy: 660, z: 2.8, push: 0.05},
    {from: 14.6, cx: 990, cy: 650, z: 3.4}, {from: 16.2, cx: LX, cy: 470, z: 2.6}, {from: 17.4, cx: 980, cy: 660, z: 2.6}, {from: 18.6, cx: 1200, cy: 620, z: 1.3},
    {from: 22.2, cx: 1650, cy: 680, z: 2.0}, {from: 23.4, cx: 1820, cy: 620, z: 2.6, push: 0.05}, {from: 28.0, cx: 1900, cy: 560, z: 1.3}, {from: 31.0, cx: 1500, cy: 560, z: 1.0},
  ], lt);
  const ex = lt < 4.0 ? lerp(-60, 300, lt / 4) : lt < 11.0 ? lerp(300, 900, (lt - 4) / 7) : lt < 18.4 ? 900 : lt < 22.4 ? lerp(900, 1600, (lt - 18.4) / 4) : lt < 23.4 ? lerp(1600, 1820, lt - 22.4) : lt < 28 ? 1820 : lerp(1820, 2400, (lt - 28) / 5);
  const inWater = ex > 180 && ex < 1720;
  const depth = inWater ? Math.min(1, Math.min(ex - 180, 1720 - ex) / 160) : 0;
  const ey = WS - 40 + depth * 150 + (inWater ? Math.sin(lt * 4) * 4 : 0);
  const tail = iv(lt, [10.6, 12.0], [0, 1]) * (lt < 17 ? 1 : iv(lt, [17, 18], [1, 0]));
  const twitch = at(lt, 12.0, 16.2);
  const holdBreath = at(lt, 14.6, 16.6);
  const frog = lt > 7.9 ? {x: ex + 150 * 0.55, y: ey - 330 * 0.55} : null;
  const fishJ = lt > 6.6 && lt < 7.8 ? jump(lt, {t0: 6.6, dur: 1.0, from: [ex + 200, WS + 30], to: [ex + 380, WS + 30], h: 150, antic: 0.01}) : null;
  return (
    <UnderBridge t={t} tc={tc} cam={cam} tail={tail}
      front={<>{at(lt, 0.4, 1.4) && <Puff x={200} y={WS} k={(lt - 0.4)} color="#9CC3D5" />}{at(lt, 22.3, 23.3) && <Puff x={1700} y={WS} k={lt - 22.3} color="#9CC3D5" />}
        {fishJ && <Svg><g transform={`translate(${fishJ.x} ${fishJ.y}) rotate(${(lt - 6.6) * 160 - 80})`} filter={pf_()}><ellipse cx={0} cy={0} rx={34} ry={16} fill="#E8862F" stroke={C.charcoal} strokeWidth={3} /><path d="M -30 0 l -24 -16 l 0 32 Z" fill="#E8862F" stroke={C.charcoal} strokeWidth={3} /><circle cx={18} cy={-4} r={4} fill={C.charcoal} /></g></Svg>}</>}>
      <Rot x={ex + 80} y={ey - 150} deg={twitch && !holdBreath ? -8 + Math.sin(t * 30) * 2 : 0}>
        <EllieCake x={ex} y={ey} s={0.55} t={tc} talking={talking('ellie', t)} brow={twitch ? 'worried' : lt > 23 ? 'happy' : 'up'} blink={holdBreath ? true : undefined} gesture={holdBreath ? 'facepalm' : undefined} look={at(lt, 9.4, 12) ? 0.3 : 0} lookY={at(lt, 9.4, 12) ? -1 : 0} autoBlink />
        {frog && <Svg><g transform={`translate(${frog.x} ${frog.y})`} filter={pf_()}><ellipse cx={0} cy={0} rx={30} ry={20} fill="#6FB26A" stroke={C.charcoal} strokeWidth={3} /><circle cx={-12} cy={-18} r={9} fill="#6FB26A" stroke={C.charcoal} strokeWidth={3} /><circle cx={12} cy={-18} r={9} fill="#6FB26A" stroke={C.charcoal} strokeWidth={3} /><circle cx={-12} cy={-19} r={3.5} fill={C.charcoal} /><circle cx={12} cy={-19} r={3.5} fill={C.charcoal} /></g></Svg>}
      </Rot>
      {holdBreath && <Svg><ellipse cx={ex + 115} cy={ey - 125} rx={22} ry={18} fill="rgba(200,85,61,0.5)" /></Svg>}
      {at(lt, 23.4, 26) && <Stars x={ex + 40} y={ey - 330} t={t} r={80} />}
    </UnderBridge>
  );
};

// ======================= PLACE 4: STAR HILL (PAYOFF) =======================
const gy = (x: number) => 905 + 0.00008 * (x - 960) * (x - 960);
const HP = {t: 650, z: 810, p: 1110, m: 1250, e: 1520, ck: 980};
const StarHill: React.FC<{t: number; cam: {cx: number; cy: number; z: number}; shake?: number; swing?: number; children: React.ReactNode}> = ({t, cam, shake = 0, swing = 0, children}) => (
  <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <NightSky t={t} moon={[1560, 180]} />
    <Svg><g filter={pb_()}><path d="M -2500 820 C -1200 700, -400 760, 200 820 L 200 1200 L -2500 1200 Z" fill="#203A33" /></g>
      {/* far river and bridge (small) */}
      <rect x={-2500} y={860} width={2900} height={60} fill="#24406A" />
      <path d="M -900 820 Q -500 846 -100 820" stroke="#9C6B3E" strokeWidth={8} fill="none" />
    </Svg>
    <Svg><g filter={pb_()}><path d={`M -2500 1400 L -2500 ${gy(-2500)} ${Array.from({length: 30}).map((_, i) => { const x = -2500 + i * 300; return `L ${x} ${gy(x)}`; }).join(' ')} L 6500 1400 Z`} fill="#3E6B48" /></g></Svg>
    <Lanterns x0={200} x1={1720} y={360} t={t} swing={swing} />
    <Svg><g filter={pf_()}><ellipse cx={HP.ck} cy={gy(HP.ck) + 4} rx={300} ry={46} fill="#C8553D" />{Array.from({length: 6}).map((_, i) => <rect key={i} x={HP.ck - 270 + i * 96} y={gy(HP.ck) - 12} width={40} height={30} fill="#FBF7EE" opacity={0.85} />)}
      <rect x={HP.p - 50} y={gy(HP.p) - 70} width={100} height={70} rx={10} fill="#B07B48" stroke={C.charcoal} strokeWidth={3} /><path d={`M ${HP.p - 46} ${gy(HP.p) - 70} Q ${HP.p} ${gy(HP.p) - 140} ${HP.p + 46} ${gy(HP.p) - 70}`} stroke="#7a5a3a" strokeWidth={8} fill="none" /></g></Svg>
    <Firefly x={960} y={600} t={t} n={7} spread={1400} />
    {children}
    <Svg><rect x={-2500} y={-2000} width={8000} height={5000} fill="rgba(30,40,90,0.1)" /></Svg>
  </Camera>
);
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const bridgeCut = at(lt, 11.4, 12.6);
  const cam = shotAt([
    {from: 0, cx: 1000, cy: 640, z: 1.1}, {from: 1.2, cx: HP.z, cy: 790, z: 2.6}, {from: 3.3, cx: HP.m - 80, cy: 800, z: 2.8, push: 0.06}, {from: 5.4, cx: HP.e, cy: 700, z: 2.4},
    {from: 7.8, cx: HP.e + 60, cy: 680, z: 3.0, push: 0.08}, {from: 10.6, cx: 1000, cy: 600, z: 1.0}, {from: 12.6, cx: 1000, cy: 620, z: 1.05}, {from: 13.4, cx: 300, cy: 720, z: 1.6, dx: 160},
    {from: 15.6, cx: 1000, cy: 640, z: 1.3}, {from: 15.9, cx: 430, cy: 730, z: 2.6}, {from: 18.8, cx: 430, cy: 720, z: 3.2, push: 0.06}, {from: 20.8, cx: HP.e, cy: 700, z: 2.4},
    {from: 23.0, cx: 430, cy: 730, z: 2.6, push: 0.04}, {from: 27.3, cx: HP.t, cy: 770, z: 2.6, push: 0.04}, {from: 29.8, cx: 1000, cy: 640, z: 1.25},
  ], lt);
  const sneeze = lt > 10.6;
  const blast = iv(lt, [10.6, 11.0], [0, 1]) * iv(lt, [11.0, 12.6], [1, 0]);
  const leoX = lt < 13.2 ? -500 : lt < 15.6 ? lerp(-500, 330, (lt - 13.2) / 2.4) : 330;
  const stompY = lt > 13.2 && lt < 15.6 ? -Math.abs(Math.sin((lt - 13.2) * Math.PI * 2)) * 18 : 0;
  const sad = at(lt, 18.8, 23);
  const freeze = at(lt, 12.6, 27);
  const wake = lt > 0.6;
  const fe = iv(lt, [7.4, 8.6], [0, 1]);
  if (bridgeCut) {
    const up = jump(lt, {t0: 11.4, dur: 1.1, from: [LX, deckY(LX)], to: [LX + 40, deckY(LX)], h: 260, antic: 0.01});
    return (
      <BridgeWorld t={t} tc={tc} cam={{cx: 960, cy: 620, z: 1.6}} shake={Math.sin(t * 80) * 6}>
        <Leo x={up.x} y={up.y} scale={0.55} t={tc} shock={1} brow="up" />
        <Bang x={LX} y={400} k={(lt - 11.4) / 1.0} text="WHAT?!" />
      </BridgeWorld>
    );
  }
  return (
    <StarHill t={t} cam={cam} shake={at(lt, 10.6, 11.4) ? Math.sin(t * 90) * 16 : lt > 13.2 && lt < 15.6 ? Math.sin(t * 50) * 4 : 0} swing={blast}>
      <Cake x={HP.ck} y={gy(HP.ck) - 6} s={0.75} rot={blast * -14} />
      <TurtelFront x={HP.t - blast * 90} y={gy(HP.t)} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={!wake} shock={freeze && lt < 27 ? 0.6 : sneeze && lt < 12.6 ? 1 : 0} brow={freeze ? 'worried' : lt > 27 ? 'up' : 'happy'} smug={lt > 27.5} autoBlink />
      <Squash x={HP.z} y={gy(HP.z)} amount={at(lt, 1.2, 3) ? hops(lt, {speed: 2.6, h: 20}).squash : 0}>
        <Zip x={HP.z - blast * 140} y={gy(HP.z) + (at(lt, 1.2, 3) ? hops(lt, {speed: 2.6, h: 30}).y : 0)} scale={0.58} t={tc} mouth={mouthOf('zip', t, pf)} blink={!wake} shock={freeze ? 1 : 0} brow={freeze ? 'worried' : 'happy'} gesture={lt > 30 ? 'shrug' : undefined} earLag={blast * -30} autoBlink />
      </Squash>
      <Pip x={HP.p - blast * 200} y={gy(HP.p) - 70 - blast * 200} scale={0.48} t={t} flap={blast > 0 ? 1 : 0} mouth={mouthOf('pip', t, pf)} blink={!wake} brow={freeze ? 'worried' : undefined} autoBlink />
      {fe > 0 && fe < 1 && <Svg><ellipse cx={lerp(HP.p, HP.e - 165, fe)} cy={lerp(gy(HP.p) - 120, gy(HP.e) - 120, fe) + Math.sin(fe * 12) * 20} rx={22} ry={8} fill="#3DA06A" stroke={C.charcoal} strokeWidth={2} transform={`rotate(${fe * 300} ${lerp(HP.p, HP.e - 165, fe)} ${lerp(gy(HP.p) - 120, gy(HP.e) - 120, fe)})`} /></Svg>}
      <Mango x={HP.m - blast * 120} y={gy(HP.m)} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} blink={!wake} shock={freeze || at(lt, 3.3, 5) ? 1 : 0} brow={freeze ? 'worried' : 'happy'} gesture={at(lt, 3.5, 4.8) ? 'point' : undefined} autoBlink />
      <Rot x={HP.e} y={gy(HP.e) - 120} deg={at(lt, 8.4, 10.6) ? -12 * iv(lt, [8.4, 10.4], [0, 1]) : at(lt, 10.6, 11.2) ? 14 : 0}>
        <Ellie x={HP.e} y={gy(HP.e)} scale={0.6} flip t={tc} talking={talking('ellie', t)} brow={at(lt, 5.4, 10.6) ? 'worried' : freeze ? 'worried' : 'up'} gesture={at(lt, 5.6, 8.2) ? 'point' : undefined} blink={at(lt, 9.8, 11.2) ? true : undefined} earFlap={blast} autoBlink />
      </Rot>
      {at(lt, 10.6, 11.4) && <Svg>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${HP.e - 180} ${gy(HP.e) - 100} l ${-300 - i * 80} ${-120 + i * 60}`} stroke={C.cream} strokeWidth={10} strokeLinecap="round" opacity={blast} />)}</Svg>}
      <Bang x={HP.e - 260} y={500} k={(lt - 10.6) / 1.0} text="ACHOO!" />
      {lt > 13.2 && <Leo x={leoX} y={gy(leoX) + stompY} scale={0.62} t={tc} mouth={mouthOf('leo', t, pf)} brow={sad ? 'sad' : lt > 23 ? 'worried' : 'angry'} gesture={at(lt, 23.2, 27) ? 'point' : undefined} autoBlink />}
      {at(lt, 13.2, 15.6) && Math.sin((lt - 13.2) * Math.PI * 2) > 0.9 && <Puff x={leoX} y={gy(leoX)} k={0.3} />}
      {freeze && lt < 22 && <><Sweat x={HP.z + 40} y={gy(HP.z) - 200} t={t} /><Sweat x={HP.m} y={gy(HP.m) - 200} t={t + 0.5} /></>}
    </StarHill>
  );
};

// ---------------- SCENE: BUTTON ----------------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const snoozeShot = at(lt, 8.0, 11.8) || lt > 13.6;
  if (snoozeShot) {
    const cam = lt < 11.8 ? {cx: SNZ.x + 40, cy: 560, z: 2.6} : {cx: SNZ.x + 60, cy: 560, z: 3.0 + (lt - 13.6) * 0.05};
    return (
      <BridgeWorld t={t} tc={tc} cam={cam}>
        <SnoozeBranch t={t} tc={tc} mouth={mouthOf('snooze', t, pf)} awake={lt > 8.4 ? 1 : 0} />
        {lt > 13.6 && <Svg><path d={`M ${SNZ.x + 50} ${SNZ.y - 46} c 4 10 4 14 0 18 c -4 -4 -4 -8 0 -18 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} transform={`translate(0 ${((lt - 13.6) * 30) % 20})`} /></Svg>}
      </BridgeWorld>
    );
  }
  const cam = shotAt([
    {from: 0, cx: 1000, cy: 640, z: 1.2}, {from: 0.6, cx: 430, cy: 740, z: 2.6, push: 0.05}, {from: 4.5, cx: HP.m - 60, cy: 790, z: 2.6}, {from: 6.7, cx: HP.p, cy: 720, z: 2.8},
    {from: 11.8, cx: HP.ck, cy: 820, z: 2.4, push: 0.05},
  ], lt);
  const empty = lt > 11.8;
  return (
    <StarHill t={t} cam={cam}>
      {!empty && <Cake x={HP.ck} y={gy(HP.ck) - 6} s={0.75} bites={iv(lt, [0, 7], [0.3, 1.6])} />}
      {empty && <Svg><ellipse cx={HP.ck} cy={gy(HP.ck) - 4} rx={70} ry={12} fill="#E9E2D2" stroke={C.charcoal} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={HP.ck - 30 + i * 20} cy={gy(HP.ck) - 10} r={4} fill="#F2B93B" />)}</Svg>}
      <TurtelFront x={HP.t} y={gy(HP.t)} scale={0.62} t={tc} brow="happy" autoBlink />
      <Zip x={HP.z} y={gy(HP.z) + hops(lt, {speed: 1.5, h: 14}).y} scale={0.58} t={tc} brow="happy" autoBlink />
      <Pip x={HP.p} y={gy(HP.p) - 70} scale={0.48} t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 6.6 ? 'angry' : 'happy'} gesture={at(lt, 6.9, 8) ? 'facepalm' : undefined} autoBlink />
      <Mango x={HP.m} y={gy(HP.m)} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 4.5 && lt < 7 ? 'up' : 'happy'} laugh={lt > 7} autoBlink tailWag={Math.sin(t * 6) * 15} />
      <Ellie x={HP.e} y={gy(HP.e)} scale={0.6} flip t={tc} brow="happy" autoBlink />
      <Leo x={330} y={gy(330)} scale={0.62} t={tc} mouth={mouthOf('leo', t, pf)} brow="happy" mood="proud" autoBlink />
      {lt < 8 && <Svg><circle cx={330 + 75 * 0.62} cy={gy(330) - 150 * 0.62} r={14} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} /><circle cx={330 + 100 * 0.62} cy={gy(330) - 130 * 0.62} r={9} fill="#F2B93B" stroke={C.charcoal} strokeWidth={2} /></Svg>}
    </StarHill>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Turtel Visits the Ant Farm 🐜" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, problem: Problem, tiptoe: Tiptoe, bush: Bush, lullaby: Lullaby, low: Low, river: RiverX, payoff: Payoff, button: Button, end: EndScene};
const SC = tl.SC as Record<string, number>;

export const SneakEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 && sc.id !== 'end' ? iv(lt, [0, 0.25], [0.35, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));
  const later = sc.id === 'problem' && lt > 17.6 && lt < 19.6;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && lt > 0.2 && lt < 3.2 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, 0.2, 0.4)}) rotate(-2deg)`}}>
          <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: 72, color: C.charcoal}}>CAN AN ELEPHANT BE QUIET? 🐘</span>
        </div>
      )}
      {later && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: `rgba(30,42,58,${0.55 * iv(lt, [17.6, 17.8], [0, 1])})`}}>
          <span style={{background: C.cream, padding: '14px 44px', fontFamily: F, fontWeight: 800, fontSize: 96, color: C.charcoal, transform: `scale(${pop(lt, 17.6, 0.35)}) rotate(-3deg)`}}>10 MINUTES LATER ⏰</span>
        </AbsoluteFill>
      )}
      {sc.id === 'button' && lt > 12.6 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, 12.6, 0.4)}) rotate(-2deg)`}}>
          <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: 64, color: C.charcoal}}>Tag a friend who can't whisper 😂</span>
        </div>
      )}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Ellie mid-tiptoe on the bridge, sleeping Leo, BOOM. Text top-left, faces clear.
export const SneakEpisodeThumb: React.FC = () => {
  BOIL = 0;
  const t = 12.0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <BridgeWorld t={t} tc={t} cam={{cx: 700, cy: 650, z: 1.75}} b={-20} leo={<SleepLeo t={t} tc={t} b={-20} />}>
        <EllieCake x={420} y={deckY(480, -20)} s={0.5} t={t} dy={-20} brow="worried" look={0.9} />
        <Sweat x={520} y={560} t={t} s={1.3} /><Sweat x={560} y={600} t={t + 0.4} s={1.1} />
        <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${470 + i * 50} ${830} l ${-10 + i * 10} 40`} stroke={C.cream} strokeWidth={8} strokeLinecap="round" />)}</Svg>
      </BridgeWorld>
      <div style={{position: 'absolute', left: 60, top: 50}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 140, padding: '6px 44px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>SHHH!!</span>
      </div>
      <div style={{position: 'absolute', right: 60, bottom: 60}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 80, padding: '6px 34px', transform: 'rotate(2deg)'}}>DON'T WAKE HIM</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
