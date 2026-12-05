// Short: "POV: The Jungle Wi-Fi Is Down" (vertical 1080x1920), animation upgrade pack.
// No conditional hooks: line boil comes from the module-level BOIL set once per frame.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>{children}</svg>;
const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>;

const SHOTS: Shot[] = [
  {from: 0, cx: 1160, cy: 560, z: 3.4, push: 0.06},     // router: lights go out
  {from: 1.5, cx: 830, cy: 830, z: 2.9, push: 0.05},    // Zip + frozen leaf-phone
  {from: 5.1, cx: 1230, cy: 720, z: 2.0},               // Mango shakes the tree, coconuts
  {from: 7.8, cx: 1010, cy: 390, z: 3.0, push: 0.06},   // Pip drama
  {from: 11.3, cx: 1560, cy: 800, z: 2.3, dx: -500},    // Ellie follows the cable (pan left)
  {from: 14.4, cx: 430, cy: 800, z: 2.8, push: 0.05},   // reveal: Snooze using the cable as a hammock
  {from: 15.9, cx: 900, cy: 760, z: 1.7},               // everyone stares
  {from: 16.9, cx: 960, cy: 640, z: 3.0, push: 0.05},   // Turtel: "So... no Wi-Fi?"
  {from: 18.3, cx: 900, cy: 760, z: 1.7, push: 0.03},   // they play together
  {from: 22.5, cx: 1160, cy: 560, z: 3.4},              // Wi-Fi is BACK
  {from: 23.2, cx: 900, cy: 760, z: 1.7},               // everyone freezes, looks
  {from: 26.2, cx: 960, cy: 640, z: 3.0, push: 0.04},   // Turtel: "Best Wi-Fi ever."
  {from: 27.7, cx: 700, cy: 760, z: 1.8},               // Snooze rolls over: Wi-Fi off again
];

const Router: React.FC<{x: number; y: number; on: number[]}> = ({x, y, on}) => (
  <Svg>
    <g filter={pf_()}>
      <ellipse cx={x} cy={y} rx={70} ry={58} fill="#7a5a3a" /><ellipse cx={x - 18} cy={y - 18} rx={22} ry={12} fill="#9a7a5a" />
      {[-1, 0, 1].map((i) => <path key={i} d={`M ${x + i * 30} ${y - 50} q ${i * 12} -50 ${i * 30} -70`} stroke="#3F7D5A" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    </g>
    {[-1, 0, 1].map((i) => <g key={i}><circle cx={x + i * 30 + i * 30} cy={y - 122} r={on[i + 1] ? 26 : 0} fill="rgba(120,255,140,0.35)" /><circle cx={x + i * 30 + i * 30} cy={y - 122} r={12} fill={on[i + 1] ? '#5BE36B' : '#6b6b6b'} stroke={C.charcoal} strokeWidth={3} /></g>)}
    <text x={x} y={y + 14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#F3E9D2">Wi-Fi</text>
  </Svg>
);
const Tree: React.FC<{x: number; wob: number}> = ({x, wob}) => (
  <Rot x={x} y={1000} deg={wob}>
    <Svg>
      <g filter={pb_()}>
        <path d={`M ${x - 46} 1000 Q ${x - 30} 700 ${x - 34} 380 L ${x + 34} 380 Q ${x + 30} 700 ${x + 46} 1000 Z`} fill="#8A6040" />
        <path d={`M ${x - 20} 600 Q ${x - 160} 580 ${x - 230} 590 L ${x - 230} 606 Q ${x - 160} 600 ${x - 20} 624 Z`} fill="#7a5a3a" />
        <circle cx={x - 140} cy={330} r={150} fill="#3F7D5A" /><circle cx={x + 130} cy={320} r={160} fill="#4E8A60" /><circle cx={x} cy={220} r={160} fill="#5E9E6E" />
      </g>
      {[[-60, 400], [40, 420], [110, 390]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={dy} r={24} fill="#7a5a3a" />)}
    </Svg>
  </Rot>
);
const Coconut: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><circle cx={x} cy={y} r={24} fill="#7a5a3a" /><circle cx={x - 6} cy={y - 6} r={4} fill="#4a3a2a" /><circle cx={x + 6} cy={y - 6} r={4} fill="#4a3a2a" /></g></Svg>;
const Phone: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) rotate(-12)`} filter={pf_()}><rect x={-34} y={-56} width={68} height={112} rx={14} fill="#3F7D5A" /><rect x={-26} y={-44} width={52} height={86} rx={6} fill="#DDEFE0" /></g>
    <g transform={`translate(${x} ${y}) rotate(-12)`}><circle r={16} stroke="#9aa" strokeWidth={5} fill="none" strokeDasharray="60 40" transform={`rotate(${t * 400})`} /><text y={34} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={11} fill="#C0392B">NO SIGNAL</text></g>
  </Svg>
);
// the vine cable: router -> down the trunk -> along the ground -> sagging between two posts (Snooze's hammock)
const Cable: React.FC<{sag: number; plugged: boolean}> = ({sag, plugged}) => (
  <Svg>
    <path d={`M 1160 600 Q 1190 800 1160 990 L 600 990 L 560 790 Q 430 ${880 + sag} 300 790`} stroke="#3B6E50" strokeWidth={10} fill="none" strokeLinecap="round" />
    <g filter={pf_()}><rect x={548} y={780} width={22} height={220} fill="#7a5a3a" /><rect x={290} y={780} width={22} height={220} fill="#7a5a3a" /></g>
    {!plugged && <g><path d="M 300 790 Q 260 860 250 960" stroke="#3B6E50" strokeWidth={10} fill="none" /><rect x={234} y={960} width={34} height={26} rx={4} fill="#5a5a6e" /><path d="M 242 986 l 0 14 M 258 986 l 0 14" stroke="#aaa" strokeWidth={5} /></g>}
  </Svg>
);
const Splash: React.FC<{t: number}> = ({t}) => <Svg>{Array.from({length: 10}).map((_, i) => { const k = ((t * 1.2 + i / 10) % 1); return <circle key={i} cx={1398 - k * 380} cy={870 - Math.sin(Math.PI * k) * 220} r={11 - k * 4} fill="#9CD3F0" stroke={C.charcoal} strokeWidth={2} />; })}</Svg>;

export const WifiDown: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const cam = shotAt(SHOTS, t);
  // Wi-Fi state
  const bars = (t < 0.2 ? 3 : t < 0.55 ? 2 : t < 0.9 ? 1 : 0);
  const back = t > 22.5 && t < 27.9;
  const on = back ? [1, 1, 1] : [bars > 0 ? 1 : 0, bars > 1 ? 1 : 0, bars > 2 ? 1 : 0];
  const play = (t > 18.3 && t < 23.2) || t > 24.5;
  const frozen = t > 23.2 && t < 24.5;
  const stare = t > 15.9 && t < 17;
  // Mango shakes the tree 5.5-7.6
  const shaking = t > 5.5 && t < 7.6;
  const wob = shaking ? Math.sin(t * 40) * 3 : 0;
  const nuts = [6.4, 6.75, 7.1];
  // chase loop during play
  const ca = (t - 18.3) * 2.6;
  const loop = (k: number) => ({x: 900 + Math.cos(ca - k) * 330, y: 945 + Math.sin(ca - k) * 26, flip: Math.sin(ca - k) > 0});
  const zipP = play ? loop(0) : {x: 790, y: 945, flip: false};
  const mangoP = play ? loop(0.8) : {x: 1255, y: 945, flip: true};
  const pipP = play ? {x: 900 + Math.cos(t * 3) * 260, y: 520 + Math.sin(t * 6) * 60} : {x: 1000, y: 588 - iv(t, [7.8, 8.2], [0, 200]) + iv(t, [10.9, 11.3], [0, 200])};
  const snoozeRoll = iv(t, [27.4, 27.9], [0, 1]);
  const label = t < 3.0;
  const endLabel = t > 26.4;
  const fade = iv(t, [0, 0.15], [1, 0]);
  const cut = iv(cam.since, [0, 0.1], [0.3, 0]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={(t > 6.7 && t < 7.5) || (t > 22.5 && t < 22.7) ? Math.sin(t * 90) * 10 : 0}>
        <JungleMorning camX={-80} t={t} />
        <div style={{position: 'absolute', left: -600, top: 1000, width: 3200, height: 1000, background: 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}} />
        <Tree x={1160} wob={wob} />
        <Router x={1160 + wob * 3} y={600} on={on} />
        <Cable sag={Math.sin(t * 2) * 10} plugged={false} />
        {/* Snooze in the cable hammock */}
        <Rot x={430} y={790} deg={Math.sin(t * 2) * 4 + snoozeRoll * 12}><Snooze x={440} y={870} scale={0.55} t={t} mouth={mouthOf('snooze', t, pf)} /></Rot>
        {/* Ellie: follows the cable (11.6-14.4), then sprays water while they play */}
        <Ellie x={t > 11.6 && t < 15.9 ? 1520 - iv(t, [11.6, 14.4], [0, 500]) : 1520} y={900} scale={0.42} flip talking={talking('ellie', t)} t={tc} />
        {play && t < 23.2 && <Splash t={t} />}
        {/* Turtel */}
        <TurtelFront x={960} y={960} scale={0.78} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={tc % 3.3 < 0.1} smug={t > 26.2 || (play && !frozen)} shock={frozen ? 0.7 : stare ? 0.3 : 0} />
        {/* Zip + leaf phone */}
        <Zip x={zipP.x} y={zipP.y} scale={0.6} flip={zipP.flip} running={play && !frozen} t={tc} mouth={mouthOf('zip', t, pf)} shock={(t > 1.5 && t < 5.2) || frozen || stare ? 1 : 0} />
        {t > 1.2 && t < 5.2 && <Phone x={zipP.x + 90} y={zipP.y - 110} t={t} />}
        {t > 1.6 && t < 5.2 && <Sweat x={zipP.x + 40} y={zipP.y - 200} t={t} />}
        {/* Mango */}
        <Mango x={mangoP.x + (shaking ? Math.sin(t * 40) * 8 : 0)} y={mangoP.y} scale={0.62} flip={mangoP.flip} t={tc} mouth={mouthOf('mango', t, pf)} shock={frozen || stare ? 1 : 0} laugh={play && !frozen && t < 23} />
        {nuts.map((n, i) => t > n - 0.4 && t < n + 0.6 ? <Coconut key={i} x={1250 + (i - 1) * 16} y={t < n ? iv(t, [n - 0.4, n], [420, 830]) : 830 - Math.sin(Math.PI * iv(t, [n, n + 0.6], [0, 1])) * 80 - iv(t, [n, n + 0.6], [0, 1]) * -150} /> : null)}
        {t > 6.4 && t < 8 && <Stars x={1260} y={800} t={t} r={50} />}
        {/* Pip */}
        <Pip x={pipP.x} y={pipP.y} scale={0.5} flip={!play} t={t} flap={play || (t > 7.8 && t < 11) ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
        {t > 8 && t < 11 && <Svg>{[0, 1].map((i) => <ellipse key={i} cx={pipP.x - 10 + i * 36} cy={pipP.y - 48 + ((t * 180 + i * 40) % 120)} rx={8} ry={14} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
        {play && !frozen && <Svg>{[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <text key={i} x={pipP.x + 40 + k * 120} y={pipP.y - 40 - k * 160} fontSize={54} fill={C.charcoal} opacity={1 - k}>♪</text>; })}</Svg>}
        {frozen && <Svg><text x={900} y={700} textAnchor="middle" fontSize={90} fill={C.brick} fontFamily={F} fontWeight={800}>!!</text></Svg>}
        {stare && <Svg><text x={700} y={720} fontSize={60} fill="#6b7a8a" fontFamily={F} fontWeight={800}>...</text></Svg>}
        <Foreground camX={-60} t={t} />
      </Camera>
      {label && <div style={{position: 'absolute', left: 40, right: 40, top: 150, textAlign: 'center', transform: `scale(${pop(t, 0.05, 0.4)}) rotate(-2deg)`}}><span style={{background: '#FBF7EE', padding: '12px 24px', fontFamily: F, fontWeight: 800, fontSize: 76, color: C.charcoal, lineHeight: 1.3, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>POV: the jungle <span style={{color: C.brick}}>Wi-Fi</span> is down 📶❌</span></div>}
      {endLabel && <div style={{position: 'absolute', left: 40, right: 40, top: 180, textAlign: 'center', transform: `scale(${pop(t, 26.4, 0.4)}) rotate(-2deg)`}}><span style={{background: C.mustard, padding: '12px 24px', fontFamily: F, fontWeight: 800, fontSize: 64, color: C.charcoal, lineHeight: 1.3, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>Tag a friend who needs a Wi-Fi break 🌿👇</span></div>}
      <Captions t={t} font={F} words={words} top={1500} size={64} />
      <PaperTexture opacity={0.32} />
      <Finish />
      {cut > 0 && <AbsoluteFill style={{background: '#fff', opacity: cut * 0.35}} />}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(fade, iv(t, [29.1, 29.5], [0, 1]))}} />
      <Audio src={staticFile('wifi/mix.wav')} />
    </AbsoluteFill>
  );
};

export const WifiThumb: React.FC = () => {
  BOIL = 0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Camera W={1080} H={1920} cx={1000} cy={700} z={2.2}>
        <JungleMorning camX={-80} t={0} />
        <div style={{position: 'absolute', left: -600, top: 1000, width: 3200, height: 1000, background: '#6A9D5A'}} />
        <Tree x={1160} wob={0} />
        <Router x={1160} y={600} on={[0, 0, 0]} />
        <Zip x={850} y={945} scale={0.6} t={0} shock={1} />
        <Phone x={940} y={835} t={0.3} />
      </Camera>
      <div style={{position: 'absolute', left: 40, right: 40, top: 140, textAlign: 'center'}}><span style={{background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 110, padding: '6px 30px', lineHeight: 1.2, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>WI-FI IS DOWN?!</span></div>
      <PaperTexture opacity={0.3} />
    </AbsoluteFill>
  );
};
