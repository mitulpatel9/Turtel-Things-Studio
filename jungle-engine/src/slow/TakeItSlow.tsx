// Short: "When You Tell Zip to Take It Slow" (vertical 1080x1920), animation upgrade pack.
// No conditional hooks: line boil comes from the module-level BOIL set once per frame.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>{children}</svg>;
const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>;

const HOME = {x: 1010, y: 960};
const TX = 760, MX = 1240, PIP = {x: 1180, y: 588};
const HZ = 60, HS = 370; // hammock centres: Zip's, Snooze's
const SHOTS: Shot[] = [
  {from: 0, cx: TX, cy: 700, z: 2.6, push: 0.05},       // Turtel: take it slow
  {from: 4.3, cx: HOME.x, cy: 860, z: 3.0, push: 0.05}, // Zip: got it
  {from: 7.8, cx: 880, cy: 860, z: 1.4},                // three laps in two seconds
  {from: 9.7, cx: PIP.x, cy: 540, z: 2.8},              // Pip
  {from: 11.2, cx: HOME.x, cy: 860, z: 3.0},            // Zip: slow laps
  {from: 12.6, cx: 1120, cy: 840, z: 2.3},              // Mango hands over a fruit
  {from: 15.2, cx: HOME.x, cy: 860, z: 3.2, push: 0.06},// cheeks full
  {from: 18.0, cx: 230, cy: 830, z: 1.8},               // hammock spins like a fan
  {from: 19.5, cx: 420, cy: 830, z: 3.0, push: 0.04},   // Snooze: Rookie.
  {from: 21.0, cx: 230, cy: 830, z: 1.8},               // still spinning
  {from: 22.9, cx: TX, cy: 700, z: 2.6, push: 0.05},    // Turtel: stand still
  {from: 26.2, cx: HOME.x, cy: 860, z: 3.0, push: 0.1}, // Zip vibrates
  {from: 29.4, cx: 1000, cy: 860, z: 1.4},              // ZOOM, gone
  {from: 30.5, cx: TX, cy: 700, z: 2.6, push: 0.04},    // Turtel: new record
];

const Tree: React.FC<{x: number}> = ({x}) => (
  <Svg>
    <g filter={pb_()}>
      <path d={`M ${x - 46} 1000 Q ${x - 30} 700 ${x - 34} 380 L ${x + 34} 380 Q ${x + 30} 700 ${x + 46} 1000 Z`} fill="#8A6040" />
      <path d={`M ${x - 20} 600 Q ${x - 160} 580 ${x - 230} 590 L ${x - 230} 606 Q ${x - 160} 600 ${x - 20} 624 Z`} fill="#7a5a3a" />
      <circle cx={x - 140} cy={330} r={150} fill="#3F7D5A" /><circle cx={x + 130} cy={320} r={160} fill="#4E8A60" /><circle cx={x} cy={220} r={160} fill="#5E9E6E" />
    </g>
  </Svg>
);
const Posts: React.FC<{cx: number}> = ({cx}) => <g filter={pf_()}><rect x={cx - 140} y={780} width={20} height={220} fill="#7a5a3a" /><rect x={cx + 120} y={780} width={20} height={220} fill="#7a5a3a" /></g>;
const HammockNet: React.FC<{cx: number}> = ({cx}) => <path d={`M ${cx - 130} 800 Q ${cx} 950 ${cx + 130} 800 Q ${cx} 890 ${cx - 130} 800 Z`} fill="#C8A26E" stroke="#8A6A3E" strokeWidth={5} filter={pf_()} />;
const Puff: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 || k >= 1 ? null : (
  <Svg><g opacity={1 - k}>{[-1, 0, 1].map((i) => <circle key={i} cx={x + i * 50 * (0.5 + k)} cy={y - 20 - Math.abs(i) * 10 - k * 30} r={30 + k * 40} fill="#E8DCC4" stroke={C.charcoal} strokeWidth={3} />)}</g></Svg>
);
const Speed: React.FC<{x: number; y: number; dir: number}> = ({x, y, dir}) => <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${x - dir * 70} ${y - 120 + i * 40} l ${-dir * 110} 0`} stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" />)}</Svg>;
const Fruit: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><circle cx={x} cy={y} r={34} fill="#F2A33A" /><path d={`M ${x} ${y - 34} q 10 -20 26 -18`} stroke="#3F7D5A" strokeWidth={7} fill="none" /></g></Svg>;
const Tag: React.FC<{t: number; t0: number; top: number; bg: string; size: number; children: React.ReactNode}> = ({t, t0, top, bg, size, children}) => (
  <div style={{position: 'absolute', left: 40, right: 40, top, textAlign: 'center', transform: `scale(${pop(t, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: bg, padding: '12px 24px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal, lineHeight: 1.3, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
  </div>
);

const zipAt = (t: number) => {
  // three laps around Turtel 7.9-9.6
  if (t > 7.9 && t < 9.6) { const a = (t - 7.9) / 1.7 * Math.PI * 6; return {x: 885 + Math.cos(a) * 380, y: 975 + Math.sin(a) * 30, flip: Math.sin(a) < 0, run: true, ham: false}; }
  if (t > 18.0 && t < 18.3) { const k = (t - 18.0) / 0.3; return {x: HOME.x + (HZ - HOME.x) * k, y: 960 - Math.sin(Math.PI * k) * 200, flip: true, run: true, ham: false}; }
  if (t >= 18.3 && t < 22.9) return {x: HZ, y: 905, flip: true, run: false, ham: true};
  if (t > 29.45) { const k = iv(t, [29.45, 29.7], [0, 1]); return {x: HOME.x + k * 1600, y: 960, flip: false, run: true, ham: false}; }
  return {x: HOME.x, y: HOME.y, flip: !(t > 12.6 && t < 18.0), run: false, ham: false};
};

const Scene: React.FC<{t: number; tc: number; pf: number; thumb?: boolean}> = ({t, tc, pf, thumb}) => {
  const cam = thumb ? {cx: 930, cy: 820, z: 2.1, since: 9} : shotAt(SHOTS, t);
  const z = zipAt(t);
  const still = t > 26.4 && t < 29.45;
  const jit = still ? Math.sin(t * 90) * (3 + (t - 26.4) * 4) : 0;
  const swing = z.ham ? Math.sin(t * 16) * 30 : 0;
  const cheeks = t > 14.95 && t < 18.0;
  const zipMouth = cheeks ? 0 : mouthOf('zip', t, pf);
  const zipEl = <Zip x={z.x + jit} y={z.y} scale={0.62} flip={z.flip} running={z.run} t={tc} mouth={zipMouth} shock={still || (t > 9.6 && t < 9.8) ? 1 : 0} />;
  return (
    <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={t > 29.45 && t < 29.7 ? Math.sin(t * 90) * 10 : 0}>
      <JungleMorning camX={-80} t={t} />
      <div style={{position: 'absolute', left: -600, top: 1000, width: 3200, height: 1000, background: 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}} />
      <Tree x={1330} />
      <Svg><Posts cx={HZ} /><Posts cx={HS} /></Svg>
      {/* Snooze relaxing in his hammock */}
      <Rot x={HS} y={800} deg={Math.sin(t * 1.4) * 3}><Svg><HammockNet cx={HS} /></Svg><Snooze x={HS + 10} y={880} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} /></Rot>
      {/* Zip's hammock: swings like a fan while he "relaxes" */}
      <Rot x={HZ} y={800} deg={swing}>
        <Svg><HammockNet cx={HZ} /></Svg>
        {z.ham && zipEl}
      </Rot>
      {z.ham && <Speed x={HZ + 60} y={900} dir={Math.cos(t * 16) > 0 ? 1 : -1} />}
      <TurtelFront x={TX} y={990} scale={0.7} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={tc % 3.2 < 0.1} smug={t > 30.5} shock={t > 9.6 && t < 9.9 ? 0.5 : 0} />
      <Mango x={MX} y={975} scale={0.62} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={t > 14.95 && t < 15.6 ? 1 : 0} laugh={t > 31} />
      {t > 12.8 && t < 14.95 && <Fruit x={MX - 110 + iv(t, [12.8, 13.6], [0, -40])} y={870} />}
      {/* ghost trail during the laps */}
      {z.run && t < 9.6 && [0.06, 0.12].map((d, i) => { const g = zipAt(t - d); return <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: 0.25 - i * 0.1}}><Zip x={g.x} y={g.y} scale={0.62} flip={g.flip} running t={tc} /></div>; })}
      {!z.ham && zipEl}
      {z.run && <Speed x={z.x} y={z.y} dir={z.flip ? -1 : 1} />}
      {cheeks && <Svg><g filter={pf_()}><circle cx={HOME.x + 36} cy={HOME.y - 70} r={20} fill="#F1EADF" stroke="#B9AC9A" strokeWidth={2} /><circle cx={HOME.x + 72} cy={HOME.y - 72} r={20} fill="#F1EADF" stroke="#B9AC9A" strokeWidth={2} /></g></Svg>}
      {still && <Sweat x={HOME.x - 20} y={HOME.y - 150} t={t} />}
      <Puff x={HOME.x} y={HOME.y} k={iv(t, [9.55, 10.3], [0, 1])} />
      <Puff x={HOME.x} y={HOME.y} k={iv(t, [29.45, 30.6], [0, 1])} />
      <Pip x={PIP.x} y={PIP.y} scale={0.5} flip t={t} flap={t > 9.8 && t < 11.1 ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
      {t > 9.8 && t < 11.1 && <Svg><text x={PIP.x + 40} y={PIP.y - 140} fontSize={70} fontFamily={F} fontWeight={800} fill={C.brick}>!!</text></Svg>}
      <Foreground camX={-60} t={t} />
    </Camera>
  );
};

export const TakeItSlow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const cam = shotAt(SHOTS, t);
  const cut = iv(cam.since, [0, 0.1], [0.3, 0]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 3.0 && <Tag t={t} t0={0.05} top={150} bg="#FBF7EE" size={72}>POV: you tell Zip to take it slow 🐢⚡</Tag>}
      {t > 26.4 && t < 29.45 && <Tag t={t} t0={26.4} top={300} bg={C.mustard} size={96}>⏱ 0:0{t > 27.5 ? 1 : 0}</Tag>}
      {t > 30.6 && <Tag t={t} t0={30.6} top={170} bg={C.mustard} size={64}>Tag the Zip of your friend group ⚡👇</Tag>}
      <Captions t={t} font={F} words={words} top={1500} size={64} />
      <PaperTexture opacity={0.32} />
      <Finish />
      {cut > 0 && <AbsoluteFill style={{background: '#fff', opacity: cut * 0.35}} />}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(iv(t, [0, 0.15], [1, 0]), iv(t, [33.6, 34], [0, 1]))}} />
    </AbsoluteFill>
  );
};

export const SlowThumb: React.FC = () => {
  BOIL = 0;
  const t = 27.3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={t} pf={Math.round(t * 30)} thumb />
      <div style={{position: 'absolute', left: 40, right: 40, top: 220, textAlign: 'center', transform: 'rotate(-3deg)'}}>
        <span style={{background: C.mustard, padding: '14px 30px', fontFamily: F, fontWeight: 800, fontSize: 150, color: C.charcoal, lineHeight: 1.15}}>"SLOW"?!</span>
      </div>
      <div style={{position: 'absolute', left: 40, right: 40, top: 1480, textAlign: 'center', transform: 'rotate(2deg)'}}>
        <span style={{background: '#FBF7EE', padding: '12px 26px', fontFamily: F, fontWeight: 800, fontSize: 80, color: C.charcoal}}>1 second ⏱😵</span>
      </div>
      <PaperTexture opacity={0.32} />
      <Finish />
    </AbsoluteFill>
  );
};
