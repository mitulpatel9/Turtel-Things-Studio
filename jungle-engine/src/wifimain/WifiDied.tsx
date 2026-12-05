// Main video (1 min, 1920x1080): "The Day the Jungle Wi-Fi Died". Pairs with the Short "POV: The Jungle Wi-Fi Is Down".
// Two places: the router tree clearing (x 0..2400) and Snooze's hammock spot (x -1920..0). 36 camera shots.
// No conditional hooks: line boil comes from the module-level BOIL set once per frame.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>{children}</svg>;
const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>;
const FlipX: React.FC<{x: number; children: React.ReactNode}> = ({x, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px 0px`, transform: 'scaleX(-1)'}}>{children}</div>;

// places
const RX = 1160, RY = 600;                 // router on the tree trunk
const TA = {x: 700, y: 990}, ZA = {x: 900, y: 960}, MA = {x: 1300, y: 975}, EA = {x: 1680, y: 985}, PA = {x: 1000, y: 588};
const MBR = {x: 1045, y: 604};              // Mango on the branch
const ZTOP = {x: 1290, y: 330};             // Zip on the high branch
const BUSH = {x: 1450, y: 1000};
const ZA2 = {x: 1480, y: 960};              // Zip after the bush
const HC = -1320;                           // hammock centre
const TB = {x: -1000, y: 990}, ZB = {x: -880, y: 960}, MB = {x: -760, y: 975}, EB = {x: -560, y: 985}, PB = {x: -880, y: 600};

const SHOTS: Shot[] = [
  {from: 0, cx: 1060, cy: 560, z: 2.4, push: 0.04},     // Pip vlogging on the branch, router behind
  {from: 2.4, cx: RX, cy: 500, z: 3.4, push: 0.05},     // the lights die
  {from: 3.0, cx: PA.x, cy: 500, z: 3.2},               // Pip: NOOOO
  {from: 4.8, cx: ZA.x, cy: 840, z: 3.0},               // Zip: my game
  {from: 5.85, cx: MA.x, cy: 850, z: 3.0},              // Mango: my videos
  {from: 6.85, cx: 1560, cy: 830, z: 2.8},              // Ellie: my recipes
  {from: 8.6, cx: TA.x + 40, cy: 720, z: 2.0, push: 0.05},  // Turtel: nobody panic
  {from: 11.8, cx: 1160, cy: 700, z: 1.45},             // Mango leaps onto the branch
  {from: 13.6, cx: 1100, cy: 560, z: 3.0, push: 0.04},  // twisting the cap
  {from: 15.4, cx: 950, cy: 680, z: 1.4},               // geyser hits Turtel
  {from: 16.7, cx: TA.x, cy: 690, z: 2.6, push: 0.05},  // Turtel: that's a coconut
  {from: 19.3, cx: MBR.x + 20, cy: 520, z: 3.0},        // Mango grins
  {from: 21.1, cx: ZA.x, cy: 840, z: 3.0, push: 0.05},  // Zip: higher means more signal
  {from: 23.4, cx: 1200, cy: 600, z: 1.2},              // Zip hops up the tree
  {from: 25.5, cx: ZTOP.x + 20, cy: 260, z: 2.8, push: 0.06}, // ONE BAR!
  {from: 28.1, cx: 1250, cy: 640, z: 1.25},             // branch snaps, Zip falls
  {from: 29.4, cx: BUSH.x, cy: 880, z: 3.0},            // Zip dizzy in the bush
  {from: 31.5, cx: 960, cy: 470, z: 2.3, push: 0.05},   // Pip: I'll BE the Wi-Fi
  {from: 35.7, cx: 1150, cy: 700, z: 1.25},             // everyone holds phones up
  {from: 37.25, cx: 1560, cy: 830, z: 2.8},             // Ellie: anything?
  {from: 38.35, cx: MA.x, cy: 850, z: 3.0},             // Mango: nope
  {from: 39.6, cx: 1150, cy: 740, z: 1.25},             // everyone sad
  {from: 42.5, cx: TA.x, cy: 690, z: 2.6, push: 0.05},  // Turtel: follow the cable
  {from: 45.1, cx: 900, cy: 760, z: 1.35, dx: -450},    // walking along the cable
  {from: 47.5, cx: -950, cy: 760, z: 1.3},              // arriving at the hammock
  {from: 50.1, cx: ZB.x, cy: 840, z: 3.0},              // Zip: SNOOZE!
  {from: 53.2, cx: -1250, cy: 820, z: 3.2, push: 0.05}, // Snooze: comfy
  {from: 55.5, cx: -1000, cy: 760, z: 1.4},             // everyone stares
  {from: 56.7, cx: TB.x, cy: 690, z: 2.6, push: 0.05},  // Turtel: let's just play
  {from: 59.3, cx: -900, cy: 740, z: 1.3, push: 0.03},  // play montage
  {from: 61.2, cx: -780, cy: 820, z: 2.2},              // Ellie sprays the chase
  {from: 62.7, cx: TB.x, cy: 690, z: 2.6, push: 0.04},  // Turtel: best day ever
  {from: 64.4, cx: -1250, cy: 820, z: 2.6},             // Snooze rolls over, phones ding
  {from: 65.1, cx: PB.x, cy: 560, z: 3.0},              // Pip: It's back!
  {from: 66.7, cx: -1000, cy: 760, z: 1.4},             // phone screen overlay
  {from: 67.9, cx: -1250, cy: 820, z: 3.2, push: 0.04}, // Snooze: Perfect.
];

const Router: React.FC<{on: number[]; cap: {rot: number; dy: number; dx: number}}> = ({on, cap}) => (
  <Svg>
    <g filter={pf_()}>
      <ellipse cx={RX} cy={RY} rx={70} ry={58} fill="#7a5a3a" /><ellipse cx={RX - 18} cy={RY - 18} rx={22} ry={12} fill="#9a7a5a" />
    </g>
    <g transform={`translate(${cap.dx} ${cap.dy}) rotate(${cap.rot} ${RX} ${RY - 50})`}>
      <g filter={pf_()}><ellipse cx={RX} cy={RY - 48} rx={46} ry={18} fill="#6a4a2a" />
        {[-1, 0, 1].map((i) => <path key={i} d={`M ${RX + i * 30} ${RY - 56} q ${i * 12} -50 ${i * 30} -70`} stroke="#3F7D5A" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
      {[-1, 0, 1].map((i) => <g key={i}><circle cx={RX + i * 60} cy={RY - 128} r={on[i + 1] ? 26 : 0} fill="rgba(120,255,140,0.35)" /><circle cx={RX + i * 60} cy={RY - 128} r={12} fill={on[i + 1] ? '#5BE36B' : '#6b6b6b'} stroke={C.charcoal} strokeWidth={3} /></g>)}
    </g>
    <text x={RX} y={RY + 14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#F3E9D2">Wi-Fi</text>
  </Svg>
);
const Tree: React.FC<{snap: number}> = ({snap}) => (
  <Svg>
    <g filter={pb_()}>
      <path d={`M ${RX - 46} 1000 Q ${RX - 30} 700 ${RX - 34} 300 L ${RX + 34} 300 Q ${RX + 30} 700 ${RX + 46} 1000 Z`} fill="#8A6040" />
      <path d={`M ${RX - 20} 600 Q ${RX - 160} 580 ${RX - 230} 590 L ${RX - 230} 606 Q ${RX - 160} 600 ${RX - 20} 624 Z`} fill="#7a5a3a" />
      <path d={`M ${RX + 20} 336 L ${RX + 110} 330 L ${RX + 110} 346 L ${RX + 20} 352 Z`} fill="#7a5a3a" />
      <g transform={`rotate(${snap * 70} ${RX + 110} 338)`}><path d={`M ${RX + 108} 330 Q ${RX + 180} 326 ${RX + 250} 334 L ${RX + 250} 346 Q ${RX + 180} 340 ${RX + 108} 346 Z`} fill="#7a5a3a" /></g>
      <circle cx={RX - 140} cy={250} r={150} fill="#3F7D5A" /><circle cx={RX + 150} cy={230} r={150} fill="#4E8A60" /><circle cx={RX} cy={140} r={160} fill="#5E9E6E" />
    </g>
  </Svg>
);
const Cable: React.FC<{sag: number}> = ({sag}) => (
  <Svg>
    <path d={`M ${RX} ${RY + 40} Q ${RX + 30} 800 ${RX} 990 L ${HC + 140} 990 L ${HC + 130} 800 Q ${HC} ${880 + sag} ${HC - 130} 800`} stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" />
    <g filter={pf_()}><rect x={HC + 120} y={780} width={22} height={220} fill="#7a5a3a" /><rect x={HC - 142} y={780} width={22} height={220} fill="#7a5a3a" /></g>
  </Svg>
);
const LeafPhone: React.FC<{x: number; y: number; s?: number; text: string; color?: string}> = ({x, y, s = 1, text, color = '#C0392B'}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`}>
      <g filter={pf_()}><rect x={-34} y={-56} width={68} height={112} rx={14} fill="#3F7D5A" /><rect x={-26} y={-44} width={52} height={86} rx={6} fill="#DDEFE0" /></g>
      <text y={6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={13} fill={color}>{text}</text>
    </g>
  </Svg>
);
const Arc: React.FC<{x0: number; y0: number; x1: number; y1: number; h: number; t: number; n?: number; color?: string}> = ({x0, y0, x1, y1, h, t, n = 12, color = '#9CD3F0'}) => (
  <Svg>{Array.from({length: n}).map((_, i) => { const k = (t * 1.4 + i / n) % 1; return <circle key={i} cx={x0 + (x1 - x0) * k} cy={y0 + (y1 - y0) * k - Math.sin(Math.PI * k) * h} r={13 - k * 5} fill={color} stroke={C.charcoal} strokeWidth={2} />; })}</Svg>
);
const Bush: React.FC<{x: number; y: number; shake: number}> = ({x, y, shake}) => (
  <Svg><g filter={pb_()} transform={`translate(${Math.sin(shake * 60) * 6 * (shake > 0 ? 1 : 0)} 0)`}>{[[-90, -40, 80], [0, -80, 95], [90, -40, 80], [-40, -10, 70], [50, -10, 70]].map(([dx, dy, r], i) => <circle key={i} cx={x + dx} cy={y + dy} r={r} fill={i % 2 ? '#4E8A60' : '#3F7D5A'} />)}</g></Svg>
);
const Puff: React.FC<{x: number; y: number; k: number; color?: string}> = ({x, y, k, color = '#E8DCC4'}) => k <= 0 || k >= 1 ? null : (
  <Svg><g opacity={1 - k}>{[-1, 0, 1].map((i) => <circle key={i} cx={x + i * 60 * (0.5 + k)} cy={y - 20 - Math.abs(i) * 10 - k * 40} r={34 + k * 46} fill={color} stroke={C.charcoal} strokeWidth={3} />)}</g></Svg>
);
const WifiWaves: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${x - 30 - i * 26} ${y - i * 22} Q ${x} ${y - 30 - i * 40} ${x + 30 + i * 26} ${y - i * 22}`} stroke={C.charcoal} strokeWidth={7} fill="none" strokeLinecap="round" opacity={(Math.floor(t * 4) % 3) >= i ? 1 : 0.15} />)}</Svg>
);
const Notes: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <Svg>{[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <text key={i} x={x + 40 + k * 120} y={y - 40 - k * 160} fontSize={54} fill={C.charcoal} opacity={1 - k}>♪</text>; })}</Svg>;
const Tag: React.FC<{t: number; t0: number; top: number; bg: string; size: number; children: React.ReactNode}> = ({t, t0, top, bg, size, children}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top, textAlign: 'center', transform: `scale(${pop(t, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: bg, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal, lineHeight: 1.3}}>{children}</span>
  </div>
);

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const walkK = (t: number, a: number, b: number) => iv(t, [a, b], [0, 1]);
// where everyone is
const zipAt = (t: number) => {
  if (t < 23.6) return {x: ZA.x, y: ZA.y, flip: false, run: false, spin: 0};
  if (t < 25.4) { const k = (t - 23.6) / 1.8; const x = k < 0.2 ? lerp(ZA.x, RX + 50, k / 0.2) : k < 0.85 ? RX + 50 : lerp(RX + 50, ZTOP.x, (k - 0.85) / 0.15); const y = lerp(ZA.y, ZTOP.y, k) - Math.abs(Math.sin(k * 5 * Math.PI)) * 50; return {x, y, flip: false, run: true, spin: 0}; }
  if (t < 28.45) return {x: ZTOP.x, y: ZTOP.y, flip: false, run: false, spin: 0};
  if (t < 29.0) { const k = (t - 28.45) / 0.55; return {x: lerp(ZTOP.x, BUSH.x, k), y: lerp(ZTOP.y, BUSH.y + 20, k * k), flip: false, run: false, spin: k * 540}; }
  if (t < 31.5) return {x: BUSH.x, y: BUSH.y + 40, flip: false, run: false, spin: 0};
  if (t < 45.1) return {x: ZA2.x, y: ZA2.y, flip: true, run: false, spin: 0};
  if (t < 47.5) { const k = walkK(t, 45.2, 47.5); return {x: lerp(ZA2.x, 1050, k), y: ZA2.y, flip: true, run: true, spin: 0}; }
  if (t < 49.6) { const k = walkK(t, 47.5, 49.4); return {x: lerp(-480, ZB.x, k), y: ZB.y, flip: true, run: k < 1, spin: 0}; }
  if (t > 59.3 && t < 62.7) { const a = (t - 59.3) * 2.6; return {x: -850 + Math.cos(a) * 300, y: 975 + Math.sin(a) * 24, flip: Math.sin(a) > 0, run: true, spin: 0}; }
  return {x: ZB.x, y: ZB.y, flip: true, run: false, spin: 0};
};
const mangoAt = (t: number) => {
  if (t < 12.0) return {x: MA.x, y: MA.y, flip: true};
  if (t < 12.45) { const k = (t - 12.0) / 0.45; return {x: lerp(MA.x, MBR.x, k), y: lerp(MA.y, MBR.y, k) - Math.sin(Math.PI * k) * 160, flip: true}; }
  if (t < 21.1) return {x: MBR.x, y: MBR.y, flip: false};
  if (t < 45.1) return {x: MA.x, y: MA.y, flip: true};
  if (t < 47.5) { const k = walkK(t, 45.2, 47.5); return {x: lerp(MA.x, 880, k), y: MA.y - Math.abs(Math.sin(t * 9)) * 14, flip: true}; }
  if (t < 49.6) { const k = walkK(t, 47.5, 49.4); return {x: lerp(-400, MB.x, k), y: MB.y - (k < 1 ? Math.abs(Math.sin(t * 9)) * 14 : 0), flip: true}; }
  if (t > 59.3 && t < 62.7) { const a = (t - 59.3) * 2.6 - 0.9; return {x: -850 + Math.cos(a) * 300, y: 975 + Math.sin(a) * 24, flip: Math.sin(a) > 0}; }
  return {x: MB.x, y: MB.y, flip: true};
};
const ellieAt = (t: number) => {
  if (t < 45.1) return {x: EA.x, y: EA.y};
  if (t < 47.5) { const k = walkK(t, 45.2, 47.5); return {x: lerp(EA.x, 1300, k), y: EA.y - Math.abs(Math.sin(t * 6)) * 8}; }
  if (t < 49.6) { const k = walkK(t, 47.5, 49.4); return {x: lerp(-180, EB.x, k), y: EB.y - (k < 1 ? Math.abs(Math.sin(t * 6)) * 8 : 0)}; }
  return {x: EB.x, y: EB.y};
};
const pipAt = (t: number) => {
  if (t < 10) return {x: PA.x, y: PA.y, fly: false, flip: false};
  if (t < 31.5) return {x: 540, y: 960, fly: false, flip: false};
  if (t < 39.6) return {x: 960 + Math.sin(t * 2) * 20, y: 470 + Math.sin(t * 5) * 14, fly: true, flip: false};
  if (t < 45.1) return {x: 1020, y: 962, fly: false, flip: true};
  if (t < 47.5) { const k = walkK(t, 45.2, 47.5); return {x: lerp(1020, 640, k), y: lerp(900, 470, Math.min(1, k * 3)), fly: true, flip: true}; }
  if (t < 49.6) { const k = walkK(t, 47.5, 49.4); return {x: lerp(-300, PB.x, k), y: PB.y, fly: true, flip: true}; }
  if (t > 59.3 && t < 62.7) return {x: -880 + Math.cos(t * 3) * 260, y: 560 + Math.sin(t * 6) * 50, fly: true, flip: Math.sin(t * 3) > 0};
  return {x: PB.x, y: PB.y + Math.sin(t * 5) * 10, fly: true, flip: true};
};

const Scene: React.FC<{t: number; tc: number; pf: number; thumb?: boolean}> = ({t, tc, pf, thumb}) => {
  const cam = thumb ? {cx: 1080, cy: 640, z: 1.75, since: 9} : shotAt(SHOTS, t);
  const on = t < 2.5 ? [1, 1, 1] : t < 2.7 ? [1, 1, 0] : t < 2.9 ? [1, 0, 0] : t > 64.9 ? [1, 1, 1] : [0, 0, 0];
  const capRot = iv(t, [14.9, 15.1, 15.15, 15.35], [0, -50, -50, 20]);
  const capFly = iv(t, [15.4, 16.6], [0, 1]);
  const cap = t > 16.6 && t < 16.8 ? {rot: 0, dy: -900, dx: 0} : {rot: capRot + capFly * 720, dy: -Math.sin(Math.PI * Math.min(capFly, 0.999)) * 420 - (capFly > 0 && capFly < 1 ? capFly * 200 : 0), dx: capFly * -120};
  const geyser = t > 15.45 && t < 16.7;
  const wet = t > 15.6 && t < 23.4;
  const snap = iv(t, [28.4, 28.6], [0, 1]) * (t < 31.5 ? 1 : 0);
  const sad = t > 39.6 && t < 42.6;
  const z = zipAt(t), m = mangoAt(t), e = ellieAt(t), p = pipAt(t);
  const phonesUp = t > 35.7 && t < 39.6;
  const turtelSide = t > 45.1 && t < 56.7;
  const tWalk = t > 45.1 && t < 49.4;
  const tSideX = t < 47.5 ? lerp(TA.x, 300, walkK(t, 45.2, 47.5)) : lerp(-650, TB.x, walkK(t, 47.5, 49.4));
  const tFront = t < 45.1 ? TA : TB;
  const snoozeRoll = iv(t, [64.5, 64.9], [0, 1]);
  const play = t > 59.3 && t < 62.7;
  const fallK = iv(t, [29.0, 29.5], [0, 1]);
  const zipEl = (
    <Rot x={z.x} y={z.y - 60} deg={z.spin}>
      <Zip x={z.x} y={z.y} scale={0.6} flip={z.flip} running={z.run} t={tc} mouth={mouthOf('zip', t, pf)} shock={(t > 2.9 && t < 8.6) || (t > 28.4 && t < 29.0) || (t > 50.1 && t < 53.2) || (t > 55.5 && t < 56.7) || (t > 66.7 && t < 67.9) ? 1 : 0} />
    </Rot>
  );
  return (
    <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={(t > 2.9 && t < 3.3) || (t > 15.5 && t < 15.9) || (t > 28.95 && t < 29.3) ? Math.sin(t * 90) * 10 : 0}>
      <div style={{position: 'absolute', left: -2600, top: -800, width: 5600, height: 2000, background: 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 55%, #EADFC4 100%)'}} />
      <JungleMorning camX={-80} t={t} />
      <div style={{position: 'absolute', left: -1920, top: 0, width: 1920, height: 1080}}><JungleMorning camX={240} t={t + 7} /></div>
      <div style={{position: 'absolute', left: -2600, top: 1000, width: 5600, height: 1200, background: 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}} />
      <Tree snap={snap} />
      <Router on={on} cap={cap} />
      <Cable sag={Math.sin(t * 2) * 10} />
      {/* Snooze in the cable hammock */}
      <Rot x={HC} y={800} deg={Math.sin(t * 2) * 3 + snoozeRoll * 14}><Snooze x={HC + 10} y={880} scale={0.55} t={tc} mouth={mouthOf('snooze', t, pf)} /></Rot>
      {/* Ellie */}
      <Ellie x={e.x} y={e.y} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
      {phonesUp && <LeafPhone x={e.x - 170} y={e.y - 200} s={0.9} text="NO SIGNAL" />}
      {t > 6.9 && t < 8.6 && <LeafPhone x={e.x - 170} y={e.y - 150} s={0.8} text="🍲 loading…" color={C.charcoal} />}
      {play && <Arc x0={e.x - 160} y0={e.y - 40} x1={-850} y1={940} h={260} t={t} />}
      {/* Turtel */}
      {!turtelSide && <TurtelFront x={tFront.x} y={tFront.y} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={tc % 3.2 < 0.1} smug={(t > 62.7 && t < 64.4)} shock={t > 15.5 && t < 16.7 ? 0.8 : (t > 2.9 && t < 8.6) || (t > 66.7 && t < 67.9) ? 0.4 : 0} />}
      {turtelSide && <FlipX x={tSideX}><Turtel x={tSideX} y={990} scale={0.62} walking={tWalk} stepFrame={Math.floor(pf / 2)} t={tc} blink={tc % 3.1 < 0.1} mouth={mouthOf('turtel', t, pf)} surprised={t > 50.1 && t < 56.7 ? 1 : 0} /></FlipX>}
      {wet && [0, 1, 2].map((i) => <Sweat key={i} x={TA.x - 70 + i * 70} y={600 + ((t * 120 + i * 40) % 80)} t={t + i} />)}
      {phonesUp && <LeafPhone x={TA.x + 120} y={640} s={0.9} text="NO SIGNAL" />}
      {geyser && <Arc x0={RX} y0={RY - 60} x1={TA.x} y1={650} h={360} t={t} n={16} />}
      {/* Mango */}
      <Mango x={m.x} y={m.y} scale={0.6} flip={m.flip} t={tc} mouth={mouthOf('mango', t, pf)} shock={(t > 2.9 && t < 8.6) || (t > 15.4 && t < 16.0) || (t > 50.1 && t < 53.2) || (t > 55.5 && t < 56.7) ? 1 : 0} laugh={(t > 19.3 && t < 21.1) || play} />
      {t > 5.9 && t < 8.6 && <LeafPhone x={m.x - 90} y={m.y - 130} s={0.8} text="📹 0:00" color={C.charcoal} />}
      {phonesUp && <LeafPhone x={m.x - 40} y={m.y - 230} s={0.9} text="NO SIGNAL" />}
      {/* Zip (the bush hides him while he is stuck in it) */}
      {zipEl}
      {t > 4.9 && t < 8.6 && <LeafPhone x={z.x + 90} y={z.y - 110} s={0.8} text="GAME OVER" />}
      {t > 25.5 && t < 28.45 && <LeafPhone x={z.x + 60} y={z.y - 190} s={1.0} text="▂ 1 BAR!" color="#2E7D32" />}
      {phonesUp && <LeafPhone x={z.x + 40} y={z.y - 220} s={0.9} text="NO SIGNAL" />}
      <Bush x={BUSH.x} y={BUSH.y} shake={t > 29.0 && t < 29.6 ? t : 0} />
      <Puff x={BUSH.x} y={BUSH.y - 60} k={fallK} color="#7FB069" />
      {t > 29.2 && t < 31.5 && <Stars x={BUSH.x} y={BUSH.y - 150} t={t} r={60} />}
      {(z.run && !(t > 59.3 && t < 62.7)) && <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${z.x + (z.flip ? 80 : -80)} ${z.y - 120 + i * 40} l ${z.flip ? 110 : -110} 0`} stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" />)}</Svg>}
      {/* Pip */}
      <Pip x={p.x} y={p.y} scale={0.5} flip={p.flip} t={t} flap={p.fly ? 1 : t > 3.0 && t < 4.6 ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
      {t < 10 && <LeafPhone x={PA.x + 70} y={PA.y - 80} s={0.85} text={t < 2.9 ? '🔴 LIVE' : 'NO SIGNAL'} color="#C0392B" />}
      {t > 31.5 && t < 36 && <WifiWaves x={p.x} y={p.y - 170} t={t} />}
      {t > 65.1 && t < 66.7 && <LeafPhone x={p.x + 80} y={p.y - 60} s={1.0} text="✅ Wi-Fi" color="#2E7D32" />}
      {play && <Notes x={p.x} y={p.y} t={t} />}
      {sad && <Svg><g transform={`translate(${1150 + Math.sin(t * 2) * 80} ${300 + (t - 39.6) * 200}) rotate(${t * 60})`}><ellipse rx={26} ry={12} fill="#5E9E6E" filter={pf_()} /></g></Svg>}
      {t > 55.5 && t < 56.7 && <Svg><text x={-1000} y={600} textAnchor="middle" fontSize={80} fill="#6b7a8a" fontFamily={F} fontWeight={800}>…</text></Svg>}
      <Foreground camX={-60} t={t} />
    </Camera>
  );
};

export const WifiDied: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const cam = shotAt(SHOTS, t);
  const cut = iv(cam.since, [0, 0.1], [0.3, 0]);
  const screen = t > 66.7 && t < 67.9;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      {screen && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: 'rgba(43,43,43,0.25)'}}>
          <div style={{width: 520, height: 820, borderRadius: 60, background: '#3F7D5A', padding: 34, transform: `scale(${pop(t, 66.7, 0.3)}) rotate(-3deg)`}}>
            <div style={{width: '100%', height: '100%', borderRadius: 30, background: '#DDEFE0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, fontFamily: F, fontWeight: 800, color: C.charcoal}}>
              <div style={{fontSize: 56}}>UPDATING…</div>
              <div style={{width: 360, height: 34, borderRadius: 17, background: '#fff', border: `4px solid ${C.charcoal}`}}><div style={{width: '3%', height: '100%', background: C.brick, borderRadius: 14}} /></div>
              <div style={{fontSize: 64, color: C.brick}}>47 HOURS LEFT</div>
            </div>
          </div>
        </AbsoluteFill>
      )}
      {t < 2.4 && <Tag t={t} t0={0.05} top={50} bg="#FBF7EE" size={66}>When the jungle Wi-Fi dies… 📶</Tag>}
      {t > 68.5 && <Tag t={t} t0={68.5} top={60} bg={C.mustard} size={60}>Tag a friend who's ALWAYS online 📶👇</Tag>}
      <Captions t={t} font={F} words={words} />
      <PaperTexture opacity={0.32} />
      <Finish />
      {cut > 0 && <AbsoluteFill style={{background: '#fff', opacity: cut * 0.35}} />}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(iv(t, [0, 0.15], [1, 0]), iv(t, [70.6, 71], [0, 1]))}} />
    </AbsoluteFill>
  );
};

export const WifiDiedThumb: React.FC = () => {
  BOIL = 0;
  const t = 15.7;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={t} pf={Math.round(t * 30)} thumb />
      <div style={{position: 'absolute', right: 60, top: 70, textAlign: 'right'}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 150, padding: '6px 44px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>NO WI-FI?!</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
