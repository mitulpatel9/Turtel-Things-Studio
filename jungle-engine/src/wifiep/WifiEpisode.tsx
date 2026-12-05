// Main episode (5:00, 1920x1080): "The Day the Jungle Wi-Fi Died". Pairs with the Short "POV: The Jungle Wi-Fi Is Down".
// 11 scenes in 6 places (clearing, treetop, hill, sunset river, grass/river/bushes trail, hammock spot), ~125 camera shots.
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Leo} from '../cast/Leo';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';
import ach from './achoo.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const blink = (tc: number) => tc % 3.2 < 0.1;
const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.max(0, Math.min(1, k));
const hop = (t: number, speed = 7, h = 30) => Math.abs(Math.sin(t * speed)) * h;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>{children}</svg>;
const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>;
const Flip: React.FC<{x: number; children: React.ReactNode}> = ({x, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px 0px`, transform: 'scaleX(-1)'}}>{children}</div>;
const Sky: React.FC<{c?: string}> = ({c = 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 55%, #EADFC4 100%)'}) => <div style={{position: 'absolute', left: -1500, top: -1200, width: 5400, height: 2600, background: c}} />;
const Ground: React.FC<{y?: number; c?: string}> = ({y = 1000, c = 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}) => <div style={{position: 'absolute', left: -1500, top: y, width: 5400, height: 1400, background: c}} />;
const Dim: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', left: -1500, top: -1200, width: 5400, height: 3800, background: `rgba(20,40,30,${a})`}} />;

// ---------------- props ----------------
const RX = 1160, RY = 600;
const Router: React.FC<{on: number[]; cap?: {rot: number; dy: number; dx: number}}> = ({on, cap = {rot: 0, dy: 0, dx: 0}}) => (
  <Svg>
    <g filter={pf_()}><ellipse cx={RX} cy={RY} rx={70} ry={58} fill="#7a5a3a" /><ellipse cx={RX - 18} cy={RY - 18} rx={22} ry={12} fill="#9a7a5a" /></g>
    <g transform={`translate(${cap.dx} ${cap.dy}) rotate(${cap.rot} ${RX} ${RY - 50})`}>
      <g filter={pf_()}><ellipse cx={RX} cy={RY - 48} rx={46} ry={18} fill="#6a4a2a" />
        {[-1, 0, 1].map((i) => <path key={i} d={`M ${RX + i * 30} ${RY - 56} q ${i * 12} -50 ${i * 30} -70`} stroke="#3F7D5A" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
      {[-1, 0, 1].map((i) => <g key={i}><circle cx={RX + i * 60} cy={RY - 128} r={on[i + 1] ? 26 : 0} fill="rgba(120,255,140,0.35)" /><circle cx={RX + i * 60} cy={RY - 128} r={12} fill={on[i + 1] ? '#5BE36B' : '#6b6b6b'} stroke={C.charcoal} strokeWidth={3} /></g>)}
    </g>
    <text x={RX} y={RY + 14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#F3E9D2">Wi-Fi</text>
  </Svg>
);
const Tree: React.FC<{snap?: number}> = ({snap = 0}) => (
  <Svg>
    <g filter={pb_()}>
      <circle cx={RX - 140} cy={250} r={150} fill="#3F7D5A" /><circle cx={RX + 150} cy={230} r={150} fill="#4E8A60" /><circle cx={RX} cy={140} r={160} fill="#5E9E6E" />
      <path d={`M ${RX - 46} 1000 Q ${RX - 30} 700 ${RX - 34} 300 L ${RX + 34} 300 Q ${RX + 30} 700 ${RX + 46} 1000 Z`} fill="#8A6040" />
      <path d={`M ${RX - 20} 600 Q ${RX - 160} 580 ${RX - 230} 590 L ${RX - 230} 606 Q ${RX - 160} 600 ${RX - 20} 624 Z`} fill="#7a5a3a" />
      <path d={`M ${RX + 20} 336 L ${RX + 110} 330 L ${RX + 110} 346 L ${RX + 20} 352 Z`} fill="#7a5a3a" />
      <g transform={`rotate(${snap * 70} ${RX + 110} 338)`}><path d={`M ${RX + 108} 330 Q ${RX + 180} 326 ${RX + 250} 334 L ${RX + 250} 346 Q ${RX + 180} 340 ${RX + 108} 346 Z`} fill="#7a5a3a" /></g>
    </g>
  </Svg>
);
const ClearingCable = () => <Svg><path d={`M ${RX} ${RY + 40} Q ${RX + 30} 800 ${RX} 990 L -900 992`} stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" /></Svg>;
const LeafPhone: React.FC<{x: number; y: number; s?: number; text: string; color?: string; rot?: number}> = ({x, y, s = 1, text, color = '#C0392B', rot = -8}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
      <g filter={pf_()}><rect x={-34} y={-56} width={68} height={112} rx={14} fill="#3F7D5A" /><rect x={-26} y={-44} width={52} height={86} rx={6} fill="#DDEFE0" /></g>
      <text y={6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={13} fill={color}>{text}</text>
    </g>
  </Svg>
);
const Arc: React.FC<{x0: number; y0: number; x1: number; y1: number; h: number; t: number; n?: number; color?: string}> = ({x0, y0, x1, y1, h, t, n = 12, color = '#9CD3F0'}) => (
  <Svg>{Array.from({length: n}).map((_, i) => { const k = (t * 1.4 + i / n) % 1; return <circle key={i} cx={x0 + (x1 - x0) * k} cy={y0 + (y1 - y0) * k - Math.sin(Math.PI * k) * h} r={13 - k * 5} fill={color} stroke={C.charcoal} strokeWidth={2} />; })}</Svg>
);
const Bush: React.FC<{x: number; y: number; shake?: number; s?: number; dark?: boolean; part?: number}> = ({x, y, shake = 0, s = 1, dark, part = 0}) => (
  <Svg>
    <g filter={pb_()} transform={`translate(${shake ? Math.sin(shake * 50) * 6 : 0} 0)`}>
      {[[-90, -40, 80], [0, -80, 95], [90, -40, 80], [-40, -10, 70], [50, -10, 70]].map(([dx, dy, r], i) => <circle key={i} cx={x + dx * s + (dx < 0 ? -part : dx > 0 ? part : 0)} cy={y + dy * s} r={r * s} fill={dark ? (i % 2 ? '#2F5E45' : '#28503B') : i % 2 ? '#4E8A60' : '#3F7D5A'} opacity={part > 60 && dx === 0 ? 0 : 1} />)}
    </g>
  </Svg>
);
const Puff: React.FC<{x: number; y: number; k: number; color?: string; r?: number}> = ({x, y, k, color = '#E8DCC4', r = 34}) => k <= 0 || k >= 1 ? null : (
  <Svg><g opacity={1 - k}>{[-1, 0, 1].map((i) => <circle key={i} cx={x + i * 60 * (0.5 + k)} cy={y - 20 - Math.abs(i) * 10 - k * 40} r={r + k * 46} fill={color} stroke={C.charcoal} strokeWidth={3} />)}</g></Svg>
);
const Speed: React.FC<{x: number; y: number; dir: number}> = ({x, y, dir}) => <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${x - dir * 80} ${y - 120 + i * 40} l ${-dir * 110} 0`} stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" />)}</Svg>;
const WifiWaves: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2].map((i) => <path key={i} d={`M ${-30 - i * 26} ${-i * 22} Q 0 ${-30 - i * 40} ${30 + i * 26} ${-i * 22}`} stroke={C.charcoal} strokeWidth={7} fill="none" strokeLinecap="round" opacity={(Math.floor(t * 4) % 3) >= i ? 1 : 0.15} />)}</g></Svg>
);
const Notes: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <Svg>{[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <text key={i} x={x + 40 + k * 120} y={y - 40 - k * 160} fontSize={54} fill={C.charcoal} opacity={1 - k}>♪</text>; })}</Svg>;
const Zs: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => <Svg>{[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <text key={i} x={x + k * 80 * s} y={y - k * 160 * s} fontSize={(40 + k * 30) * s} fontFamily={F} fontWeight={800} fill="#6b7a8a" opacity={1 - k}>z</text>; })}</Svg>;
const Leaf: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = -30}) => <Svg><ellipse cx={x} cy={y} rx={26} ry={11} fill="#5E9E6E" transform={`rotate(${rot} ${x} ${y})`} filter={pf_()} /></Svg>;
const Sign: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
  <Svg><g filter={pf_()}><rect x={x - 8} y={y - 150} width={16} height={150} fill="#7a5a3a" /><path d={`M ${x - 110} ${y - 190} L ${x + 120} ${y - 196} L ${x + 150} ${y - 160} L ${x + 120} ${y - 126} L ${x - 110} ${y - 130} Z`} fill="#C8A26E" /></g>
    <text x={x + 10} y={y - 152} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#5a3a1a">{text}</text></Svg>
);

// ======================= 1-5: THE CLEARING =======================
const TA = {x: 700, y: 990}, ZA = {x: 900, y: 960}, MA = {x: 1300, y: 975}, EA = {x: 1680, y: 985}, PA = {x: 1000, y: 588}, PG = {x: 540, y: 960};
const MBR = {x: 1000, y: 604}, ZTOP = {x: 1290, y: 330}, BUSH = {x: 1450, y: 1000}, ZA2 = {x: 1490, y: 960};
const Clearing: React.FC<{t: number; on: number[]; cap?: {rot: number; dy: number; dx: number}; snap?: number; children: React.ReactNode; cam: {cx: number; cy: number; z: number}; shake?: number}> = ({t, on, cap, snap, children, cam, shake = 0}) => (
  <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Sky /><JungleMorning camX={-80} t={t} /><Ground />
    <Tree snap={snap} /><Router on={on} cap={cap} /><ClearingCable />
    {children}
    {cam.z < 1.6 && <Foreground camX={-60} t={t} />}
  </Camera>
);

const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1060, cy: 560, z: 2.4, push: 0.04}, {from: 2.4, cx: RX, cy: 500, z: 3.4, push: 0.05}, {from: 3.2, cx: PA.x, cy: 500, z: 3.2},
    {from: 4.8, cx: ZA.x, cy: 840, z: 3.0, push: 0.05}, {from: 8.4, cx: MA.x, cy: 850, z: 3.0}, {from: 10.2, cx: 1560, cy: 830, z: 2.8}, {from: 12.2, cx: 1150, cy: 700, z: 1.2},
  ], lt);
  const on = lt < 2.55 ? [1, 1, 1] : lt < 2.75 ? [1, 1, 0] : lt < 2.95 ? [1, 0, 0] : [0, 0, 0];
  const dead = lt > 3.0;
  return (
    <Clearing t={t} on={on} cam={cam} shake={lt > 3.2 && lt < 3.6 ? Math.sin(t * 90) * 10 : 0}>
      <Ellie x={EA.x} y={EA.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      {lt > 10.2 && <LeafPhone x={EA.x - 170} y={EA.y - 150} s={0.8} text="🍲 loading…" color={C.charcoal} />}
      <TurtelFront x={TA.x} y={TA.y} scale={0.7} t={tc} viseme="rest" blink={blink(tc)} shock={dead ? 0.4 : 0} />
      <Mango x={MA.x} y={MA.y} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={dead ? 1 : 0} />
      {lt > 8.4 && <LeafPhone x={MA.x - 90} y={MA.y - 130} s={0.8} text="📹 0:00" color={C.charcoal} />}
      <Zip x={ZA.x} y={ZA.y} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} shock={dead ? 1 : 0} />
      {lt > 4.8 && <LeafPhone x={ZA.x + 90} y={ZA.y - 110} s={0.8} text="GAME OVER" />}
      {lt > 5 && lt < 8.2 && <Sweat x={ZA.x + 40} y={ZA.y - 190} t={t} />}
      <Pip x={PA.x} y={PA.y} scale={0.5} t={t} flap={lt > 3.2 && lt < 4.6 ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
      <LeafPhone x={PA.x + 70} y={PA.y - 80} s={0.85} text={dead ? 'NO SIGNAL' : '🔴 LIVE'} />
    </Clearing>
  );
};

const Panic: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: TA.x, cy: 690, z: 2.6, push: 0.04}, {from: 3.0, cx: 1100, cy: 700, z: 1.25}, {from: 5.6, cx: 1000, cy: 420, z: 3.0}, {from: 8.8, cx: MA.x, cy: 850, z: 3.0},
    {from: 12.4, cx: 1560, cy: 830, z: 2.8}, {from: 13.9, cx: TA.x, cy: 690, z: 2.8, push: 0.05}, {from: 15.6, cx: 1100, cy: 850, z: 2.2}, {from: 16.8, cx: TA.x + 60, cy: 720, z: 2.0, push: 0.05}, {from: 19.9, cx: 1150, cy: 700, z: 1.25},
  ], lt);
  const run = lt > 3.0 && lt < 8.6;
  const a = (lt - 3.0) * 3.2;
  const zip = run ? {x: 1100 + Math.cos(a) * 460, y: 975 + Math.sin(a) * 26, flip: Math.sin(a) > 0} : {x: ZA.x, y: ZA.y, flip: false};
  const pip = lt < 8.4 ? {x: lt < 5.6 ? 1000 + Math.cos(t * 4) * 300 : 1000 + Math.sin(t * 3) * 20, y: lt < 5.6 ? 420 + Math.sin(t * 8) * 60 : 430 + Math.sin(t * 6) * 12} : PG;
  const shock = lt < 13.9;
  return (
    <Clearing t={t} on={[0, 0, 0]} cam={cam} shake={run && cam.z < 1.5 ? Math.sin(t * 40) * 4 : 0}>
      <Rot x={EA.x} y={EA.y} deg={run ? Math.sin(t * 30) * 3 : 0}><Ellie x={EA.x} y={EA.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} /></Rot>
      <TurtelFront x={TA.x} y={TA.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} smug={lt > 13.9 && lt < 16.6} />
      <Mango x={MA.x} y={MA.y - (run || (lt > 8.8 && lt < 12) ? hop(t, 9, 40) : 0)} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={shock ? 1 : 0} />
      {run && [0.07, 0.14].map((d, i) => { const b = (lt - d - 3.0) * 3.2; return <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: 0.25 - i * 0.1}}><Zip x={1100 + Math.cos(b) * 460} y={975 + Math.sin(b) * 26} scale={0.6} flip={Math.sin(b) > 0} running t={tc} /></div>; })}
      <Zip x={zip.x} y={zip.y} scale={0.6} flip={zip.flip} running={run} t={tc} mouth={mouthOf('zip', t, pf)} shock={shock ? 1 : 0} />
      {run && <Speed x={zip.x} y={zip.y} dir={zip.flip ? -1 : 1} />}
      {lt > 15.6 && lt < 16.8 && <Svg><text x={1100} y={700} textAnchor="middle" fontSize={80} fill="#6b7a8a" fontFamily={F} fontWeight={800}>…</text></Svg>}
      <Pip x={pip.x} y={pip.y} scale={0.5} flip={lt > 8.4} t={t} flap={lt < 8.4 ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
      {lt > 5.6 && lt < 8.4 && <Sweat x={pip.x + 40} y={pip.y - 200} t={t} />}
    </Clearing>
  );
};

const MangoFix: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: MA.x, cy: 850, z: 3.0, push: 0.05}, {from: 4.2, cx: 1160, cy: 700, z: 1.45}, {from: 5.6, cx: 1100, cy: 560, z: 2.6}, {from: 7.0, cx: 1120, cy: 520, z: 3.3, push: 0.05},
    {from: 10.0, cx: TA.x, cy: 690, z: 2.6}, {from: 11.2, cx: 950, cy: 680, z: 1.4}, {from: 13.2, cx: TA.x, cy: 690, z: 2.8, push: 0.05}, {from: 19.2, cx: 1065, cy: 520, z: 3.0},
    {from: 23.0, cx: 560, cy: 860, z: 3.0}, {from: 25.0, cx: 1065, cy: 520, z: 3.0, push: 0.05}, {from: 28.0, cx: 1150, cy: 700, z: 1.25},
  ], lt);
  const leapK = iv(lt, [4.4, 4.9], [0, 1]);
  const m = lt < 4.4 ? {x: MA.x, y: MA.y, flip: true} : lt < 4.9 ? {x: lerp(MA.x, MBR.x, leapK), y: lerp(MA.y, MBR.y, leapK) - Math.sin(Math.PI * leapK) * 160, flip: true} : {x: MBR.x, y: MBR.y, flip: false};
  const capRot = iv(lt, [8.8, 9.2, 10.5, 10.7], [0, -50, -50, 20]);
  const fly = iv(lt, [11.2, 12.6], [0, 1]);
  const cap = lt > 12.6 && lt < 13.0 ? {rot: 0, dy: -900, dx: 0} : {rot: capRot + fly * 720, dy: -Math.sin(Math.PI * Math.min(fly, 0.999)) * 420 - (fly > 0 && fly < 1 ? fly * 200 : 0), dx: fly * -120};
  const geyser = lt > 11.2 && lt < 13.0;
  const wet = lt > 11.6;
  return (
    <Clearing t={t} on={[0, 0, 0]} cap={cap} cam={cam} shake={lt > 11.3 && lt < 11.8 ? Math.sin(t * 90) * 10 : 0}>
      <Ellie x={EA.x} y={EA.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      <TurtelFront x={TA.x} y={TA.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={lt > 11.3 && lt < 12.8 ? 0.9 : lt > 10 && lt < 11.2 ? 0.3 : 0} smug={lt > 13.2 && lt < 16.2} />
      {wet && [0, 1, 2].map((i) => <Sweat key={i} x={TA.x - 70 + i * 70} y={600 + ((t * 120 + i * 40) % 80)} t={t + i} />)}
      {geyser && <Arc x0={RX} y0={RY - 60} x1={TA.x} y1={650} h={360} t={t} n={16} />}
      <Zip x={ZA.x} y={ZA.y} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 11.3 && lt < 14 ? 1 : 0} />
      <Mango x={m.x} y={m.y} scale={0.6} flip={m.flip} t={tc} mouth={mouthOf('mango', t, pf)} shock={lt > 11.3 && lt < 12.4 ? 1 : 0} laugh={lt > 19.2 && lt < 23} />
      {lt > 4.4 && lt < 4.9 && <Speed x={m.x} y={m.y} dir={-1} />}
      <Puff x={MBR.x} y={MBR.y} k={iv(lt, [4.9, 5.5], [0, 1])} r={24} />
      <Pip x={PG.x} y={PG.y} scale={0.5} t={t} mouth={mouthOf('pip', t, pf)} />
      {lt > 23 && <LeafPhone x={PG.x + 70} y={PG.y - 90} s={0.8} text="NO SIGNAL" />}
    </Clearing>
  );
};

const ZipClimb: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: ZA.x, cy: 840, z: 3.0, push: 0.05}, {from: 4.4, cx: 1200, cy: 560, z: 1.15}, {from: 7.6, cx: 1310, cy: 260, z: 2.8, push: 0.06}, {from: 11.0, cx: 1360, cy: 170, z: 4.0},
    {from: 12.6, cx: 1310, cy: 260, z: 2.8}, {from: 15.6, cx: 1380, cy: 330, z: 3.2}, {from: 16.4, cx: 1250, cy: 640, z: 1.25}, {from: 18.4, cx: BUSH.x, cy: 900, z: 3.0},
    {from: 22.6, cx: TA.x, cy: 690, z: 2.6}, {from: 25.0, cx: BUSH.x, cy: 890, z: 3.2, push: 0.05}, {from: 28.4, cx: 1150, cy: 700, z: 1.25},
  ], lt);
  let z = {x: ZA.x, y: ZA.y, run: false, spin: 0};
  if (lt > 4.6 && lt < 7.4) { const k = (lt - 4.6) / 2.8; const x = k < 0.2 ? lerp(ZA.x, RX + 50, k / 0.2) : k < 0.85 ? RX + 50 : lerp(RX + 50, ZTOP.x, (k - 0.85) / 0.15); z = {x, y: lerp(ZA.y, ZTOP.y, k) - Math.abs(Math.sin(k * 7 * Math.PI)) * 50, run: true, spin: 0}; }
  else if (lt >= 7.4 && lt < 16.5) z = {x: ZTOP.x, y: ZTOP.y, run: false, spin: 0};
  else if (lt >= 16.5 && lt < 17.4) { const k = (lt - 16.5) / 0.9; z = {x: lerp(ZTOP.x, BUSH.x, k), y: lerp(ZTOP.y, BUSH.y + 30, k * k), run: false, spin: k * 540}; }
  else if (lt >= 17.4) z = {x: BUSH.x, y: lt > 25 ? BUSH.y - 95 : BUSH.y + 40, run: false, spin: 0};
  const snap = iv(lt, [16.4, 16.6], [0, 1]);
  return (
    <Clearing t={t} on={[0, 0, 0]} snap={snap} cam={cam} shake={(lt > 17.4 && lt < 17.8) || (lt > 16.4 && lt < 16.6) ? Math.sin(t * 90) * 10 : 0}>
      <Ellie x={EA.x} y={EA.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      <TurtelFront x={TA.x} y={TA.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={lt > 16.5 && lt < 18 ? 0.8 : lt > 22.6 && lt < 25 ? 0.4 : 0} />
      <Mango x={MA.x} y={MA.y} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={lt > 16.5 && lt < 18 ? 1 : 0} />
      <Pip x={PG.x} y={PG.y} scale={0.5} t={t} mouth={mouthOf('pip', t, pf)} />
      <Rot x={z.x} y={z.y - 60} deg={z.spin}><Zip x={z.x} y={z.y} scale={0.6} running={z.run} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 15.6 && lt < 17.4 ? 1 : 0} /></Rot>
      {z.run && <Speed x={z.x} y={z.y} dir={-1} />}
      {lt > 9.4 && lt < 16.5 && <LeafPhone x={ZTOP.x + 70} y={ZTOP.y - 190} s={1.0} rot={-4} text={lt < 13 ? '▂ 1 BAR!' : `loading${'.'.repeat(1 + Math.floor(lt * 3) % 3)}`} color="#2E7D32" />}
      <Bush x={BUSH.x} y={BUSH.y} shake={lt > 17.4 && lt < 18 ? t : 0} />
      {lt > 25 && <LeafPhone x={BUSH.x + 100} y={BUSH.y - 230} s={0.8} text="loading…" color="#2E7D32" />}
      <Puff x={BUSH.x} y={BUSH.y - 60} k={iv(lt, [17.4, 18.0], [0, 1])} color="#7FB069" />
      {lt > 17.8 && lt < 25 && <Stars x={BUSH.x} y={BUSH.y - 150} t={t} r={60} />}
      {lt > 25 && <Leaf x={BUSH.x + 10} y={BUSH.y - 190} />}
    </Clearing>
  );
};

const PipWifi: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 560, cy: 860, z: 3.0}, {from: 2.6, cx: 960, cy: 560, z: 1.6}, {from: 3.6, cx: 960, cy: 430, z: 2.6, push: 0.05}, {from: 7.6, cx: 1150, cy: 700, z: 1.25},
    {from: 8.5, cx: 1560, cy: 830, z: 2.8}, {from: 9.7, cx: MA.x, cy: 850, z: 3.0}, {from: 11.4, cx: 960, cy: 430, z: 2.8}, {from: 13.4, cx: 1150, cy: 720, z: 1.25},
    {from: 15.4, cx: TA.x, cy: 690, z: 2.6}, {from: 17.0, cx: 1560, cy: 830, z: 2.6, push: 0.05}, {from: 21.0, cx: 1150, cy: 700, z: 1.25},
  ], lt);
  const fly = lt > 2.6;
  const p = !fly ? PG : {x: lerp(PG.x, 960, (lt - 2.6) / 0.8) + Math.sin(t * 2) * 15, y: lerp(PG.y, 470, (lt - 2.6) / 0.8) + Math.sin(t * 5) * 10};
  const phones = lt > 6.5 && lt < 11.2;
  const leg = lt > 12.6 ? Math.sin(t * 5) * (4 + Math.min(6, (lt - 12.6))) : 0;
  return (
    <Clearing t={t} on={[0, 0, 0]} cam={cam}>
      <Rot x={EA.x} y={EA.y} deg={leg * 0.8}><Ellie x={EA.x} y={EA.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} /></Rot>
      {phones && <LeafPhone x={EA.x - 170} y={EA.y - 200} s={0.9} text="NO SIGNAL" />}
      <Rot x={TA.x} y={TA.y} deg={-leg}><TurtelFront x={TA.x} y={TA.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={lt > 12.6 ? 0.3 : 0} /></Rot>
      {phones && <LeafPhone x={TA.x + 120} y={640} s={0.9} text="NO SIGNAL" />}
      <Rot x={MA.x} y={MA.y} deg={leg * 1.2}><Mango x={MA.x} y={MA.y} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} /></Rot>
      {phones && <LeafPhone x={MA.x - 40} y={MA.y - 230} s={0.9} text="NO SIGNAL" />}
      <Rot x={ZA2.x} y={ZA2.y} deg={-leg * 1.1}><Zip x={ZA2.x} y={ZA2.y} scale={0.6} flip t={tc} mouth={mouthOf('zip', t, pf)} /></Rot>
      <Leaf x={ZA2.x - 50} y={ZA2.y - 165} />
      {phones && <LeafPhone x={ZA2.x + 40} y={ZA2.y - 220} s={0.9} text="NO SIGNAL" />}
      <Bush x={BUSH.x + 260} y={BUSH.y} s={0.8} />
      <Pip x={p.x} y={p.y} scale={0.5} t={t} flap={fly ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
      {lt > 3.8 && lt < 7.6 && <WifiWaves x={p.x} y={p.y - 170} t={t} />}
      {lt > 12.6 && lt < 21 && <Sweat x={EA.x - 120} y={EA.y - 300} t={t} />}
    </Clearing>
  );
};

// ======================= 6: THE HILL =======================
const sstep = (k: number) => { const c = Math.max(0, Math.min(1, k)); return c * c * (3 - 2 * c); };
const hillY = (x: number) => x <= 1100 ? 1000 - 570 * sstep((x + 100) / 1200) : x <= 1850 ? 430 : 430 + (x - 1850) * 0.95;
const hillDeg = (x: number) => Math.atan2(hillY(x + 5) - hillY(x - 5), 10) * 180 / Math.PI;
const HillBG: React.FC<{t: number}> = ({t}) => {
  const pts: string[] = [];
  for (let x = -1400; x <= 3400; x += 40) pts.push(`${x} ${Math.min(1200, hillY(x))}`);
  return (
    <>
      <Sky c="linear-gradient(180deg, #CFE6EE 0%, #F3E9D2 60%, #EADFC4 100%)" />
      <Svg>
        <g filter={pb_()}>
          <ellipse cx={400} cy={900} rx={900} ry={300} fill="#A9CBA0" /><ellipse cx={2600} cy={880} rx={1000} ry={330} fill="#A9CBA0" />
          {[0, 1].map((i) => <g key={i} transform={`translate(${(t * 14 + i * 1300) % 3600 - 800} 0)`}><ellipse cx={300} cy={180} rx={150} ry={40} fill="#FBF4E4" /><ellipse cx={380} cy={160} rx={90} ry={38} fill="#FBF4E4" /></g>)}
          <path d={`M -1400 1600 L ${pts.join(' L ')} L 3400 1600 Z`} fill="#6A9D5A" />
          <path d={`M ${pts.join(' L ')}`} stroke="#4E7E48" strokeWidth={14} fill="none" />
        </g>
        {[150, 520, 860, 1300, 1600, 2050].map((x, i) => <g key={i} filter={pf_()}><circle cx={x} cy={hillY(x) + 30} r={10} fill={i % 2 ? '#F4C95D' : '#E8A4A0'} /><path d={`M ${x} ${hillY(x) + 40} l 0 30`} stroke="#3F7D5A" strokeWidth={4} /></g>)}
      </Svg>
      <Sign x={1960} y={hillY(1960)} text="SUMMIT 📶?" />
    </>
  );
};
const Hill: React.FC<P> = ({t, lt, tc, pf}) => {
  const A = ach.achoo;
  const ex = lt < 1.5 ? 200 : lt < 12 ? lerp(200, 1180, (lt - 1.5) / 10.5) : 1180;
  const walking = lt > 1.5 && lt < 12;
  const ey = hillY(ex) - (walking ? hop(t, 6, 6) : 0);
  const deg = walking ? hillDeg(ex) * 0.8 : 0;
  const sneezeTilt = iv(lt, [A - 3.2, A - 0.4, A, A + 0.6], [0, -8, 10, 0]);
  const cam = shotAt([
    {from: 0, cx: 330, cy: 780, z: 2.2}, {from: 5.6, cx: 640, cy: 620, z: 1.05, dx: 400}, {from: 7.6, cx: lerp(200, 1180, 6.1 / 10.5) + 30, cy: hillY(770) - 230, z: 2.3, dx: 260},
    {from: 11.6, cx: 1450, cy: 420, z: 1.3}, {from: 13.2, cx: 1640, cy: 300, z: 3.0, push: 0.05}, {from: 15.8, cx: 1330, cy: 260, z: 2.6}, {from: 19.0, cx: 1640, cy: 300, z: 3.0},
    {from: 20.6, cx: 1430, cy: 340, z: 3.2}, {from: 22.6, cx: 1230, cy: 250, z: 2.0, push: 0.05}, {from: 25.4, cx: 1300, cy: 140, z: 3.2}, {from: 27.6, cx: 1300, cy: 170, z: 3.0},
    {from: 30.2, cx: 1210, cy: 290, z: 3.0, push: 0.1}, {from: A - 0.1, cx: 1500, cy: 520, z: 1.0}, {from: A + 1.8, cx: 2100, cy: 700, z: 1.5, dx: 200}, {from: A + 4.0, cx: 2330, cy: 860, z: 2.4},
  ], lt);
  const onBack = lt < 12.6;
  const hopOn = (i: number) => iv(lt, [2.6 + i * 0.5, 3.0 + i * 0.5], [0, 1]);
  const off = iv(lt, [12.0, 12.6], [0, 1]);
  const blown = lt > A;
  const rollK = (i: number) => iv(lt, [A + 0.2 + i * 0.15, A + 4.0 + i * 0.1], [0, 1]);
  const rollX = (x0: number, i: number) => lerp(x0, 2250 + i * 90, rollK(i));
  const ground = [{x: 1330, s: 0}, {x: 1430, s: 1}, {x: 1520, s: 2}];
  const riderPos = (i: number, x0: number, y0: number) => {
    if (onBack) { const k = hopOn(i); const bx = ex + [-95, -40, 20][i] * 1, by = ey - 175; return {x: lerp(x0, bx, k), y: lerp(y0, by, k) - Math.sin(Math.PI * k) * 80, rot: deg}; }
    if (!blown) { const k = off; const gx = ground[i].x; return {x: lerp(ex - 40, gx, k), y: lerp(ey - 175, 430, k) - Math.sin(Math.PI * k) * 60, rot: 0}; }
    const k = rollK(i); const x = rollX(ground[i].x, i); return {x, y: hillY(x) - (k < 1 ? 20 : 0), rot: k < 1 ? k * 1080 : 0};
  };
  const tP = riderPos(0, 330, 1000), zP = riderPos(1, 420, 990), mP = riderPos(2, 500, 995);
  const leoK = iv(lt, [A + 0.6, A + 4.6], [0, 1]);
  const leoX = blown ? lerp(1680, 2480, leoK) : 1680;
  const pip = blown ? {x: lerp(1300, 2600, iv(lt, [A, A + 2], [0, 1])), y: 180 - iv(lt, [A, A + 2], [0, 1]) * 100} : lt < 12.6 ? {x: ex + 60, y: ey - 360 + Math.sin(t * 4) * 12} : {x: 1300, y: 180 + Math.sin(t * 4) * 10};
  const pile = lt > A + 4.2;
  return (
    <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={(lt > A && lt < A + 0.5) ? Math.sin(t * 90) * 14 : 0}>
      <HillBG t={t} />
      {/* Leo on the summit */}
      <Rot x={leoX} y={hillY(leoX)} deg={blown && leoK < 1 ? leoK * 720 : 0}>
        <Leo x={leoX} y={hillY(leoX)} scale={0.7} flip t={tc} mouth={mouthOf('leo', t, pf)} mood={lt > 19 && lt < 20.6 ? 'smug' : 'proud'} shock={(lt > 11.6 && lt < 13.2) || blown ? 1 : 0} />
      </Rot>
      {!blown && lt > 11.6 && <LeafPhone x={1530} y={360} s={0.7} text={lt > 25.6 ? '▂▄ 2 BARS' : 'NO SIGNAL'} color={lt > 25.6 ? '#2E7D32' : '#C0392B'} />}
      {/* Ellie (riders sit on her back while she climbs) */}
      <Rot x={ex} y={ey} deg={deg + sneezeTilt}>
        <Ellie x={ex} y={ey} scale={0.6} talking={talking('ellie', t)} t={tc} />
      </Rot>
      {lt > 22.8 && !blown && <WifiWaves x={ex + 175} y={ey - 260} t={t} s={1.1} />}
      {lt > A - 3 && lt < A && <Sweat x={ex + 150} y={ey - 220} t={t} />}
      {lt > A && lt < A + 1.2 && <Svg>{Array.from({length: 7}).map((_, i) => { const k = iv(lt, [A, A + 1.2], [0, 1]); return <path key={i} d={`M ${ex + 200 + k * 500} ${ey - 120 - i * 40} l 220 ${(i - 3) * 14}`} stroke="rgba(255,255,255,0.85)" strokeWidth={9} strokeLinecap="round" />; })}</Svg>}
      {/* riders */}
      <Rot x={tP.x} y={tP.y - 80} deg={tP.rot}><Turtel x={tP.x} y={tP.y} scale={0.4} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} surprised={blown || (lt > 11.6 && lt < 14) ? 1 : 0} walking={false} /></Rot>
      <Rot x={zP.x} y={zP.y - 60} deg={zP.rot}><Zip x={zP.x} y={zP.y} scale={0.42} t={tc} mouth={mouthOf('zip', t, pf)} shock={blown || (lt > 20.6 && lt < 22) ? 1 : 0} /></Rot>
      <Rot x={mP.x} y={mP.y - 60} deg={mP.rot}><Mango x={mP.x} y={mP.y} scale={0.42} t={tc} mouth={mouthOf('mango', t, pf)} shock={blown ? 1 : 0} /></Rot>
      <Pip x={pip.x} y={pip.y} scale={0.45} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
      {lt > 25.6 && !blown && <LeafPhone x={pip.x + 70} y={pip.y - 40} s={0.9} text="▂▄ 2 BARS" color="#2E7D32" />}
      {pile && <Stars x={2320} y={hillY(2320) - 140} t={t} r={70} />}
      {pile && <Puff x={2300} y={hillY(2300)} k={iv(lt, [A + 4.0, A + 4.8], [0, 1])} r={40} />}
      {cam.z < 1.6 && <Foreground camX={-60} t={t} />}
    </Camera>
  );
};

// ======================= 7: SUNSET RIVERBANK =======================
const SunsetBG: React.FC<{t: number}> = ({t}) => (
  <>
    <Sky c="linear-gradient(180deg, #F2A37A 0%, #F7CFA0 45%, #F3E1BE 100%)" />
    <Svg>
      <g filter={pb_()}>
        <circle cx={1500} cy={700} r={170} fill="#F08A4B" opacity={0.9} />
        {[[200, 640, 160], [520, 620, 190], [2000, 640, 180], [1850, 660, 140], [-200, 660, 160]].map(([x, y, r], i) => <g key={i}><rect x={x - 14} y={y} width={28} height={260} fill="#3E3A2E" opacity={0.55} /><circle cx={x} cy={y} r={r} fill="#4E5A3E" opacity={0.55} /></g>)}
        <rect x={-1500} y={860} width={5400} height={100} fill="#E59A6A" />
        <rect x={-1500} y={880} width={5400} height={80} fill="#6FA6B8" opacity={0.85} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${(i * 420 + t * 30) % 2400 - 200} ${900 + (i % 3) * 18} q 40 -8 80 0`} stroke="#F7CFA0" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    </Svg>
    <Ground y={960} c="linear-gradient(180deg, #5E8F50 0%, #4E7E48 100%)" />
  </>
);
const Sad: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1100, cy: 700, z: 1.15, push: 0.03}, {from: 1.6, cx: 800, cy: 850, z: 3.0}, {from: 4.2, cx: 600, cy: 840, z: 3.0}, {from: 7.0, cx: 990, cy: 840, z: 3.0},
    {from: 10.4, cx: 1560, cy: 830, z: 2.8}, {from: 13.2, cx: 800, cy: 850, z: 3.0}, {from: 15.6, cx: 1100, cy: 760, z: 1.4}, {from: 16.8, cx: 1350, cy: 720, z: 2.6, push: 0.05},
    {from: 18.4, cx: 1250, cy: 960, z: 3.0, dx: -450}, {from: 20.2, cx: 1350, cy: 720, z: 2.8, push: 0.06}, {from: 22.0, cx: 1100, cy: 760, z: 1.3},
  ], lt);
  const up = lt > 21.6;
  const sadPose = lt < 15.6;
  return (
    <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
      <SunsetBG t={t} />
      <Svg><path d="M -900 988 L 2900 992" stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" />
        {lt > 17 && lt < 22 && <g opacity={0.6 + 0.4 * Math.sin(t * 10)}><circle cx={lerp(1500, 700, (lt - 17) / 4)} cy={988} r={14} fill="#FFF6C8" /></g>}</Svg>
      <Ellie x={1650} y={985} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      <Zip x={600} y={965 - (up ? hop(t, 6, 12) : 0)} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 15.6 && lt < 17 ? 1 : 0} />
      <Leaf x={560} y={868} rot={20} />
      <Mango x={800} y={975} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} shock={lt > 15.6 && lt < 17 ? 1 : 0} />
      <Leaf x={812} y={862} rot={-10} />
      <Svg><ellipse cx={990} cy={975} rx={70} ry={26} fill="#8E8A80" filter={pf_()} /></Svg>
      <Pip x={990} y={958} scale={0.5} flip t={t} mouth={mouthOf('pip', t, pf)} />
      <TurtelFront x={1350} y={990} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc) || sadPose} shock={lt > 16.8 && lt < 18.4 ? 0.5 : 0} smug={lt > 20.2} />
      {sadPose && <Svg>{[600, 800, 990].map((x, i) => <text key={i} x={x - 40} y={760} fontSize={46} fill="#6b7a8a" fontFamily={F} fontWeight={800} opacity={0.7}>…</text>)}</Svg>}
    </Camera>
  );
};

// ======================= 8: FOLLOW THE CABLE (grass → river → bushes) =======================
const GrassBlades: React.FC<{t: number; y?: number; seed?: number; bend?: (x: number) => number; h?: number}> = ({t, y = 1010, seed = 0, bend = () => 0, h = 1}) => (
  <Svg><g filter={pf_()}>{Array.from({length: 60}).map((_, i) => { const x = -400 + i * 52 + ((i * 37 + seed) % 23); const hh = (120 + ((i * 53 + seed) % 90)) * h; const b = bend(x) + Math.sin(t * 2 + i) * 6; return <path key={i} d={`M ${x - 16} ${y} Q ${x + b * 0.5} ${y - hh * 0.6} ${x + b} ${y - hh} Q ${x + 6 + b * 0.5} ${y - hh * 0.5} ${x + 16} ${y} Z`} fill={i % 3 === 0 ? '#3F7D5A' : i % 3 === 1 ? '#4E8A60' : '#5E9E6E'} />; })}</g></Svg>
);
const STONES = [700, 860, 1020, 1180, 1340];
const Follow: React.FC<P> = ({t, lt, tc, pf}) => {
  const part = lt < 11 ? 'grass' : lt < 26 ? 'river' : 'bush';
  if (part === 'grass') {
    const cam = shotAt([{from: 0, cx: 640, cy: 840, z: 2.8}, {from: 1.4, cx: 960, cy: 700, z: 1.2}, {from: 4.0, cx: 400, cy: 840, z: 3.0}, {from: 6.8, cx: 420, cy: 860, z: 2.4, dx: 300}, {from: 9.2, cx: 960, cy: 760, z: 1.3, dx: 250}], lt);
    const zx = lt < 1.4 ? 620 : lt < 2.0 ? lerp(620, 2500, (lt - 1.4) / 0.6) : lt < 4.0 ? 2500 : lt < 4.4 ? lerp(-400, 400, (lt - 4.0) / 0.4) : lt < 9.2 ? 400 : lerp(400, 1400, (lt - 9.2) / 1.8);
    const zRun = (lt > 1.4 && lt < 2.0) || (lt > 4.0 && lt < 4.4) || lt > 9.2;
    const trail = lt > 1.8 && lt < 3.8 ? lerp(800, 2300, (lt - 1.8) / 2) : -9999;
    const tx = lt < 6.8 ? 300 : lerp(300, 1100, (lt - 6.8) / 4.2);
    const ellX = lerp(-250, 650, (lt - 6) / 5);
    return (
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <Sky /><JungleMorning camX={300} t={t + 3} /><Ground />
        <GrassBlades t={t} y={1002} seed={11} h={1.3} />
        <Svg><path d="M -900 995 L 2900 995" stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" /></Svg>
        <Ellie x={ellX} y={985} scale={0.55} talking={talking('ellie', t)} t={tc} />
        <Mango x={ellX - 20} y={985 - 180} scale={0.4} t={tc} mouth={mouthOf('mango', t, pf)} />
        <Turtel x={tx} y={1000} scale={0.6} walking={lt > 6.8} stepFrame={Math.floor(pf / 2)} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} />
        <Zip x={zx} y={965 - (zRun ? 0 : hop(t, 5, 6))} scale={0.6} running={zRun} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 4.4 && lt < 6.2 ? 1 : 0} />
        {zRun && <Speed x={zx} y={965} dir={1} />}
        <Pip x={lerp(200, 1300, (lt - 6) / 5)} y={560 + Math.sin(t * 4) * 14} scale={0.45} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
        <GrassBlades t={t} y={1060} seed={3} h={0.9} bend={(x) => Math.abs(x - trail) < 160 ? 40 * Math.sin(t * 30) : 0} />
        {lt > 4.4 && lt < 6.6 && <Svg><text x={400} y={760} textAnchor="middle" fontSize={70} fontFamily={F} fontWeight={800} fill={C.charcoal}>?</text></Svg>}
      </Camera>
    );
  }
  if (part === 'river') {
    const r = lt - 11;
    const cam = shotAt([{from: 0, cx: 960, cy: 700, z: 1.2}, {from: 1.4, cx: 420, cy: 760, z: 2.4}, {from: 2.4, cx: 640, cy: 880, z: 2.6}, {from: 4.6, cx: 520, cy: 760, z: 2.4, dx: 200},
      {from: 7.4, cx: 900, cy: 900, z: 2.8, dx: 300}, {from: 9.4, cx: 1000, cy: 860, z: 2.0, dx: 300}, {from: 11.6, cx: 1000, cy: 700, z: 1.2}], r);
    const tx = r < 1.8 ? lerp(330, 560, r / 1.8) : r < 2.2 ? lerp(560, 650, (r - 1.8) / 0.4) : r < 10 ? lerp(650, 1480, (r - 2.2) / 7.8) : lerp(1480, 1640, (r - 10) / 1);
    const swim = r > 2.2 && r < 10;
    const ty = swim ? 1030 + Math.sin(t * 3) * 6 : 1000 - (r > 1.8 && r < 2.2 ? Math.sin(Math.PI * (r - 1.8) / 0.4) * 60 : 0);
    const ex = lerp(200, 1720, (r - 2.0) / 11);
    const inWater = ex > 600 && ex < 1500;
    const ey = 985 + (inWater ? 50 : 0) - hop(t, 6, 6);
    const zi = Math.floor(iv(r, [8.6, 12.0], [0, 6]));
    const zk = iv(r, [8.6, 12.0], [0, 6]) - zi;
    const zPath = [420, ...STONES, 1650];
    const zx = r < 8.6 ? 420 : r >= 12.0 ? 1650 : lerp(zPath[zi], zPath[Math.min(6, zi + 1)], zk);
    const zy = (r < 8.6 || r >= 12) ? 960 : 935 - Math.sin(Math.PI * zk) * 70;
    return (
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <Sky /><JungleMorning camX={600} t={t + 9} /><Ground />
        <Svg><g filter={pb_()}><rect x={600} y={880} width={900} height={600} fill="#4F8FAE" /></g>
          <path d="M -900 995 L 600 995 Q 640 1040 700 1050 L 1400 1050 Q 1460 1040 1500 995 L 2900 995" stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" /></Svg>
        <Rot x={ex} y={ey} deg={0}><Ellie x={ex} y={ey} scale={0.55} talking={talking('ellie', t)} t={tc} /></Rot>
        <Mango x={ex - 30} y={ey - 165} scale={0.4} t={tc} mouth={mouthOf('mango', t, pf)} shock={r > 1.4 && r < 3 ? 1 : 0} />
        <Pip x={ex + 40} y={ey - 215} scale={0.4} t={t} mouth={mouthOf('pip', t, pf)} />
        <Turtel x={tx} y={ty} scale={0.55} walking={!swim && r < 1.8} stepFrame={Math.floor(pf / 2)} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} />
        <Svg>
          <rect x={600} y={935} width={900} height={500} fill="#5FA3C2" opacity={0.88} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${650 + ((i * 230 + t * 40) % 800)} ${960 + i * 20} q 30 -8 60 0`} stroke="#A8D8EA" strokeWidth={5} fill="none" strokeLinecap="round" />)}
          <g filter={pf_()}>{STONES.map((x) => <ellipse key={x} cx={x} cy={945} rx={62} ry={20} fill="#8E8A80" />)}</g>
          <g filter={pb_()}><path d="M -900 960 L 610 960 Q 600 1000 560 1040 L -900 1040 Z" fill="#5E8F50" /><path d="M 1490 960 L 2900 960 L 2900 1040 L 1540 1040 Q 1500 1000 1490 960 Z" fill="#5E8F50" /></g>
        </Svg>
        {swim && <Svg><circle cx={tx - 70} cy={1000} r={10} fill="rgba(220,245,255,0.8)" stroke={C.charcoal} strokeWidth={2} /></Svg>}
        <Puff x={660} y={950} k={iv(r, [2.2, 3.0], [0, 1])} color="#A8D8EA" r={30} />
        <Zip x={zx} y={zy} scale={0.55} running={r > 8.6 && r < 12} t={tc} mouth={mouthOf('zip', t, pf)} />
        {cam.z < 1.6 && <Foreground camX={-60} t={t} />}
      </Camera>
    );
  }
  const b = lt - 26;
  const cam = shotAt([{from: 0, cx: 960, cy: 720, z: 1.2}, {from: 1.0, cx: 900, cy: 840, z: 3.0}, {from: 2.6, cx: 1380, cy: 820, z: 2.4, push: 0.06}, {from: 4.4, cx: 1000, cy: 560, z: 3.0},
    {from: 6.2, cx: 1100, cy: 780, z: 1.4}, {from: 7.8, cx: 1380, cy: 860, z: 2.6, push: 0.06}], b);
  const sneak = Math.min(1, b / 6);
  return (
    <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
      <Sky /><JungleMorning camX={-500} t={t + 5} /><Ground c="linear-gradient(180deg, #4E7E48 0%, #3F6B3C 100%)" /><Dim a={0.18} />
      <Bush x={300} y={1000} dark s={1.2} /><Bush x={1900} y={1000} dark s={1.3} />
      <Svg><path d="M -900 995 L 1380 995" stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" /></Svg>
      <Ellie x={lerp(-100, 420, sneak)} y={985} scale={0.55} talking={talking('ellie', t)} t={tc} />
      <Mango x={lerp(200, 640, sneak)} y={975} scale={0.55} t={tc} mouth={mouthOf('mango', t, pf)} />
      <Turtel x={lerp(400, 790, sneak)} y={1000} scale={0.55} walking={b < 6} stepFrame={Math.floor(pf / 2)} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} surprised={b > 7.4 ? 1 : 0} />
      <Zip x={lerp(600, 960, sneak)} y={965 - (b < 6 ? hop(t, 4, 10) : 0)} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} shock={b > 1 && b < 3 ? 1 : 0} />
      <Pip x={1000} y={560 + Math.sin(t * 5) * 10} scale={0.45} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
      <Bush x={1380} y={1005} s={1.4} shake={b > 0 && b < 7.4 ? t : 0} part={iv(b, [7.4, 8.8], [0, 160])} />
      {b < 8 && <Zs x={1400} y={820} t={t} s={1.2} />}
      {b > 8.2 && <Svg><path d={`M 1260 835 Q 1380 ${905 + Math.sin(t * 2) * 8} 1500 835`} stroke="#3B6E50" strokeWidth={10} fill="none" /></Svg>}
    </Camera>
  );
};

// ======================= 9-11: THE HAMMOCK SPOT =======================
const HC = 960;
const SNZ = {x: HC + 77, y: 838};
const TH = {x: 1500, y: 990}, ZH = {x: 1250, y: 960}, MH = {x: 1680, y: 975}, EH = {x: 1880, y: 985}, PH = {x: 1350, y: 600};
const HammockSpot: React.FC<{t: number; tc: number; pf: number; roll: number; cam: {cx: number; cy: number; z: number}; shake?: number; children: React.ReactNode}> = ({t, tc, pf, roll, cam, shake = 0, children}) => (
  <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Sky /><JungleMorning camX={160} t={t + 2} /><Ground />
    <Bush x={150} y={1000} s={1.3} /><Bush x={2200} y={1000} s={1.3} />
    <Svg>
      <path d={`M 2900 992 L ${HC + 140} 992 L ${HC + 130} 800 Q ${HC} ${880 + Math.sin(t * 2) * 10} ${HC - 130} 800`} stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g filter={pf_()}><rect x={HC + 120} y={780} width={22} height={220} fill="#7a5a3a" /><rect x={HC - 142} y={780} width={22} height={220} fill="#7a5a3a" /></g>
    </Svg>
    <Rot x={HC} y={800} deg={Math.sin(t * 2) * 3 + roll * 16}><Snooze x={HC + 10} y={880} scale={0.55} t={tc} mouth={mouthOf('snooze', t, pf)} /></Rot>
    {children}
    {cam.z < 1.6 && <Foreground camX={-60} t={t} />}
  </Camera>
);
const Reveal: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1150, cy: 720, z: 1.2}, {from: 1.2, cx: ZH.x, cy: 840, z: 3.0}, {from: 4.6, cx: SNZ.x, cy: 820, z: 3.2, push: 0.05}, {from: 8.4, cx: TH.x, cy: 690, z: 2.6},
    {from: 11.6, cx: SNZ.x, cy: 820, z: 3.4, push: 0.08}, {from: 16.6, cx: 1250, cy: 720, z: 1.4}, {from: 17.2, cx: MH.x, cy: 850, z: 3.0}, {from: 20.4, cx: SNZ.x, cy: 820, z: 3.2},
    {from: 22.2, cx: 1300, cy: 720, z: 1.4}, {from: 25.2, cx: PH.x, cy: 560, z: 3.0}, {from: 27.4, cx: SNZ.x, cy: 820, z: 3.0},
  ], lt);
  const stare = (lt > 16.6 && lt < 17.2) || (lt > 22.2 && lt < 25.2);
  return (
    <HammockSpot t={t} tc={tc} pf={pf} roll={0} cam={cam} shake={(lt > 1.4 && lt < 1.9) || (lt > 17.4 && lt < 17.9) ? Math.sin(t * 90) * 10 : 0}>
      {lt > 5 && lt < 8.4 && <Zs x={SNZ.x + 30} y={SNZ.y - 40} t={t} s={0.8} />}
      {lt > 26.5 && <Zs x={SNZ.x + 30} y={SNZ.y - 40} t={t} s={0.8} />}
      <Ellie x={EH.x} y={EH.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      <TurtelFront x={TH.x} y={TH.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={lt < 4.6 || stare ? 0.5 : 0} />
      <Mango x={MH.x} y={MH.y - (lt > 17.2 && lt < 19.2 ? hop(t, 10, 30) : 0)} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={lt < 4.6 || (lt > 17.2 && lt < 19.2) || stare ? 1 : 0} />
      <Zip x={ZH.x} y={ZH.y} scale={0.6} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={lt < 4.6 || stare ? 1 : 0} />
      <Pip x={PH.x} y={PH.y + Math.sin(t * 5) * 10} scale={0.5} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
      {lt > 22.2 && lt < 25.2 && <Svg><text x={1300} y={640} textAnchor="middle" fontSize={80} fill="#6b7a8a" fontFamily={F} fontWeight={800}>…</text></Svg>}
    </HammockSpot>
  );
};
const Play: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: TH.x, cy: 690, z: 2.6, push: 0.04}, {from: 2.8, cx: 1300, cy: 720, z: 1.3}, {from: 5.0, cx: TH.x, cy: 690, z: 2.8, push: 0.05}, {from: 8.4, cx: ZH.x, cy: 840, z: 3.0},
    {from: 11.2, cx: MH.x, cy: 850, z: 3.0}, {from: 13.6, cx: TH.x, cy: 690, z: 2.6, push: 0.05}, {from: 15.4, cx: 1300, cy: 720, z: 1.2, push: 0.03}, {from: 17.4, cx: 1720, cy: 800, z: 2.2},
    {from: 19.4, cx: 1200, cy: 850, z: 2.0, dx: 200}, {from: 21.6, cx: 1350, cy: 520, z: 2.8}, {from: 23.4, cx: 1300, cy: 720, z: 1.25}, {from: 26.2, cx: TH.x, cy: 690, z: 2.6, push: 0.05}, {from: 28.6, cx: 1250, cy: 700, z: 1.2},
  ], lt);
  const playing = lt > 15.4 && lt < 26.2;
  const a = (lt - 15.4) * 2.6;
  const z = playing ? {x: 1300 + Math.cos(a) * 330, y: 975 + Math.sin(a) * 24, flip: Math.sin(a) > 0} : {x: ZH.x, y: ZH.y, flip: true};
  const m = playing ? {x: 1300 + Math.cos(a - 0.9) * 330, y: 975 + Math.sin(a - 0.9) * 24, flip: Math.sin(a - 0.9) > 0} : {x: MH.x, y: MH.y, flip: true};
  const p = playing ? {x: 1350 + Math.cos(t * 3) * 260, y: 520 + Math.sin(t * 6) * 50, flip: Math.sin(t * 3) > 0} : {x: PH.x, y: PH.y + Math.sin(t * 5) * 10, flip: true};
  return (
    <HammockSpot t={t} tc={tc} pf={pf} roll={0} cam={cam}>
      <Zs x={SNZ.x + 30} y={SNZ.y - 40} t={t} s={0.8} />
      <Ellie x={EH.x} y={EH.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      {playing && <Arc x0={EH.x - 160} y0={EH.y - 40} x1={1300} y1={940} h={260} t={t} />}
      <TurtelFront x={TH.x} y={TH.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} smug={lt > 26.2 || (playing && Math.floor(t) % 2 === 0)} />
      <Mango x={m.x} y={m.y} scale={0.6} flip={m.flip} t={tc} mouth={mouthOf('mango', t, pf)} laugh={playing} />
      <Zip x={z.x} y={z.y} scale={0.6} flip={z.flip} running={playing} t={tc} mouth={mouthOf('zip', t, pf)} />
      {playing && <Speed x={z.x} y={z.y} dir={z.flip ? -1 : 1} />}
      <Pip x={p.x} y={p.y} scale={0.5} flip={p.flip} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
      {playing && <Notes x={p.x} y={p.y} t={t} />}
    </HammockSpot>
  );
};
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: SNZ.x, cy: 820, z: 3.0}, {from: 1.5, cx: 1300, cy: 720, z: 1.3}, {from: 2.0, cx: PH.x, cy: 560, z: 3.0}, {from: 4.2, cx: 1300, cy: 720, z: 1.3},
    {from: 6.6, cx: ZH.x, cy: 840, z: 3.0}, {from: 9.0, cx: SNZ.x, cy: 820, z: 3.4, push: 0.05}, {from: 11.4, cx: 1250, cy: 700, z: 1.2},
  ], lt);
  const roll = iv(lt, [0.8, 1.2], [0, 1]);
  const groan = lt > 6.6 && lt < 9;
  return (
    <HammockSpot t={t} tc={tc} pf={pf} roll={roll} cam={cam} shake={lt > 6.8 && lt < 7.3 ? Math.sin(t * 90) * 10 : 0}>
      {lt > 10.6 && <Zs x={SNZ.x + 30} y={SNZ.y - 30} t={t} s={0.8} />}
      <Ellie x={EH.x} y={EH.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      <TurtelFront x={TH.x} y={TH.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={groan ? 0.6 : 0} />
      <Mango x={MH.x} y={MH.y} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={groan ? 1 : 0} />
      <Zip x={ZH.x} y={ZH.y} scale={0.6} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={groan ? 1 : 0} />
      <Pip x={PH.x} y={PH.y + Math.sin(t * 5) * 10} scale={0.5} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
      {lt > 1.5 && <LeafPhone x={PH.x - 80} y={PH.y - 50} s={1.0} text={lt < 4.2 ? '✅ Wi-Fi' : 'UPDATING…'} color={lt < 4.2 ? '#2E7D32' : C.brick} />}
      {lt > 1.5 && lt < 2.2 && <Svg>{[ZH.x, TH.x, MH.x].map((x, i) => <text key={i} x={x} y={700} textAnchor="middle" fontSize={60} fontFamily={F} fontWeight={800} fill={C.brick}>!</text>)}</Svg>}
    </HammockSpot>
  );
};

const SCENES: Record<string, React.FC<P>> = {cold: Cold, panic: Panic, mango: MangoFix, zip: ZipClimb, pip: PipWifi, hill: Hill, sad: Sad, follow: Follow, reveal: Reveal, play: Play, button: Button};

export const WifiEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 ? iv(lt, [0, 0.25], [0.35, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.15], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));
  const end = sc.id === 'button' && lt > 11.6;
  const screen = sc.id === 'button' && lt > 4.2 && lt < 6.6;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {screen && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(43,43,43,0.25)'}}>
          <div style={{width: 520, height: 820, borderRadius: 60, background: '#3F7D5A', padding: 34, transform: `scale(${pop(lt, 4.2, 0.3)}) rotate(-3deg)`}}>
            <div style={{width: '100%', height: '100%', borderRadius: 30, background: '#DDEFE0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, fontFamily: F, fontWeight: 800, color: C.charcoal}}>
              <div style={{fontSize: 56}}>UPDATING…</div>
              <div style={{width: 360, height: 34, borderRadius: 17, background: '#fff', border: `4px solid ${C.charcoal}`}}><div style={{width: '3%', height: '100%', background: C.brick, borderRadius: 14}} /></div>
              <div style={{fontSize: 64, color: C.brick}}>47 HOURS LEFT</div>
            </div>
          </div>
        </AbsoluteFill>
      )}
      {sc.id === 'cold' && lt > 12.2 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 70, textAlign: 'center', transform: `scale(${pop(lt, 12.2, 0.4)}) rotate(-2deg)`}}>
          <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: 76, color: C.charcoal}}>THE DAY THE JUNGLE WI-FI DIED 📶</span>
        </div>
      )}
      {end && (
        <AbsoluteFill style={{background: `rgba(30,42,58,${0.82 * iv(lt, [11.6, 12.2], [0, 1])})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', transform: `scale(${pop(lt, 11.7, 0.5)}) rotate(-2deg)`}}><span style={{background: C.cream, fontFamily: F, fontWeight: 800, fontSize: 100, padding: '14px 50px', color: C.charcoal}}>TURTEL THINGS <span style={{color: C.leaf}}>STUDIO</span></span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', transform: `scale(${pop(lt, 12.2, 0.4)})`}}><span style={{background: lt > 13.6 ? '#6b7682' : C.brick, color: C.cream, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '16px 52px'}}>{lt > 13.6 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 42, color: C.mustard, opacity: iv(lt, [12.8, 13.2], [0, 1])}}>Next episode: The Jungle Swimming Race 🏊</div>
        </AbsoluteFill>
      )}
      {!end && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.32} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const WifiEpisodeThumb: React.FC = () => {
  BOIL = 0;
  const t = 48.2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Clearing t={t} on={[0, 0, 0]} cap={{rot: 200, dy: -330, dx: -60}} cam={{cx: 930, cy: 690, z: 1.9}}>
        <TurtelFront x={TA.x} y={TA.y} scale={0.7} t={t} viseme="open" shock={1} />
        {[0, 1, 2, 3].map((i) => <Sweat key={i} x={TA.x - 110 + i * 70} y={580 + (i % 2) * 40} t={t + i} />)}
        <Arc x0={RX} y0={RY - 60} x1={TA.x} y1={640} h={360} t={0.35} n={18} />
        <Mango x={MBR.x} y={MBR.y} scale={0.6} t={t} shock={1} />
        <Zip x={ZA.x + 60} y={ZA.y} scale={0.6} t={t} shock={1} />
        <LeafPhone x={ZA.x + 250} y={ZA.y - 150} s={1.1} rot={8} text="NO SIGNAL" />
      </Clearing>
      <div style={{position: "absolute", left: 50, top: 50}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 150, padding: '6px 44px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>NO WI-FI?!</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
