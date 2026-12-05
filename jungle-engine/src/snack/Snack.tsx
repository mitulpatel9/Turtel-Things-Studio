// "The Jungle Snack Games": first story episode built with plan v2 + the animation upgrade pack.
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop, outE} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1920, H = 1080;
const SC: any = tl.SC;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
type P = {t: number; lt: number; tc: number; pf: number};
const blink = (tc: number) => tc % 3.3 < 0.1;
const arc = (k: number, h: number) => -Math.sin(Math.PI * Math.max(0, Math.min(1, k))) * h;
let BOIL = 0;
const useF = () => `url(#paper${BOIL})`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>{children}</svg>;
const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>;
const Ground: React.FC = () => <div style={{position: 'absolute', left: -600, top: 1000, width: 3100, height: 900, background: 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}} />;

// ---------- props ----------
const GoldMango: React.FC<{x: number; y: number; s?: number; t: number; glow?: number}> = ({x, y, s = 1, t, glow = 1}) => {
  const f = useF();
  return (
    <Svg>
      {glow > 0 && <g opacity={glow * 0.55}>{Array.from({length: 12}).map((_, i) => <path key={i} d="M 0 0 L 300 -22 L 300 22 Z" fill="#FFD25A" transform={`translate(${x} ${y}) rotate(${i * 30 + t * 25})`} />)}</g>}
      {glow > 0 && <circle cx={x} cy={y} r={110 * s} fill="rgba(255,214,90,0.35)" />}
      <g filter={f} transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse rx={58} ry={46} fill="#F5B82E" /><ellipse cx={-16} cy={-14} rx={24} ry={12} fill="#FFE08A" />
        <path d="M -6 -46 C -20 -72, 10 -78, 18 -62 C 6 -62, 0 -56, -6 -46 Z" fill="#5E9E6E" />
      </g>
      <text x={x + 40 * s} y={y - 40 * s} fontSize={30 * s} fill="#fff">✦</text>
    </Svg>
  );
};
const Stump: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={useF()}><path d={`M ${x - 80} ${y} L ${x - 66} ${y - 120} L ${x + 66} ${y - 120} L ${x + 80} ${y} Z`} fill="#8A6040" /><ellipse cx={x} cy={y - 120} rx={66} ry={18} fill="#C29464" /></g></Svg>;
const Bunting: React.FC<{y?: number; t: number}> = ({y = 120, t}) => (
  <Svg>
    <path d={`M -100 ${y} Q 960 ${y + 90} 2020 ${y}`} stroke={C.charcoal} strokeWidth={4} fill="none" />
    {Array.from({length: 24}).map((_, i) => { const x = -60 + i * 88, yy = y + Math.sin((x + 100) / 2120 * Math.PI) * 88 * 0.5 + 6; return <path key={i} d={`M ${x - 28} ${yy} L ${x + 28} ${yy} L ${x} ${yy + 50 + Math.sin(t * 3 + i) * 4} Z`} fill={[C.brick, C.mustard, C.leaf, '#9CC3D5'][i % 4]} filter={useF()} />; })}
  </Svg>
);
const Sack: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <Svg><g filter={useF()} transform={`translate(${x} ${y + 34 * s}) scale(${s * 0.85} ${s * 0.6})`}><path d="M -95 0 L -105 -130 Q 0 -150 105 -130 L 95 0 Z" fill="#B8925A" /><path d="M -100 -122 Q 0 -140 100 -122" stroke="#7a5a3a" strokeWidth={8} fill="none" /><text x={-30} y={-50} fontSize={40} fill="#7a5a3a" fontFamily={F} fontWeight={800}>{'#'}</text></g></Svg>
);
const Bush: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={`url(#paperBig${BOIL})`}><circle cx={x - 70} cy={y - 60} r={80} fill="#3F7D5A" /><circle cx={x + 60} cy={y - 70} r={90} fill="#4E8A60" /><circle cx={x} cy={y - 120} r={80} fill="#5E9E6E" /></g></Svg>;
const Palm: React.FC<{x: number; t: number; peel?: boolean; flag?: boolean}> = ({x, t, peel, flag}) => {
  const f = `url(#paperBig${BOIL})`;
  return (
    <Svg>
      <g filter={f}>{Array.from({length: 12}).map((_, i) => <rect key={i} x={x - 34 + Math.sin(i * 0.5) * 6} y={900 - (i + 1) * 64} width={68} height={62} rx={14} fill={i % 2 ? '#8A6040' : '#9C7050'} />)}</g>
      <g filter={f}>{[-150, -110, -60, -20, 30, 80, 130].map((a) => <path key={a} d={`M ${x} 130 q ${Math.cos(a * Math.PI / 180) * 130} ${Math.sin(a * Math.PI / 180) * 90 - 30} ${Math.cos(a * Math.PI / 180) * 250} ${Math.sin(a * Math.PI / 180) * 170 + 70}`} stroke="#2E7D4F" strokeWidth={30} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t + a) * 2} ${x} 130)`} />)}</g>
      {flag && <g filter={useF()}><rect x={x - 4} y={10} width={8} height={120} fill="#5a5a6e" /><path d={`M ${x + 4} 14 L ${x + 90} ${34 + Math.sin(t * 6) * 6} L ${x + 4} 60 Z`} fill={C.brick} /></g>}
      {peel && <g filter={useF()} transform={`translate(${x + 40} 150)`}><path d="M -26 0 Q 0 -30 26 0 Q 34 20 20 26 Q 0 4 -20 26 Q -34 20 -26 0 Z" fill="#F2D03A" /></g>}
    </Svg>
  );
};
const River: React.FC<{t: number; front?: boolean}> = ({t, front}) => (
  <Svg>
    <path d={`M 300 ${front ? 860 : 780} ${Array.from({length: 18}).map((_, i) => `Q ${330 + i * 80 + 40} ${(front ? 860 : 780) + Math.sin(t * 2 + i) * 10 - 8} ${380 + i * 80} ${front ? 860 : 780}`).join(' ')} L 1700 1300 L 300 1300 Z`} fill={front ? 'rgba(79,143,184,0.85)' : '#4F8FB8'} filter={`url(#paperBig${BOIL})`} />
  </Svg>
);
const Splash: React.FC<{x: number; y: number; t: number; t0: number}> = ({x, y, t, t0}) => {
  const k = (t - t0) / 0.9;
  if (k < 0 || k > 1) return null;
  return <Svg>{Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={x + Math.cos(i * 0.7 - 2.8) * 200 * k} cy={y - Math.sin(Math.PI * k) * 220 * Math.abs(Math.sin(i * 0.7 + 0.4))} rx={14} ry={22} fill="#9CD3F0" stroke={C.charcoal} strokeWidth={2} />)}</Svg>;
};
const Basket: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg><g filter={useF()} transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={-80 + (i % 5) * 40 + (i > 4 ? 20 : 0)} cy={-110 - (i > 4 ? 40 : 0)} rx={30} ry={24} fill={i % 2 ? '#F2A33A' : '#F5B82E'} />)}<path d="M -120 -110 L 120 -110 L 96 0 L -96 0 Z" fill="#B8925A" /><path d="M -110 -80 L 110 -80 M -104 -46 L 104 -46" stroke="#7a5a3a" strokeWidth={8} /></g></Svg>
);
const Board: React.FC<{t: number}> = ({t}) => {
  const rows: [string, number, string][] = [['MANGO', SC.race + 35.4, '1'], ['PIP', SC.climb + 28.4, '1'], ['SNOOZE', SC.stare + 25.6, '1'], ['TURTEL', SC.rope + 53.8, '★']];
  if (t < SC.race || t > SC.share) return null;
  return (
    <div style={{position: 'absolute', right: 40, top: 36, background: '#FBF7EE', padding: '10px 18px', fontFamily: F, fontWeight: 800, fontSize: 26, color: C.charcoal, transform: 'rotate(2deg)', filter: 'url(#paper0)', minWidth: 190}}>
      <div style={{fontSize: 22, color: C.brick, marginBottom: 4}}>SNACK GAMES</div>
      {rows.map(([n, at, v]) => <div key={n} style={{display: 'flex', justifyContent: 'space-between', opacity: t > at ? 1 : 0.35, transform: `scale(${t > at && t < at + 0.4 ? 1.25 : 1})`}}><span>{n}</span><span>{t > at ? v : '-'}</span></div>)}
    </div>
  );
};
const Big: React.FC<{t: number; t0: number; t1: number; text: string; color?: string; bg?: string; top?: number; size?: number}> = ({t, t0, t1, text, color = C.charcoal, bg = C.mustard, top = 160, size = 92}) => t < t0 || t > t1 ? null : (
  <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', transform: `scale(${pop(t, t0, 0.4)}) rotate(-3deg)`, opacity: iv(t, [t1 - 0.3, t1], [1, 0])}}>
    <span style={{background: bg, color, fontFamily: F, fontWeight: 800, fontSize: size, padding: '10px 34px', filter: 'url(#paper0)'}}>{text}</span>
  </div>
);
const Dust: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg><g transform={`translate(${x + Math.sin(t * 25) * 10} ${y})`} filter={`url(#paperBig${BOIL})`}>{[[-120, 0, 120], [0, -50, 140], [120, 0, 120], [-50, 60, 110], [70, 60, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#EADFC4" />)}</g><Stars x={x} y={y - 200} t={t} r={160} /></Svg>
);
const SnoozeOpenEyes: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <Svg>{[110, 148].map((ex) => <g key={ex}><circle cx={x + ex * s} cy={y - 86 * s} r={15 * s} fill="#fff" stroke={C.charcoal} strokeWidth={3} /><circle cx={x + ex * s + 2} cy={y - 86 * s} r={4 * s} fill={C.charcoal} /></g>)}</Svg>;

// ---------- scenes ----------
const Hook: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 960, cy: 740, z: 2.6, push: 0.12}, {from: 2.9, cx: 960, cy: 600, z: 1}, {from: 8.2, cx: 1500, cy: 600, z: 2.1}, {from: 9.8, cx: 960, cy: 560, z: 1}], lt);
  const dive = iv(lt, [6.4, 7.1], [0, 1], Easing.in(Easing.quad));
  const pile = lt > 7.1 && lt < 9.8;
  const head = (d: number, x0: number, y0: number, x1: number, y1: number) => ({x: x0 + (x1 - x0) * iv(lt, [d, d + 0.3], [0, 1], outE) + (960 - x1) * dive, y: y0 + (y1 - y0) * iv(lt, [d, d + 0.3], [0, 1], outE) + (880 - y1) * dive});
  const z = head(3.0, -200, 900, 600, 900), m = head(3.2, 1150, -300, 1130, 905), pp = head(3.4, 760, -200, 760, 420), sn = head(3.8, 300, 1300, 380, 1000), tu = head(3.6, 2200, 905, 1290, 905);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={pile && lt < 7.6 ? Math.sin(t * 90) * 14 : 0}>
        <JungleMorning camX={0} t={t} />
        <Ground />
        <Stump x={960} y={900} />
        {lt < 6.4 || lt > 9.8 ? <GoldMango x={960} y={730} s={1.1} t={t} /> : null}
        <Ellie x={1560} y={900} scale={0.6} flip talking={talking('ellie', t)} t={tc} />
        {lt < 7.1 && lt > 2.9 && <>
          <Zip x={z.x} y={z.y} scale={0.65} t={tc} shock={1} mouth={mouthOf('zip', t, pf)} />
          <Mango x={m.x} y={m.y} scale={0.6} flip t={tc} shock={1} />
          <Pip x={pp.x} y={pp.y} scale={0.5} t={t} flap={1} />
          <Snooze x={sn.x} y={sn.y} scale={0.7} t={t} />
          <Turtel x={tu.x} y={tu.y} scale={0.75} t={tc} surprised={1} />
        </>}
        {pile && <Dust x={960} y={830} t={t} />}
        {lt > 9.8 && <><Zip x={760} y={905} scale={0.6} t={tc} /><Mango x={1150} y={905} scale={0.6} flip t={tc} /><Turtel x={1320} y={905} scale={0.7} t={tc} /><Snooze x={420} y={1000} scale={0.7} t={t} /><Pip x={620} y={500} scale={0.48} t={t} flap={1} /></>}
        <Foreground camX={0} t={t} />
      </Camera>
      {lt > 8.3 && lt < 9.6 && <div style={{position: 'absolute', left: 1100, top: 160, fontFamily: F, fontWeight: 800, fontSize: 140, color: C.brick, transform: `scale(${pop(lt, 8.3, 0.25)}) rotate(-6deg)`, textShadow: '6px 6px 0 #2B2B2B'}}>STOP!</div>}
      <Big t={lt} t0={10.4} t1={12} text="THE JUNGLE SNACK GAMES 🥭" size={96} top={170} />
    </AbsoluteFill>
  );
};

const Rules: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 960, cy: 580, z: 1}, {from: 0.8, cx: 1480, cy: 620, z: 1.9, push: 0.06}, {from: 7.5, cx: 560, cy: 770, z: 2.4}, {from: 10.1, cx: 760, cy: 770, z: 2.4}, {from: 11.7, cx: 1500, cy: 470, z: 2.7}, {from: 13.5, cx: 1000, cy: 640, z: 2.5, push: 0.05}, {from: 16.4, cx: 960, cy: 620, z: 1.05}], lt);
  const no = lt > 16.5;
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={no && lt < 17 ? Math.sin(t * 90) * 8 : 0}>
        <JungleMorning camX={-60} t={t} />
        <Ground />
        <Bunting t={t} />
        <Stump x={1180} y={860} /><GoldMango x={1180} y={690} s={0.8} t={t} glow={0.7} />
        <Svg><g filter={useF()}><rect x={1440} y={420} width={150} height={20} fill="#7a5a3a" /><rect x={1500} y={440} width={14} height={440} fill="#7a5a3a" /></g></Svg>
        <Ellie x={1500} y={905} scale={0.62} flip talking={talking('ellie', t)} t={tc} />
        <Zip x={560} y={905} scale={0.66} t={tc} mouth={mouthOf('zip', t, pf)} shock={no ? 0 : 0} />
        <Mango x={770} y={905} scale={0.64} t={tc} mouth={mouthOf('mango', t, pf)} />
        <Pip x={1500} y={420} scale={0.5} flip t={t} mouth={mouthOf('pip', t, pf)} />
        <Snooze x={300} y={1010} scale={0.72} t={t} />
        <TurtelFront x={1000} y={930} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={no ? 0.6 : 0} />
        {no && <Sweat x={1080} y={600} t={t} />}
        <Foreground camX={-60} t={t} />
      </Camera>
      {no && <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 150, color: C.brick, transform: `scale(${pop(lt, 16.6, 0.25)})`, textShadow: '6px 6px 0 #2B2B2B'}}>NO!</div>}
    </AbsoluteFill>
  );
};

const Race: React.FC<P> = ({t, lt, tc, pf}) => {
  const zipX = lt < 4.4 ? 380 : lt < 17.6 ? iv(lt, [4.4, 17.6], [380, 1330]) : 1330;
  const zipHop = lt > 4.4 && lt < 17.6 ? Math.abs(Math.sin(lt * 9)) * 60 : 0;
  const zipFlip = iv(lt, [16.8, 17.6], [0, 1]);
  const mangoX = lt < 22.3 ? iv(lt, [4.4, 22.3], [380, 900]) : iv(lt, [22.3, 25], [900, 1720], outE);
  const mangoY = lt < 22.3 ? 0 : arc(iv(lt, [22.3, 25], [0, 1]), 420);
  const mangoHop = lt > 4.4 && lt < 22.3 ? Math.abs(Math.sin(lt * 5)) * 30 : 0;
  const turX = iv(lt, [4.4, 40], [380, 1250]);
  const cam = shotAt([{from: 0, cx: 1060, cy: 600, z: 1}, {from: 4.0, cx: 520, cy: 780, z: 1.8}, {from: 6.6, cx: 640, cy: 720, z: 1.5, dx: 640}, {from: 16.0, cx: 1330, cy: 780, z: 2.2}, {from: 19.4, cx: 960, cy: 620, z: 1}, {from: 28.4, cx: 1050, cy: 360, z: 2.5}, {from: 33.4, cx: 1720, cy: 640, z: 2.2}, {from: 35.6, cx: 1100, cy: 600, z: 1}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <JungleMorning camX={-30} t={t} />
        <Ground />
        <Bunting t={t} y={90} />
        <Svg><rect x={330} y={930} width={14} height={160} fill="#fff" /><g>{Array.from({length: 8}).map((_, i) => <rect key={i} x={1820} y={760 + i * 22} width={22} height={22} fill={i % 2 ? '#fff' : C.charcoal} />)}<rect x={1812} y={720} width={8} height={240} fill="#5a5a6e" /></g></Svg>
        <Bush x={1360} y={940} />
        <Ellie x={1880} y={905} scale={0.5} flip talking={talking('ellie', t)} t={tc} />
        {/* Snooze asleep in his sack at the start line, all race long */}
        <Snooze x={240} y={1010} scale={0.68} t={t} /><Sack x={330} y={1012} s={0.5} />
        {/* Turtel hops slowly and steadily */}
        <Turtel x={turX} y={1020 - Math.abs(Math.sin(lt * 3)) * 24} scale={0.62} t={tc} blink={blink(tc)} /><Sack x={turX} y={1020 - Math.abs(Math.sin(lt * 3)) * 24} s={0.85} />
        {/* Mango */}
        {lt > 22.0 && lt < 25.2 && <Svg><path d={`M ${1000} -20 Q ${mangoX} ${200} ${mangoX} ${960 + mangoY - 260}`} stroke="#3B6E50" strokeWidth={10} fill="none" /></Svg>}
        <Mango x={mangoX} y={960 + mangoY - mangoHop} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} laugh={lt > 25.5 && lt < 28} />
        {lt < 22.3 && <Sack x={mangoX} y={960 - mangoHop} s={0.8} />}
        {/* Zip */}
        {lt < 17.6 ? (
          <Rot x={zipX} y={960 - zipHop - 80} deg={zipFlip * 200}><Zip x={zipX} y={960 - zipHop} scale={0.6} t={tc} running={lt > 4.4} mouth={mouthOf('zip', t, pf)} shock={lt > 16 ? 1 : 0} /><Sack x={zipX} y={960 - zipHop} s={0.8} /></Rot>
        ) : (
          <Svg><Stars x={1345} y={760} t={t} r={60} /><g filter={useF()}><ellipse cx={1320} cy={790} rx={28} ry={14} fill="#EDE6DA" transform={`rotate(${Math.sin(t * 12) * 20} 1320 790)`} /><ellipse cx={1370} cy={780} rx={28} ry={14} fill="#EDE6DA" transform={`rotate(${-Math.sin(t * 12) * 20} 1370 780)`} /></g></Svg>
        )}
        {lt > 4.4 && lt < 17.6 && [1, 2, 3].map((k) => <Svg key={k}><path d={`M ${zipX - 100 - k * 40} ${880 - zipHop - k * 20} l -120 0`} stroke="rgba(255,255,255,0.7)" strokeWidth={6} /></Svg>)}
        <Pip x={1050} y={330 + Math.sin(t * 3) * 10} scale={0.5} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
        <Foreground camX={-30} t={t} />
      </Camera>
      <Big t={lt} t0={1.2} t1={4.2} text="CHALLENGE 1: SACK RACE" />
      <Big t={lt} t0={27.2} t1={30.5} text="WINNER: MANGO 🐒" bg={C.leaf} color="#FBF7EE" />
      {lt > 34.2 && lt < 36.2 && <div style={{position: 'absolute', left: 1500, top: 240, fontSize: 90, transform: `scale(${pop(lt, 34.2, 0.3)})`}}>🤷</div>}
    </AbsoluteFill>
  );
};

const Climb: React.FC<P> = ({t, lt, tc, pf}) => {
  const mangoY = lt < 13.4 ? 905 : lt < 19 ? iv(lt, [13.4, 18], [905, 230], Easing.inOut(Easing.quad)) : lt < 22 ? iv(lt, [20.6, 22], [230, 905], Easing.in(Easing.quad)) : 905;
  const zipSlide = lt > 8.4 && lt < 13 ? Math.abs(Math.sin((lt - 8.4) * Math.PI)) * 200 : 0;
  const pipY = lt < 25 ? 560 : iv(lt, [25, 27.6], [560, 110], outE);
  const camY = lt < 13.4 ? 600 : lt < 22 ? Math.min(760, mangoY) : 600;
  const cam = shotAt([{from: 0, cx: 1000, cy: 560, z: 1}, {from: 8.2, cx: 1000, cy: 760, z: 2}, {from: 13.2, cx: 1000, cy: camY, z: 1.6}, {from: 18.8, cx: 1000, cy: 250, z: 2.6}, {from: 20.6, cx: 1000, cy: 540, z: 1}, {from: 25.0, cx: 1060, cy: 300, z: 2.2}, {from: 29.8, cx: 760, cy: 760, z: 2.6}, {from: 32.0, cx: 1000, cy: 560, z: 1}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={lt > 22 && lt < 22.3 ? Math.sin(t * 90) * 16 : 0}>
        <JungleMorning camX={-120} t={t} />
        <Ground />
        <Palm x={1000} t={t} peel={lt < 21} flag={lt < 27.6} />
        <Ellie x={1600} y={905} scale={0.6} flip talking={talking('ellie', t)} t={tc} />
        <Snooze x={300} y={1010} scale={0.7} t={t} />
        <TurtelFront x={1300} y={930} scale={0.55} t={tc} blink={blink(tc)} shock={lt > 20.6 && lt < 23 ? 0.8 : 0} />
        <Zip x={lt > 8.2 && lt < 13.2 ? 905 : 760} y={905 - zipSlide} scale={0.62} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 29.6 ? 1 : 0} />
        {lt > 29.6 && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><text x={700} y={640} fontSize={70}>💢</text></svg>}
        <Rot x={1000} y={mangoY - 80} deg={lt > 20.6 && lt < 22 ? (lt - 20.6) * 600 : 0}><Mango x={1000} y={mangoY} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} shock={lt > 19.2 && lt < 24 ? 1 : 0} /></Rot>
        {lt > 22 && lt < 25 && <Stars x={1000} y={720} t={t} r={70} />}
        <Pip x={1080} y={pipY} scale={0.5} flip t={t} flap={lt > 25 ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
        {lt > 27.6 && <Svg><g filter={useF()} transform={`translate(1110 ${pipY - 40})`}><rect x={-4} y={-60} width={8} height={90} fill="#5a5a6e" /><path d={`M 4 -56 L 70 ${-40 + Math.sin(t * 6) * 6} L 4 -22 Z`} fill={C.brick} /></g></Svg>}
        <Foreground camX={-120} t={t} />
      </Camera>
      <Big t={lt} t0={1.2} t1={4.6} text="CHALLENGE 2: CLIMB THE TREE" />
      <Big t={lt} t0={28.4} t1={31} text="WINNER: PIP 🦜" bg={C.leaf} color="#FBF7EE" />
    </AbsoluteFill>
  );
};

const Stare: React.FC<P> = ({t, lt, tc, pf}) => {
  // line-up: Zip 520, Mango 760, Pip 980 (on a stump), Snooze 1240, Turtel 1500
  const ECU = (cx: number, cy: number, z = 4): Shot => ({from: 0, cx, cy, z, push: 0.08});
  const shots: Shot[] = [{from: 0, cx: 1000, cy: 640, z: 1},
    {...ECU(570, 760), from: 3.4}, {...ECU(800, 780), from: 5.2}, {...ECU(1010, 640), from: 7.0}, {...ECU(1360, 920, 4.4), from: 8.6},
    {from: 10.2, cx: 560, cy: 780, z: 2.6}, {from: 15.2, cx: 790, cy: 790, z: 2.6}, {from: 20.4, cx: 1010, cy: 660, z: 2.8}, {from: 22.4, cx: 1720, cy: 720, z: 2.8},
    {from: 23.8, cx: 1000, cy: 620, z: 1}, {from: 26.0, cx: 1360, cy: 920, z: 4.2, push: 0.1}, {from: 27.2, cx: 1300, cy: 900, z: 2.6}];
  const cam = shotAt(shots, lt);
  const zipOut = lt > 10.2, mangoOut = lt > 15.2, pipOut = lt > 20.4, turOut = lt > 22.6;
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <JungleMorning camX={-200} t={t} />
        <Ground />
        <Bunting t={t} y={90} />
        <Ellie x={1900} y={905} scale={0.45} flip talking={talking('ellie', t)} t={tc} />
        <Zip x={520} y={905} scale={0.62} t={tc} shock={zipOut && lt < 15 ? 1 : 0} mouth={mouthOf('zip', t, pf)} />
        {zipOut && lt < 15 && <Svg><path d="M 600 760 l 0 30" stroke="#9CC3D5" strokeWidth={8} /><circle cx={600} cy={800 + ((t * 80) % 40)} r={7} fill="#9CC3D5" /></Svg>}
        <Mango x={760} y={905} scale={0.62} t={tc} laugh={mangoOut && lt < 20} mouth={mouthOf('mango', t, pf)} />
        <Stump x={980} y={905} /><Pip x={990} y={785} scale={0.48} t={t} mouth={mouthOf('pip', t, pf)} flap={pipOut && lt < 22 ? 1 : 0} />
        <Snooze x={1240} y={1010} scale={0.8} t={t} mouth={mouthOf('snooze', t, pf)} />
        {lt < 27.4 && <SnoozeOpenEyes x={1240} y={1010} s={0.8} />}
        {lt > 26.6 && lt < 27.4 && <Svg><text x={1420} y={860} fontSize={60} fontFamily={F} fontWeight={800} fill="#6b7a8a">z z z</text></Svg>}
        <TurtelFront x={1720} y={930} scale={0.58} t={tc} blink={(turOut && lt < 23.2) || (lt > 23.2 && blink(tc))} smug={false} />
        {turOut && lt < 23.4 && <Svg><text x={1780} y={560} fontSize={44} fontFamily={F} fontWeight={800} fill={C.charcoal}>*blink*</text></Svg>}
        {cam.z < 1.5 && <Foreground camX={-200} t={t} />}
      </Camera>
      <Big t={lt} t0={1.2} t1={3.3} text="CHALLENGE 3: STARING CONTEST 👀" />
      {[[10.2, 'ZIP: OUT'], [15.2, 'MANGO: OUT'], [20.4, 'PIP: OUT'], [22.6, 'TURTEL: OUT']].map(([s, txt]) => <Big key={s as number} t={lt} t0={s as number} t1={(s as number) + 1.6} text={txt as string} bg={C.brick} color="#FBF7EE" top={830} size={60} />)}
      <Big t={lt} t0={25.6} t1={28.4} text="WINNER: SNOOZE 😴" bg={C.leaf} color="#FBF7EE" />
    </AbsoluteFill>
  );
};

const Rope: React.FC<P> = ({t, lt, tc, pf}) => {
  const ropeY = (x: number) => 700 + Math.sin(((x - 350) / 1220) * Math.PI) * 70 + (lt > 44.6 && lt < 48.4 ? Math.sin(t * 14) * 26 * Math.sin(((x - 350) / 1220) * Math.PI) * iv(lt, [44.6, 45, 48, 48.4], [0, 1, 1, 0]) : 0);
  const standY = (x: number) => (x < 350 ? iv(x, [250, 350], [765, 700]) : ropeY(x));
  const zipX = iv(lt, [8.4, 11.6], [300, 820], Easing.in(Easing.quad));
  const zipFall = iv(lt, [11.6, 13.0], [0, 1], Easing.in(Easing.quad));
  const mangoX = iv(lt, [17.2, 21.6], [300, 900]);
  const mangoFall = iv(lt, [21.6, 22.6], [0, 1], Easing.in(Easing.quad));
  const pipX = iv(lt, [29.6, 32.2], [300, 640]);
  const pipFall = iv(lt, [32.2, 32.8], [0, 1], Easing.in(Easing.quad));
  const turX = lt < 37.6 ? 60 : lt < 44.6 ? iv(lt, [37.6, 44.6], [60, 880]) : lt < 48.4 ? 880 : iv(lt, [48.4, 53.6], [880, 1560]);
  const turWob = lt > 44.6 && lt < 48.4 ? Math.sin(t * 9) * 12 : Math.sin(t * 3) * 2;
  const won = lt > 53.6;
  const follow = lt > 37.4 && lt < 53.6;
  const cam = shotAt([{from: 0, cx: 1040, cy: 560, z: 1}, {from: 8.0, cx: 560, cy: 700, z: 1.7, dx: 300}, {from: 13.6, cx: 900, cy: 860, z: 2.4}, {from: 16.8, cx: 600, cy: 700, z: 1.6, dx: 300},
    {from: 23.0, cx: 960, cy: 600, z: 1}, {from: 28.2, cx: 1650, cy: 600, z: 2.2}, {from: 30.4, cx: 520, cy: 680, z: 1.8}, {from: 34.0, cx: 1200, cy: 760, z: 2.6},
    {from: 37.4, cx: 500, cy: 620, z: 1.8, dx: 380}, {from: 44.6, cx: 900, cy: 600, z: 2.6, push: 0.1}, {from: 45.3, cx: 860, cy: 860, z: 2.4}, {from: 46.6, cx: 900, cy: 600, z: 2.6},
    {from: 48.4, cx: 1000, cy: 640, z: 1.7, dx: 520}, {from: 53.6, cx: 1620, cy: 600, z: 2.2}, {from: 55.4, cx: 1060, cy: 560, z: 1}], lt);
  const heads = lt > 13.2;
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={[13, 22.6, 32.8].some((s) => lt > s && lt < s + 0.25) ? Math.sin(t * 90) * 12 : 0}>
        <JungleMorning camX={-260} t={t} />
        <Ground />
        <River t={t} />
        <Svg><g filter={`url(#paperBig${BOIL})`}><path d="M -400 760 L 360 760 L 420 1300 L -400 1300 Z" fill="#7FB069" /><path d="M 1560 760 L 2400 760 L 2400 1300 L 1500 1300 Z" fill="#7FB069" /></g></Svg>
        {/* rope + posts */}
        <Svg><rect x={330} y={640} width={20} height={130} fill="#7a5a3a" /><rect x={1560} y={640} width={20} height={130} fill="#7a5a3a" />
          <path d={Array.from({length: 41}).map((_, i) => { const x = 350 + i * 30.5; return `${i ? 'L' : 'M'} ${x} ${ropeY(x)}`; }).join(' ')} stroke="#B8925A" strokeWidth={10} fill="none" /></Svg>
        {!won && <><Stump x={1720} y={770} /><GoldMango x={1720} y={600} s={0.8} t={t} /></>}
        <Ellie x={1880} y={770} scale={0.5} flip talking={talking('ellie', t)} t={tc} />
        {/* Snooze hangs from the middle of the rope, asleep, the whole time */}
        {lt > 33.4 && <Rot x={1240} y={ropeY(1240) + 60} deg={180}><Snooze x={1240} y={ropeY(1240) + 120} scale={0.6} t={t} /></Rot>}
        {/* Zip */}
        {lt > 8.2 && !heads && <Rot x={zipX} y={ropeY(zipX) - 80} deg={Math.sin(t * 12) * 20 * iv(lt, [10.4, 11.4], [0, 1])}><Zip x={zipX} y={ropeY(zipX) + zipFall * 200} scale={0.5} t={tc} running={lt < 11.6} mouth={mouthOf('zip', t, pf)} shock={lt > 10.6 ? 1 : 0} /></Rot>}
        {lt <= 8.2 && <Zip x={310} y={760} scale={0.5} t={tc} />}
        {lt > 17 && lt < 22.6 && <Rot x={mangoX} y={ropeY(mangoX) - 80} deg={Math.sin(t * 10) * 14 * iv(lt, [19.6, 21.4], [0, 1])}><Mango x={mangoX} y={ropeY(mangoX) + mangoFall * 200} scale={0.5} t={tc} mouth={mouthOf('mango', t, pf)} shock={lt > 20.4 ? 1 : 0} /></Rot>}
        {lt <= 17 && <Mango x={230} y={765} scale={0.5} t={tc} />}
        {lt > 17 && lt < 22.4 && [0, 1, 2].map((i) => <Svg key={i}><ellipse cx={mangoX - 30 + i * 30} cy={ropeY(mangoX) - 170 - Math.abs(Math.sin(t * 6 + i * 2)) * 80} rx={22} ry={10} fill="#F2D03A" stroke={C.charcoal} strokeWidth={2} /></Svg>)}
        {lt < 29.4 && <Pip x={lt < 25.6 ? 340 : iv(lt, [25.6, 27.6], [340, 600])} y={lt < 25.6 ? 640 : iv(lt, [25.6, 27, 28.6, 29.4], [760, 380, 380, 700])} scale={0.42} t={t} flap={lt > 25.6 ? 1 : 0} mouth={mouthOf('pip', t, pf)} />}
        {lt >= 29.4 && lt < 32.8 && <Rot x={pipX} y={ropeY(pipX) - 40} deg={Math.sin(t * 14) * 18}><Pip x={pipX} y={ropeY(pipX) + pipFall * 200} scale={0.42} t={t} flap={1} /></Rot>}
        {/* heads in the water */}
        {heads && <><Zip x={820} y={900 + Math.sin(t * 2) * 6} scale={0.5} t={tc} shock={lt > 44.6 && lt < 48.4 ? 1 : 0} mouth={mouthOf('zip', t, pf)} /></>}
        {lt > 22.6 && <Mango x={960} y={910 + Math.sin(t * 2 + 1) * 6} scale={0.5} t={tc} shock={lt > 44.6 && lt < 48.4 ? 1 : 0} mouth={mouthOf('mango', t, pf)} />}
        {lt > 32.8 && <Pip x={680} y={890 + Math.sin(t * 2 + 2) * 6} scale={0.4} t={t} />}
        <River t={t} front />
        <Splash x={820} y={860} t={lt} t0={13.0} /><Splash x={940} y={860} t={lt} t0={22.6} /><Splash x={660} y={860} t={lt} t0={32.8} />
        {/* Turtel */}
        {!won ? <Rot x={turX} y={standY(turX) - 60} deg={turX < 350 ? 0 : turWob}><Turtel x={turX} y={standY(turX) + 4} scale={0.52} walking={(lt > 37.6 && lt < 44.6) || (lt > 48.4 && lt < 53.6)} stepFrame={pf / 2} t={tc} mouth={mouthOf('turtel', t, pf)} surprised={lt > 44.6 && lt < 47 ? 1 : 0} /></Rot>
          : <><TurtelFront x={1640} y={780} scale={0.5} t={tc} smug blink={blink(tc)} /><GoldMango x={1640} y={480} s={0.7} t={t} glow={0.45} /></>}
        {lt > 44.8 && lt < 48.2 && <Sweat x={turX + 100} y={ropeY(turX) - 140} t={t} />}
        {won && Array.from({length: 40}).map((_, i) => { const k = (lt - 53.6) * (0.5 + (i % 7) * 0.1); const x = 1640 + Math.cos(i * 2.4) * k * 300, y = 400 - Math.sin(i * 1.7 + 1) * 280 * Math.min(1, k) + k * k * 60; return <Svg key={i}><rect x={x} y={y} width={16} height={9} fill={[C.mustard, C.brick, C.leaf, '#9CC3D5'][i % 4]} transform={`rotate(${k * 300 + i * 20} ${x} ${y})`} /></Svg>; })}
        <Foreground camX={-260} t={t} />
      </Camera>
      <Big t={lt} t0={1.2} t1={7.6} text="FINAL: CROSS THE RIVER 🌊" />
      <Big t={lt} t0={54.4} t1={60} text="WINNER: TURTEL 🐢" bg={C.leaf} color="#FBF7EE" />
    </AbsoluteFill>
  );
};

const Share: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 960, cy: 600, z: 1}, {from: 2.4, cx: 960, cy: 700, z: 2.2, push: 0.05}, {from: 6.0, cx: 960, cy: 620, z: 1.3}, {from: 13.4, cx: 1500, cy: 620, z: 2.2},
    {from: 16.0, cx: 960, cy: 600, z: 1}, {from: 19.2, cx: 1250, cy: 760, z: 2.5, push: 0.05}, {from: 23.2, cx: 1140, cy: 680, z: 1.4}, {from: 26.4, cx: 600, cy: 760, z: 2.6},
    {from: 27.4, cx: 960, cy: 600, z: 1}, {from: 33.6, cx: 960, cy: 740, z: 2.4, push: 0.06}], lt);
  const wet = lt < 10.2;
  const slices = lt > 6.6;
  const chase = lt > 27.4 && lt < 33.6;
  const ca = (lt - 27.4) * 2.2;
  const runner = (k: number) => ({x: 960 + Math.cos(ca - k * 0.7) * 520, y: 940 + Math.sin(ca - k * 0.7) * 60});
  const hug = lt > 10.2 && lt < 13 ? Math.abs(Math.sin(t * 8)) * 14 : 0;
  const stare = lt > 24.4 && lt < 26.6;
  const piece = (i: number) => {
    const tx = [560, 760, 1250, 1480, 1150, 960][i], ty = [760, 760, 760, 640, 560, 600][i];
    const k = iv(lt, [6.9 + i * 0.12, 7.6 + i * 0.12], [0, 1], outE);
    return {x: 960 + (tx - 960) * k, y: 560 + (ty - 560) * k + arc(k, 120)};
  };
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <JungleMorning camX={-320} t={t} />
        <Ground />
        <Bunting t={t} y={90} />
        {!chase && <>
          <Zip x={lt > 19 ? 440 : 560} y={905 - hug} scale={0.6} t={tc} shock={stare ? 1 : 0} mouth={mouthOf('zip', t, pf)} />
          <Mango x={760} y={905 - hug} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} shock={stare ? 1 : 0} />
          <Pip x={1250} y={905 - hug} scale={0.46} flip t={t} mouth={mouthOf('pip', t, pf)} />
          <Ellie x={1500} y={905} scale={0.55} flip talking={talking('ellie', t)} t={tc} />
          <Snooze x={1180} y={1010} scale={0.7} t={t} />
        </>}
        {wet && [560, 760, 1250].map((x, i) => <Svg key={x}><ellipse cx={x + 20} cy={780 + ((t * 120 + i * 30) % 100)} rx={7} ry={11} fill="#9CC3D5" /></Svg>)}
        {wet && <Svg><text x={600} y={640} fontSize={46} fontFamily={F} fontWeight={800} fill="#6b7a8a">*drip*</text></Svg>}
        <TurtelFront x={960} y={930} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} smug={lt > 33.6} blink={blink(tc)} />
        {!slices && <GoldMango x={960} y={540} s={0.8} t={t} glow={0.3} />}
        {slices && lt < 19 && Array.from({length: 6}).map((_, i) => { const p = piece(i); return <Svg key={i}><g filter={useF()} transform={`translate(${p.x} ${p.y})`}><path d="M 0 0 L 40 -12 Q 46 14 0 24 Z" fill="#F5B82E" stroke="#C88A1E" strokeWidth={3} /></g></Svg>; })}
        {lt > 6.2 && lt < 6.9 && <Svg><path d={`M 880 ${520 + (lt - 6.2) * 80} L 1040 ${600 - (lt - 6.2) * 60}`} stroke="#fff" strokeWidth={8} /></Svg>}
        {lt > 10.2 && lt < 13 && <Svg><text x={960} y={420} textAnchor="middle" fontSize={80} fill="#E0453A">♥ ♥ ♥</text></Svg>}
        {lt > 23.2 && !chase && <Basket x={610} y={910} s={0.7} />}
        {chase && <>
          {(() => { const m = runner(0); return <Mango x={m.x} y={m.y} scale={0.55} flip={Math.sin(ca) > 0} t={tc} shock={1} />; })()}
          {(() => { const z = runner(1); return <Zip x={z.x} y={z.y} scale={0.55} flip={Math.sin(ca - 0.7) > 0} running t={t} />; })()}
          {(() => { const p = runner(1.6); return <Pip x={p.x} y={p.y - 200} scale={0.42} flip={Math.sin(ca - 1.1) > 0} t={t} flap={1} />; })()}
          {(() => { const e = runner(2.4); return <Ellie x={e.x} y={e.y} scale={0.45} flip={Math.sin(ca - 1.7) > 0} t={tc} />; })()}
          <Snooze x={1300} y={1010} scale={0.7} t={t} />
          {Array.from({length: 5}).map((_, i) => { const d = runner(i * 0.6); return <Svg key={i}><circle cx={d.x} cy={d.y} r={36} fill="#EADFC4" opacity={0.6} /></Svg>; })}
        </>}
        <Foreground camX={-320} t={t} />
      </Camera>
      {stare && <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 120}}>👀</div>}
      {lt > 36.2 && (
        <AbsoluteFill style={{background: `rgba(30,42,58,${0.8 * iv(lt, [36.2, 36.8], [0, 1])})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', transform: `scale(${pop(lt, 36.3, 0.5)}) rotate(-2deg)`}}><span style={{background: C.cream, fontFamily: F, fontWeight: 800, fontSize: 100, padding: '14px 50px', color: C.charcoal}}>TURTEL THINGS <span style={{color: C.leaf}}>STUDIO</span></span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', transform: `scale(${pop(lt, 36.8, 0.4)})`}}><span style={{background: lt > 38.2 ? '#6b7682' : C.brick, color: C.cream, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '16px 52px'}}>{lt > 38.2 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 42, color: C.mustard, opacity: iv(lt, [37.4, 37.8], [0, 1])}}>Next episode: Mango Ate the Whole Jungle Feast 🍗</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC<P>> = {hook: Hook, rules: Rules, race: Race, climb: Climb, stare: Stare, rope: Rope, share: Share};

export const Snack: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 ? iv(lt, [0, 0.3], [0.45, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.3], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));
  const capsOff = sc.id === 'share' && lt > 36.2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      <Board t={t} />
      {!capsOff && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.33} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 40%, rgba(255,200,110,0.9), rgba(255,140,70,0.3) 50%, rgba(255,120,60,0) 75%)', mixBlendMode: 'screen', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('snack/mix.wav')} />
    </AbsoluteFill>
  );
};

export const SnackThumb: React.FC = () => (
  <AbsoluteFill style={{background: C.cream}}>
    <PaperDefs />
    <Camera W={1920} H={1080} cx={960} cy={740} z={1.8}>
      <JungleMorning camX={0} t={0} />
      <Ground />
      <Stump x={960} y={1010} /><GoldMango x={960} y={800} s={1.35} t={0.4} />
      <Zip x={650} y={1000} scale={0.72} t={0} shock={1} />
      <Mango x={1280} y={1000} scale={0.72} flip t={0} shock={1} />
    </Camera>
    <div style={{position: 'absolute', left: 0, right: 0, top: 36, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 130, padding: '4px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>LAST MANGO?!</span></div>
    <div style={{position: 'absolute', left: 50, bottom: 50, background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 70, padding: '6px 30px', transform: 'rotate(-2deg)'}}>SNACK GAMES 🏆</div>
    <PaperTexture opacity={0.3} />
  </AbsoluteFill>
);
