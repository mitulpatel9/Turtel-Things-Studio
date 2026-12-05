// Short: "Sloths Can Hold Their Breath for 40 Minutes" (vertical 1080x1920), real fact + breath-holding contest gag.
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

const SURF = 905;
const ZX = 800, MX = 960, SX = 1110, PIPX = 655, TX = 1300;
const SHOTS: Shot[] = [
  {from: 0, cx: 960, cy: 860, z: 1.55, push: 0.04},      // the pond, everyone ready
  {from: 0.7, cx: PIPX, cy: 760, z: 2.8, push: 0.05},   // Pip announces
  {from: 2.6, cx: 960, cy: 860, z: 2.0},                // three, two, one
  {from: 4.8, cx: 960, cy: 840, z: 1.6},                // GO! everyone dives
  {from: 7.0, cx: ZX, cy: 860, z: 3.0, push: 0.05},     // Zip pops up
  {from: 9.8, cx: MX, cy: 860, z: 3.0, push: 0.05},     // Mango pops up
  {from: 12.2, cx: TX, cy: 760, z: 2.6, push: 0.05},    // Turtel: where's Snooze?
  {from: 14.0, cx: 960, cy: 840, z: 1.55},               // 20 minutes later
  {from: 16.2, cx: PIPX, cy: 760, z: 2.8, push: 0.05},  // Pip panics
  {from: 18.1, cx: TX, cy: 760, z: 2.6, push: 0.06},    // Turtel explains the fact
  {from: 22.9, cx: SX, cy: 880, z: 2.8, push: 0.05},    // slow heartbeat under the water
  {from: 25.1, cx: ZX, cy: 860, z: 3.0},                // Zip: Even SLOWER?!
  {from: 26.5, cx: SX - 50, cy: 880, z: 3.2, push: 0.04},    // Snooze rises
  {from: 29.6, cx: 960, cy: 860, z: 1.55},               // fact card
];

const Sun: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><circle cx={x} cy={y} r={70} fill="#F4C95D" /><circle cx={x} cy={y} r={92} fill="rgba(244,201,93,0.25)" /></g></Svg>;
const PondBack = () => (
  <Svg>
    <g filter={pb_()}>
      <ellipse cx={960} cy={940} rx={330} ry={70} fill="#4F8FAE" />
      <ellipse cx={960} cy={915} rx={300} ry={22} fill="#6FB2CF" />
    </g>
  </Svg>
);
// water in front of the swimmers (hides what is under the surface), then the near bank
const PondFront: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <path d={`M 630 ${SURF} ${Array.from({length: 14}).map((_, i) => `L ${630 + (i + 1) * 47.5} ${SURF + Math.sin(t * 3 + i) * 3}`).join(' ')} L 1290 1200 L 630 1200 Z`} fill="#5FA3C2" opacity={0.93} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${700 + i * 190 + Math.sin(t * 2 + i) * 10} ${930 + i * 12} q 30 -8 60 0`} stroke="#A8D8EA" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    <g filter={pb_()}>
      <path d="M -700 960 L 640 960 Q 960 1060 1280 960 L 2700 960 L 2700 2600 L -700 2600 Z" fill="#62965A" />
      <path d="M 610 962 Q 960 1072 1310 962" stroke="#4E7E48" strokeWidth={14} fill="none" />
    </g>
  </Svg>
);
const Rock: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><path d={`M ${x - 90} ${y + 60} Q ${x - 80} ${y - 10} ${x} ${y - 14} Q ${x + 85} ${y - 8} ${x + 95} ${y + 60} Z`} fill="#8E8A80" /><path d={`M ${x - 40} ${y + 5} q 30 -10 60 0`} stroke="#6f6b62" strokeWidth={5} fill="none" /></g></Svg>;
const Splash: React.FC<{x: number; k: number}> = ({x, k}) => k <= 0 || k >= 1 ? null : (
  <Svg>{Array.from({length: 9}).map((_, i) => { const a = -Math.PI * (0.15 + 0.7 * i / 8); return <circle key={i} cx={x + Math.cos(a) * 130 * k} cy={SURF + Math.sin(a) * 170 * Math.sin(Math.PI * k)} r={14 * (1 - k) + 4} fill="#A8D8EA" stroke={C.charcoal} strokeWidth={2} />; })}</Svg>
);
const Bubbles: React.FC<{x: number; t: number; n?: number}> = ({x, t, n = 4}) => (
  <Svg>{Array.from({length: n}).map((_, i) => { const k = (t * 0.7 + i / n) % 1; return <circle key={i} cx={x + Math.sin(t * 3 + i * 2) * 14 + (i - n / 2) * 10} cy={1010 - k * 115} r={6 + i % 3 * 3} fill="rgba(220,245,255,0.75)" stroke={C.charcoal} strokeWidth={2} opacity={k > 0.92 ? 0 : 1} />; })}</Svg>
);
const Heart: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}><path d="M 0 30 C -60 -10, -40 -60, 0 -30 C 40 -60, 60 -10, 0 30 Z" fill="#D9534F" stroke={C.charcoal} strokeWidth={4} /></g></Svg>
);
const Tag: React.FC<{t: number; t0: number; top: number; bg: string; size: number; children: React.ReactNode}> = ({t, t0, top, bg, size, children}) => (
  <div style={{position: 'absolute', left: 40, right: 40, top, textAlign: 'center', transform: `scale(${pop(t, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: bg, padding: '12px 24px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal, lineHeight: 1.3, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
  </div>
);

const Scene: React.FC<{t: number; tc: number; pf: number; thumb?: boolean}> = ({t, tc, pf, thumb}) => {
  const cam = thumb ? {cx: SX - 60, cy: 880, z: 2.7, since: 9} : shotAt(SHOTS, t);
  // swimmers: up (shoulders out) or under
  const dive = iv(t, [5.0, 5.3], [0, 1]);
  const zipUp = iv(t, [7.05, 7.3], [0, 1]);
  const mangoUp = iv(t, [9.8, 10.05], [0, 1]);
  const snoozeUp = thumb ? 1 : iv(t, [26.6, 27.8], [0, 1]);
  const zipY = 965 + 300 * Math.max(0, dive - zipUp) + Math.sin(t * 2.4) * 4;
  const mangoY = 975 + 300 * Math.max(0, dive - mangoUp) + Math.sin(t * 2.2 + 1) * 4;
  const snoozeY = 928 + 220 * Math.max(0, dive - snoozeUp) + Math.sin(t * 1.6) * 3;
  const under = !thumb && t > 5.3 && t < 26.8;
  const skip = t > 14.0 && t < 16.2;
  const sunX = iv(t, [14.0, 15.2], [330, 820]);
  const heart = t > 22.9 && t < 25.1;
  const beat = (t0: number) => Math.exp(-Math.max(0, t - t0) * 6) * (t > t0 ? 1 : 0);
  const pipWorried = t > 16.2 && t < 18.1;
  return (
    <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={t > 5.0 && t < 5.35 ? Math.sin(t * 90) * 8 : 0}>
      <JungleMorning camX={-80} t={t} />
      <Sun x={sunX} y={330} />
      <div style={{position: 'absolute', left: -700, top: 960, width: 3400, height: 1600, background: 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}} />
      <PondBack />
      <Zip x={ZX} y={zipY} scale={0.55} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={(t > 25.1 && t < 26.4) || (t > 16.2 && t < 16.3) ? 1 : 0} />
      <Mango x={MX} y={mangoY} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} laugh={t > 10 && t < 12.2} shock={t > 25.3 && t < 26.4 ? 1 : 0} />
      <Snooze x={SX} y={snoozeY} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} />
      <PondFront t={t} />
      <Splash x={ZX} k={iv(t, [5.0, 5.6], [0, 1])} /><Splash x={MX} k={iv(t, [5.1, 5.7], [0, 1])} /><Splash x={SX} k={iv(t, [5.2, 5.8], [0, 1])} />
      <Splash x={ZX} k={iv(t, [7.05, 7.55], [0, 1])} /><Splash x={MX} k={iv(t, [9.8, 10.3], [0, 1])} /><Splash x={SX} k={iv(t, [26.6, 27.2], [0, 1])} />
      {under && <Bubbles x={SX} t={t} n={t > 26.2 ? 7 : 3} />}
      {under && t < 7.05 && <Bubbles x={ZX} t={t + 0.3} n={3} />}
      {under && t < 9.8 && <Bubbles x={MX} t={t + 0.6} n={3} />}
      {heart && <Heart x={SX} y={800} s={1.1 + 0.5 * (beat(23.0) + beat(24.4))} />}
      {heart && <Svg><text x={SX} y={700} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={C.charcoal}>ba...... dum</text></Svg>}
      {t > 7.05 && t < 9.6 && <Sweat x={ZX + 30} y={850} t={t} />}
      <Rock x={PIPX} y={930} />
      <Pip x={PIPX} y={918} scale={0.45} t={t} flap={(t > 0.7 && t < 1.5) || pipWorried ? 1 : 0} mouth={mouthOf('pip', t, pf)} />
      {pipWorried && <Sweat x={PIPX + 40} y={760} t={t} />}
      <TurtelFront x={TX} y={990} scale={0.55} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={tc % 3.1 < 0.1} smug={t > 18.2 && t < 22.4} shock={t > 25.1 && t < 26.4 ? 0.5 : skip ? 0 : 0} />
      <Foreground camX={-60} t={t} />
    </Camera>
  );
};

export const SlothBreath: React.FC = () => {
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
      {t < 3.2 && <Tag t={t} t0={0.05} top={150} bg="#FBF7EE" size={74}>Breath-holding contest 💦 who wins?</Tag>}
      {t > 14.0 && t < 16.2 && <Tag t={t} t0={14.0} top={300} bg={C.mustard} size={84}>20 MINUTES LATER ⏰</Tag>}
      {t > 29.6 && <Tag t={t} t0={29.6} top={170} bg={C.mustard} size={64}>FACT: sloths can hold their breath for up to 40 minutes 🦥💧</Tag>}
      <Captions t={t} font={F} words={words} top={1500} size={64} />
      <PaperTexture opacity={0.32} />
      <Finish />
      {cut > 0 && <AbsoluteFill style={{background: '#fff', opacity: cut * 0.35}} />}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(iv(t, [0, 0.15], [1, 0]), iv(t, [32.6, 33], [0, 1]))}} />
    </AbsoluteFill>
  );
};

export const SlothThumb: React.FC = () => {
  BOIL = 0;
  const t = 27.9;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={t} pf={Math.round(t * 30)} thumb />
      <div style={{position: 'absolute', left: 40, right: 40, top: 220, textAlign: 'center', transform: 'rotate(-3deg)'}}>
        <span style={{background: C.mustard, padding: '14px 30px', fontFamily: F, fontWeight: 800, fontSize: 150, color: C.charcoal, lineHeight: 1.15, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>40 MINUTES?!</span>
      </div>
      <div style={{position: 'absolute', left: 40, right: 40, top: 1480, textAlign: 'center', transform: 'rotate(2deg)'}}>
        <span style={{background: '#FBF7EE', padding: '12px 26px', fontFamily: F, fontWeight: 800, fontSize: 80, color: C.charcoal}}>no breath 💦🦥</span>
      </div>
      <PaperTexture opacity={0.32} />
      <Finish />
    </AbsoluteFill>
  );
};
