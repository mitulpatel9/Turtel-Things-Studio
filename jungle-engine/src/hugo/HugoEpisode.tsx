// Sat 19 Dec main episode (5:00, 1920x1080): "New Friend: Hugo the Hippo".
// Callback to Lost Waterfall: everyone keeps mistaking gentle giant Hugo for a mossy rock, until his heavy riverbed-walking saves the river crossing!
// Verified facts (Encyclopaedia Britannica; San Diego Zoo Wildlife Alliance): hippos don't swim (too dense — they walk/bounce on the riverbed) and hold their breath up to ~5 minutes.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Leo} from '../cast/Leo';
import {Coco} from '../cast/Coco';
import {Hugo, HugoFront} from '../cast/Hugo';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops, wobble, settle, earLagFrom} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Rot, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {DayBG, Ground, GG, Garden, SnoozeTree, SN, TRX, setBoil as setAntBoil} from '../ants/AntEpisode';
import {Bunting, RiverPlace, WaterFront, RW, setBoil as setTwoBoil} from '../twoday/TwoDay';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setAntBoil(b); setTwoBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
type Cam = {cx: number; cy: number; z: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);
const Big: React.FC<{c: string}> = ({c}) => <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: c}} />;

// ======================= PROPS & PLACES =======================
const PicnicBlanket: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <path d="M -210 0 L -150 -48 L 150 -48 L 210 0 Z" fill="#E86A5A" stroke={C.charcoal} strokeWidth={3} />
      <path d="M -175 -24 L 175 -24 M -90 -48 L -115 0 M 0 -48 L 0 0 M 90 -48 L 115 0" stroke="#FBF7EE" strokeWidth={8} opacity={0.85} />
    </g>
  </Svg>
);

const MossRock: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pb_()}>
      <ellipse cx={0} cy={6} rx={170} ry={16} fill="rgba(40,25,10,0.2)" />
      <path d="M -165 0 Q -155 -118 -20 -132 Q 130 -140 168 0 Z" fill="#858898" />
      <ellipse cx={-48} cy={-95} rx={64} ry={22} fill="#6F9A64" opacity={0.88} />
      <ellipse cx={58} cy={-80} rx={44} ry={16} fill="#7FB069" opacity={0.88} />
    </g>
  </Svg>
);

const FruitPlatter: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter={pf_()}>
      <ellipse cx={0} cy={0} rx={72} ry={16} fill="#C9A070" stroke={C.charcoal} strokeWidth={3} />
      <circle cx={-26} cy={-18} r={18} fill={C.brick} stroke={C.charcoal} strokeWidth={2.5} />
      <circle cx={22} cy={-16} r={16} fill="#E8862F" stroke={C.charcoal} strokeWidth={2.5} />
      <path d="M -18 -28 Q 4 -62 36 -26 Q 4 -36 -18 -28 Z" fill={C.mustard} stroke={C.charcoal} strokeWidth={2.5} />
    </g>
  </Svg>
);

const NotARockSign: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <path d="M 0 0 L 0 -135" stroke="#6A4A30" strokeWidth={12} strokeLinecap="round" />
      <rect x={-110} y={-205} width={220} height={74} rx={10} fill={C.mustard} stroke={C.charcoal} strokeWidth={4} transform="rotate(-4 0 -170)" />
      <text x={0} y={-158} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={32} fill={C.charcoal} transform="rotate(-4 0 -170)">NOT A ROCK!</text>
    </g>
  </Svg>
);

const FlowerCrown: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter={pf_()}>
      {[-34, 0, 34].map((ox, i) => (
        <g key={i} transform={`translate(${ox} ${(i % 2) * -8})`}>
          {[0, 1, 2, 3, 4].map((p) => (
            <circle key={p} cx={Math.cos(p * 1.25) * 14} cy={Math.sin(p * 1.25) * 14} r={9} fill={['#E86A7A', '#F2CB3A', '#F7A6B8'][i]} stroke={C.charcoal} strokeWidth={1.5} />
          ))}
          <circle cx={0} cy={0} r={7} fill={C.mustard} />
        </g>
      ))}
    </g>
  </Svg>
);

const TrueStamp: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 || k >= 1 ? null : (
  <div style={{position: 'absolute', left: x - 140, top: y - 40, width: 280, textAlign: 'center', transform: `scale(${0.6 + 0.4 * Math.min(1, k * 6)}) rotate(-6deg)`, opacity: k > 0.85 ? (1 - k) / 0.15 : 1}}>
    <span style={{display: 'inline-block', border: '5px solid #3F7D5A', color: '#3F7D5A', background: 'rgba(251,247,238,0.92)', borderRadius: 12, padding: '6px 16px', fontFamily: F, fontWeight: 800, fontSize: 34}}>✔ TRUE FACT</span>
  </div>
);

const Banner: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
  <Svg>
    <g transform={`translate(${x} ${y})`} filter={pf_()}>
      <path d="M -320 -180 L -320 0 M 320 -180 L 320 0" stroke="#6A4A30" strokeWidth={14} strokeLinecap="round" />
      <rect x={-335} y={-230} width={670} height={82} rx={12} fill={C.mustard} stroke={C.charcoal} strokeWidth={4} />
      <text x={0} y={-176} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.charcoal}>{text}</text>
    </g>
  </Svg>
);

// River crossing without stepping stones (washed out), sunset tint option
const WideRiver: React.FC<{t: number; cam: Cam; shake?: number; sunset?: number; logDrift?: number; children: React.ReactNode; front?: React.ReactNode}> = ({t, cam, shake = 0, sunset = 0, logDrift = 0, children, front}) => (
  <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Big c="#F3E9D2" />
    <DayBG />
    <Ground y={GG} />
    <Svg>
      <rect x={600} y={RW - 40} width={960} height={2000} fill="#3E76A1" />
      <path d={`M 600 ${RW - 40} C 620 ${RW + 40}, 580 ${RW + 200}, 540 1400 L -2000 1400 L -2000 ${RW - 40} Z`} fill="#6E9E5A" />
      <path d={`M 1560 ${RW - 40} C 1540 ${RW + 40}, 1580 ${RW + 200}, 1620 1400 L 4000 1400 L 4000 ${RW - 40} Z`} fill="#6E9E5A" />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${640 + ((i * 89 + t * 140) % 860)} ${RW + 4 + (i % 4) * 32} q 22 -10 46 0`} stroke="#B8DCEB" strokeWidth={4.5} fill="none" strokeLinecap="round" />)}
      {logDrift > 0 && logDrift < 1 && (
        <g transform={`translate(${lerp(980, 1480, logDrift)} ${RW - 18 + Math.sin(t * 7) * 6}) rotate(${lerp(0, 26, logDrift)})`} filter={pf_()}>
          <rect x={-160} y={-24} width={320} height={46} rx={18} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} />
        </g>
      )}
    </Svg>
    {children}
    {front}
    {sunset > 0 && <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, rgba(215,95,55,0.26) 0%, rgba(240,150,60,0.18) 55%, rgba(55,40,90,0.22) 100%)', opacity: sunset, pointerEvents: 'none'}} />}
  </Camera>
);

// ======================= SCENES =======================
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const j1 = jump(lt, {t0: 0.4, dur: 0.9, from: [320, GG], to: [940, GG - 180], h: 190});
  const j2 = jump(lt, {t0: 6.7, dur: 0.75, from: [940, GG - 180], to: [420, GG], h: 270});
  const zx = lt < 1.3 ? j1.x : lt < 6.7 ? 940 : j2.x;
  const zy = lt < 1.3 ? j1.y : lt < 6.7 ? GG - 180 : j2.y;
  const rockShock = lt >= 4.4;
  const cam = shotAt([
    {from: 0, cx: 700, cy: 700, z: 1.25},
    {from: 1.2, cx: 940, cy: GG - 240, z: 2.3, push: 0.04},
    {from: 4.1, cx: 1090, cy: GG - 110, z: 3.1, push: 0.06},
    {from: 5.0, cx: 1090, cy: GG - 110, z: 3.4},
    {from: 6.6, cx: 800, cy: 740, z: 1.45, push: 0.05},
    {from: 7.4, cx: 420, cy: GG - 110, z: 3.0, push: 0.06},
  ], lt);
  return (
    <RiverPlace t={t} cam={cam} shake={at(lt, 6.6, 7.1) ? Math.sin(t * 90) * 9 : 0}>
      <Hugo x={960} y={GG} scale={0.9} flip rock mood={rockShock ? 'shock' : 'happy'} blink={!rockShock} mouth={mouthOf('hugo', t, pf)} inhale={at(lt, 6.1, 6.6) ? (lt - 6.1) / 0.5 : 0} lookY={-1} />
      <Squash x={zx} y={zy} amount={lt < 1.3 ? j1.squash : lt >= 6.7 ? j2.squash : 0}>
        <Zip x={zx} y={zy} scale={0.56} t={tc} earLag={earLagFrom(lt < 1.3 ? j1.vy : j2.vy)} mouth={mouthOf('zip', t, pf)} brow={lt > 6.6 ? 'worried' : 'happy'} shock={lt > 6.6 ? 1 : 0} look={lt > 6.8 ? 1 : 0} autoBlink />
      </Squash>
      {lt > 7.3 && <Stars x={420} y={GG - 220} t={t} />}
      {at(lt, 6.6, 7.4) && <Puff x={920} y={GG - 140} k={(lt - 6.6) / 0.8} />}
    </RiverPlace>
  );
};

const Meet: React.FC<P> = ({t, lt, tc, pf}) => {
  const stoodUp = lt >= 4.4;
  const tx = lt < 2.2 ? lerp(200, 420, lt / 2.2) : 420;
  const cam = shotAt([
    {from: 0, cx: 680, cy: 760, z: 1.5},
    {from: 1.6, cx: 430, cy: GG - 130, z: 2.8, push: 0.04},
    {from: 4.8, cx: 1080, cy: GG - 140, z: 2.6, push: 0.04},
    {from: 7.6, cx: 700, cy: GG - 120, z: 2.9, push: 0.05},
    {from: 11.2, cx: 1080, cy: GG - 150, z: 2.7},
    {from: 14.2, cx: 780, cy: 760, z: 1.45},
    {from: 15.6, cx: 430, cy: GG - 130, z: 2.8, push: 0.04},
    {from: 19.5, cx: 1420, cy: GG - 230, z: 2.8, push: 0.05},
    {from: 23.2, cx: 1080, cy: GG - 160, z: 2.8, push: 0.05},
    {from: 26.2, cx: 900, cy: 730, z: 1.3},
  ], lt);
  return (
    <RiverPlace t={t} cam={cam}>
      <TurtelFront x={tx} y={GG} scale={0.62} t={tc} walking={lt < 2.2} viseme={visemeAt(words, 'turtel', t)} brow={lt < 5 ? 'up' : 'happy'} gesture={gest(at(lt, 15.6, 18.6), 'wave')} look={1} autoBlink />
      <Zip x={700} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={at(lt, 7.6, 10.6) ? 'up' : 'happy'} shock={at(lt, 7.6, 10.2) ? 1 : 0} look={1} gesture={gest(at(lt, 7.8, 10.4), 'point')} autoBlink />
      {at(lt, 19.4, 22.8) || stoodUp ? (
        <HugoFront x={1080} y={GG} scale={0.82} t={tc} moss={!stoodUp} viseme={visemeAt(words, 'hugo', t)} mood={at(lt, 11.2, 15.2) ? 'shy' : 'happy'} gesture={gest(at(lt, 5.2, 7.4), 'wave') ?? gest(at(lt, 23.4, 26), 'thumbsUp')} look={-1} autoBlink />
      ) : (
        <Hugo x={1080} y={GG} scale={0.82} flip rock t={tc} mood="shy" mouth={mouthOf('hugo', t, pf)} look={-1} autoBlink />
      )}
      <Pip x={1420} y={GG - 230 + Math.sin(t * 4) * 8} scale={0.44} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={at(lt, 19.6, 22.2) ? 'angry' : 'happy'} gesture={gest(at(lt, 19.6, 22.2), 'point')} autoBlink />
    </RiverPlace>
  );
};

const PicnicSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const stoodUp = lt >= 21.8;
  const mangoIn = lt < 5.0 ? jump(lt, {t0: 3.4, dur: 1.0, from: [2100, GG], to: [1480, GG], h: 140}) : null;
  const mx = mangoIn ? mangoIn.x : 1480;
  const my = mangoIn ? mangoIn.y : GG;
  const platterDrop = lt >= 22.0;
  const px = platterDrop ? 1320 : lt >= 7.8 ? 1130 : mx - 60;
  const py = platterDrop ? lerp(GG - 156, GG - 18, iv(lt, [22.0, 22.5], [0, 1])) : lt >= 7.8 ? GG - 156 : my - 130;
  const cam = shotAt([
    {from: 0, cx: 900, cy: 720, z: 1.25},
    {from: 1.0, cx: 480, cy: GG - 150, z: 2.3, push: 0.04},
    {from: 4.8, cx: 1380, cy: GG - 140, z: 2.2, push: 0.04},
    {from: 9.2, cx: 1320, cy: GG - 165, z: 2.1, push: 0.05},
    {from: 13.8, cx: 1480, cy: GG - 130, z: 2.7},
    {from: 17.6, cx: 1120, cy: GG - 110, z: 3.0, push: 0.05},
    {from: 21.8, cx: 1320, cy: GG - 150, z: 2.1, push: 0.08},
    {from: 22.8, cx: 1480, cy: GG - 140, z: 3.0},
    {from: 24.4, cx: 1480, cy: GG - 140, z: 3.1}, // comedy hold!
    {from: 26.6, cx: 1120, cy: GG - 160, z: 2.7, push: 0.04},
    {from: 30.4, cx: 780, cy: GG - 130, z: 2.8},
    {from: 33.4, cx: 1050, cy: 730, z: 1.3},
  ], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 22.2, 22.6) ? Math.sin(t * 90) * 7 : 0}>
      <SnoozeTree x={TRX + 160} t={t} tc={tc} dens={0.35} />
      <PicnicBlanket x={820} y={GG + 10} s={1.15} />
      <Ellie x={430} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(at(lt, 1.0, 4.0), 'wave')} autoBlink />
      <TurtelFront x={780} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 30 ? 'angry' : 'happy'} gesture={gest(at(lt, 30.8, 33.4), 'facepalm')} autoBlink />
      <Hugo x={1120} y={GG} scale={0.84} flip rock={!stoodUp} blink={!stoodUp && lt < 17.5} t={tc} moss mood={stoodUp ? 'shy' : 'happy'} mouth={mouthOf('hugo', t, pf)} gesture={gest(at(lt, 26.8, 29), 'shrug')} autoBlink />
      <FruitPlatter x={px} y={py} rot={platterDrop ? 165 * iv(lt, [22.0, 22.5], [0, 1]) : 0} />
      <Mango x={mx} y={my} scale={0.64} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 22.2 ? 'angry' : 'happy'} shock={at(lt, 22.2, 24.8) ? 1 : 0} gesture={gest(at(lt, 5.2, 7.6), 'thumbsUp')} autoBlink />
      <Pip x={1440} y={GG - 260 + Math.sin(t * 4) * 6} scale={0.44} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={at(lt, 9.4, 13) ? 'worried' : 'happy'} autoBlink />
      {lt > 22.5 && lt < 26.0 && <Stars x={1480} y={GG - 200} t={t} />}
    </Garden>
  );
};

const ChaseSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const zHops = at(lt, 5.0, 9.0) ? hops(lt, {speed: 3.2, h: 75}) : {y: 0, squash: 0, vy: 0};
  const zx = at(lt, 5.0, 9.0) ? 740 + Math.sin(lt * 5) * 140 : 740;
  const hj = jump(lt, {t0: 12.6, dur: 1.0, from: [1120, GG], to: [1160, GG], h: 170, antic: 0.45});
  const cam = shotAt([
    {from: 0, cx: 900, cy: 720, z: 1.25},
    {from: 0.8, cx: 740, cy: GG - 130, z: 2.8, push: 0.04},
    {from: 4.8, cx: 800, cy: GG - 150, z: 2.1},
    {from: 9.8, cx: 1120, cy: GG - 160, z: 2.5, push: 0.05},
    {from: 13.6, cx: 1160, cy: 700, z: 1.4, push: 0.09},
    {from: 15.2, cx: 1480, cy: GG - 240, z: 2.9},
    {from: 18.8, cx: SN.x + 20, cy: SN.y - 20, z: 2.6, push: 0.04},
    {from: 21.0, cx: SN.x + 20, cy: SN.y - 20, z: 2.7},
    {from: 24.0, cx: 740, cy: GG - 130, z: 2.8},
    {from: 26.2, cx: 1000, cy: 720, z: 1.3},
  ], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 13.6, 14.8) ? Math.sin(t * 95) * 14 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} awake={lt > 18 ? 1 : 0} mouth={mouthOf('snooze', t, pf)} brow={lt > 18 ? 'worried' : undefined} />
      <TurtelFront x={420} y={GG} scale={0.62} t={tc} brow={lt > 13.6 ? 'up' : 'happy'} shock={at(lt, 13.6, 15.6) ? 0.8 : 0} autoBlink />
      <Squash x={zx} y={GG + zHops.y} amount={zHops.squash}>
        <Zip x={zx} y={GG + zHops.y} scale={0.56} t={tc} earLag={earLagFrom(zHops.vy)} mouth={mouthOf('zip', t, pf)} brow={lt > 23.5 ? 'worried' : 'happy'} shock={at(lt, 13.6, 15.5) ? 1 : 0} autoBlink />
      </Squash>
      <Squash x={hj.x} y={hj.y} amount={hj.squash}>
        <Hugo x={hj.x} y={hj.y} scale={0.84} t={tc} mouth={mouthOf('hugo', t, pf)} mood={at(lt, 13.6, 16) ? 'shock' : 'happy'} autoBlink />
      </Squash>
      <Pip x={1480} y={GG - 250 + Math.sin(t * 4) * 8} scale={0.44} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 14 ? 'worried' : 'happy'} autoBlink />
      {at(lt, 13.6, 14.6) && <Puff x={1160} y={GG} k={(lt - 13.6) / 1.0} />}
      {at(lt, 13.6, 14.5) && <Bang x={1160} y={GG - 140} k={(lt - 13.6) / 0.9} text="BOOM!" />}
    </Garden>
  );
};

const MakeoverSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const leoJump = lt >= 26.8 ? jump(lt, {t0: 26.8, dur: 0.7, from: [1420, GG], to: [1840, GG], h: 240}) : null;
  const lx = lt < 17.5 ? 2150 : lt < 19.5 ? lerp(2150, 1420, (lt - 17.5) / 2.0) : leoJump ? leoJump.x : 1420;
  const ly = leoJump ? leoJump.y : GG;
  const cam = shotAt([
    {from: 0, cx: 950, cy: 720, z: 1.25},
    {from: 1.0, cx: 740, cy: GG - 240, z: 2.9, push: 0.04},
    {from: 4.8, cx: 1520, cy: GG - 130, z: 2.7, push: 0.05},
    {from: 9.8, cx: 1080, cy: GG - 180, z: 2.5, push: 0.04},
    {from: 13.8, cx: 420, cy: GG - 130, z: 2.8},
    {from: 18.0, cx: 1380, cy: GG - 150, z: 2.1, push: 0.04},
    {from: 22.4, cx: 1260, cy: GG - 150, z: 2.5},
    {from: 24.2, cx: 1080, cy: GG - 160, z: 2.7, push: 0.05},
    {from: 26.8, cx: 1500, cy: GG - 180, z: 2.1, push: 0.08},
    {from: 28.0, cx: 1740, cy: GG - 150, z: 2.3},
    {from: 30.4, cx: 1740, cy: GG - 150, z: 2.4}, // comedy hold!
    {from: 32.0, cx: 1560, cy: GG - 130, z: 2.6, push: 0.05},
  ], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 26.8, 27.3) ? Math.sin(t * 90) * 8 : 0}>
      <TurtelFront x={420} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 14, 16), 'thumbsUp')} autoBlink />
      <Pip x={740} y={GG - 250 + Math.sin(t * 4) * 8} scale={0.44} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 1, 3.6), 'point')} autoBlink />
      {lt >= 5.0 && <NotARockSign x={880} y={GG} />}
      <HugoFront x={1080} y={GG} scale={0.82} t={tc} moss viseme={visemeAt(words, 'hugo', t)} mood={at(lt, 10, 14) ? 'happy' : 'shy'} gesture={gest(at(lt, 10.2, 12.2), 'wave')} autoBlink />
      {lt >= 2.2 && <FlowerCrown x={1080} y={GG - 308} />}
      <Mango x={1560} y={GG} scale={0.62} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 32 ? 'worried' : 'happy'} gesture={gest(at(lt, 32.2, 35), 'shrug')} autoBlink />
      <Squash x={lx} y={ly} amount={leoJump ? leoJump.squash : 0}>
        <Leo x={lx} y={ly - (lt >= 17.5 && lt < 19.5 ? Math.abs(Math.sin(t * 8)) * 14 : 0)} scale={0.62} flip t={tc} mouth={mouthOf('leo', t, pf)} brow={lt >= 26.8 ? 'up' : 'happy'} shock={lt >= 26.8 ? 1 : 0} autoBlink />
      </Squash>
      {lt > 27 && lt < 30 && <Sweat x={1760} y={GG - 260} t={t} />}
    </Garden>
  );
};

const StormSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const drift = iv(lt, [4.5, 9.5], [0, 1]);
  const pipFly = lt >= 18.6 ? jump(lt, {t0: 18.6, dur: 1.6, from: [760, GG - 240], to: [1680, GG - 280], h: 160}) : null;
  const px = pipFly ? pipFly.x : lt > 20.2 ? 1680 : 760;
  const py = pipFly ? pipFly.y : lt > 20.2 ? GG - 280 : GG - 240;
  const cam = shotAt([
    {from: 0, cx: 880, cy: 720, z: 1.25},
    {from: 0.8, cx: 340, cy: GG - 130, z: 2.8, push: 0.04},
    {from: 5.8, cx: 1080, cy: 760, z: 1.6, push: 0.05},
    {from: 6.4, cx: 160, cy: GG - 160, z: 2.6},
    {from: 10.4, cx: 560, cy: GG - 130, z: 2.9, push: 0.05},
    {from: 14.2, cx: 1080, cy: GG - 140, z: 2.6, push: 0.06},
    {from: 18.4, cx: 1120, cy: 700, z: 1.35},
    {from: 21.0, cx: 1680, cy: GG - 280, z: 2.9},
    {from: 22.8, cx: 340, cy: GG - 130, z: 2.8, push: 0.05},
    {from: 26.8, cx: 920, cy: 730, z: 1.25},
  ], lt);
  return (
    <WideRiver t={t} cam={cam} sunset={0.45} logDrift={drift}>
      <Ellie x={120} y={GG} scale={0.48} t={tc} talking={talking('ellie', t)} brow="worried" gesture={gest(at(lt, 6.2, 8.8), 'point')} autoBlink />
      <TurtelFront x={340} y={GG} scale={0.58} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 6 ? 'worried' : 'happy'} look={1} autoBlink />
      <Zip x={540} y={GG} scale={0.54} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" shock={at(lt, 10.6, 13.0) ? 1 : 0} look={1} autoBlink />
      <Pip x={px} y={py + Math.sin(t * 4) * 8} scale={0.42} flip={lt > 21} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Hugo x={820} y={GG} scale={0.78} flip t={tc} mood="shy" look={1} autoBlink />
      <Mango x={1060} y={GG} scale={0.58} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="angry" shock={at(lt, 14.4, 17.6) ? 1 : 0} autoBlink />
    </WideRiver>
  );
};

const LowSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const zJump = jump(lt, {t0: 3.6, dur: 1.0, from: [470, GG], to: [1120, RW + 30], h: 240});
  const zBack = lt >= 7.6 ? jump(lt, {t0: 7.6, dur: 0.9, from: [1120, RW + 30], to: [470, GG], h: 220}) : null;
  const zx = lt < 3.6 ? 470 : lt < 4.6 ? zJump.x : lt < 7.6 ? 1120 : zBack ? zBack.x : 470;
  const zy = lt < 3.6 ? GG : lt < 4.6 ? zJump.y : lt < 7.6 ? RW + 30 : zBack ? zBack.y : GG;
  const cam = shotAt([
    {from: 0, cx: 470, cy: GG - 130, z: 2.7, push: 0.04},
    {from: 3.6, cx: 820, cy: 760, z: 1.5, push: 0.06},
    {from: 5.4, cx: 1120, cy: RW - 40, z: 2.9},
    {from: 9.6, cx: 100, cy: GG - 150, z: 2.5},
    {from: 13.8, cx: 830, cy: GG - 150, z: 2.7, push: 0.05},
    {from: 18.6, cx: 830, cy: GG - 150, z: 3.0, push: 0.04},
    {from: 21.4, cx: 830, cy: GG - 150, z: 3.0}, // sad comedy hold
    {from: 22.8, cx: 700, cy: 760, z: 1.35},
  ], lt);
  return (
    <WideRiver t={t} cam={cam} sunset={0.65} front={lt >= 4.6 && lt < 8.0 ? <WaterFront x0={600} x1={1560} t={t} /> : undefined}>
      <Ellie x={80} y={GG} scale={0.48} t={tc} talking={talking('ellie', t)} brow="sad" autoBlink />
      <TurtelFront x={270} y={GG} scale={0.58} t={tc} brow="sad" look={1} autoBlink />
      <Squash x={zx} y={zy} amount={lt < 4.6 ? zJump.squash : zBack ? zBack.squash : 0}>
        <Zip x={zx} y={zy} scale={0.54} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" shock={at(lt, 4.6, 8.6) ? 1 : 0} autoBlink />
      </Squash>
      {lt > 5.0 && <Sweat x={zx + 30} y={zy - 180} t={t} />}
      <Hugo x={880} y={GG} scale={0.78} flip t={tc} mood="sad" mouth={mouthOf('hugo', t, pf)} look={-1} autoBlink />
      <Mango x={1280} y={GG} scale={0.58} flip t={tc} brow="sad" autoBlink />
    </WideRiver>
  );
};

const FactSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 340, cy: GG - 130, z: 2.9, push: 0.05},
    {from: 4.4, cx: 780, cy: GG - 150, z: 2.8},
    {from: 8.0, cx: 340, cy: GG - 130, z: 3.0, push: 0.06},
    {from: 10.6, cx: 620, cy: 740, z: 1.7},
    {from: 13.2, cx: 1040, cy: GG - 240, z: 2.9, push: 0.05},
    {from: 17.6, cx: 340, cy: GG - 130, z: 3.0, push: 0.05},
    {from: 21.8, cx: 780, cy: GG - 150, z: 3.1, push: 0.06},
    {from: 24.0, cx: 780, cy: GG - 150, z: 3.2},
    {from: 24.8, cx: 720, cy: 740, z: 1.4},
  ], lt);
  return (
    <WideRiver t={t} cam={cam} sunset={0.45}>
      <TurtelFront x={340} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 7.5 ? 'happy' : 'up'} gesture={gest(at(lt, 0.8, 3.2) || at(lt, 8.2, 12), 'point') ?? gest(at(lt, 18, 21), 'thumbsUp')} look={1} autoBlink />
      <Zip x={540} y={GG} scale={0.54} t={tc} brow="up" look={1} autoBlink />
      <HugoFront x={780} y={GG} scale={0.8} t={tc} viseme={visemeAt(words, 'hugo', t)} mood={lt > 21 ? 'smug' : lt > 8 ? 'happy' : 'shy'} gesture={gest(at(lt, 4.6, 6.4), 'shrug') ?? gest(at(lt, 22.2, 25), 'thumbsUp')} autoBlink />
      <Pip x={1040} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <TrueStamp x={340} y={GG - 280} k={(lt - 9.0) / 3.2} />
      <TrueStamp x={340} y={GG - 280} k={(lt - 18.2) / 3.2} />
    </WideRiver>
  );
};

const FerrySc: React.FC<P> = ({t, lt, tc, pf}) => {
  // Hugo walks across riverbed from x=640 to x=1560 (lt 2.0 -> 34.0) carrying Turtel, Zip, Mango, Pip!
  const k = iv(lt, [2.0, 34.0], [0, 1]);
  const hx = lerp(640, 1540, k);
  const stompY = k > 0 && k < 1 ? Math.abs(Math.sin(t * 4.5)) * 12 : 0;
  const ex = lerp(340, 1340, iv(lt, [14.0, 36.0], [0, 1]));
  const hugoY = RW + 70 - stompY;
  const sink = k > 0 && k < 0.96 ? 0.22 : 0;
  const riderY = hugoY + sink * 105 - 152;
  const cam = shotAt([
    {from: 0, cx: 700, cy: 760, z: 1.4},
    {from: 1.2, cx: hx, cy: RW - 60, z: 2.5, push: 0.04},
    {from: 5.6, cx: hx - 20, cy: RW - 130, z: 2.5, push: 0.04},
    {from: 10.8, cx: hx - 90, cy: RW - 125, z: 2.6},
    {from: 16.0, cx: ex, cy: RW - 40, z: 2.2, push: 0.04},
    {from: 21.4, cx: hx + 60, cy: RW - 170, z: 2.6, push: 0.05},
    {from: 26.8, cx: 1840, cy: GG - 130, z: 2.7, push: 0.05},
    {from: 30.2, cx: 1320, cy: 760, z: 1.45},
    {from: 32.2, cx: 1540, cy: GG - 160, z: 2.5, push: 0.04},
    {from: 36.8, cx: 1480, cy: 740, z: 1.35},
    {from: 39.4, cx: 1540, cy: GG - 160, z: 2.0, push: 0.04},
  ], lt);
  return (
    <WideRiver t={t} cam={cam} sunset={0.25} front={<WaterFront x0={600} x1={1560} t={t} />}>
      <Ellie x={ex} y={RW + 60 - (lt > 14 && lt < 36 ? Math.abs(Math.sin(t * 5)) * 12 : 0)} scale={0.48} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
      <Hugo x={hx} y={hugoY} scale={0.84} walking={k > 0 && k < 1} swim={sink} t={tc} moss mood="happy" mouth={mouthOf('hugo', t, pf)} autoBlink />
      <Zip x={hx - 15} y={riderY} scale={0.46} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture="wave" autoBlink />
      <Mango x={hx - 115} y={riderY + 4} scale={0.48} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink />
      <TurtelFront x={hx + 65} y={riderY + 6} scale={0.4} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture="wave" autoBlink />
      <Pip x={hx + 120} y={riderY - 100 + Math.sin(t * 4) * 5} scale={0.38} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Coco x={1840} y={GG} scale={0.54} flip t={tc} mouth={mouthOf('coco', t, pf)} mood="shock" look={-1} autoBlink />
    </WideRiver>
  );
};

const ButtonSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const hugoBlink = lt >= 13.2;
  const cam = shotAt([
    {from: 0, cx: 900, cy: 680, z: 1.25},
    {from: 0.8, cx: 420, cy: GG - 130, z: 2.8, push: 0.04},
    {from: 4.6, cx: 660, cy: GG - 130, z: 2.8, push: 0.05},
    {from: 8.8, cx: 1200, cy: GG - 180, z: 2.0},
    {from: 11.4, cx: 1180, cy: GG - 100, z: 3.1}, // hold looking at the 3 rocks
    {from: 13.8, cx: 1180, cy: GG - 100, z: 3.4, push: 0.05},
    {from: 17.2, cx: 1620, cy: GG - 130, z: 2.8, push: 0.05},
    {from: 19.0, cx: 1050, cy: 700, z: 1.25},
  ], lt);
  return (
    <Garden t={t} cam={cam}>
      <Banner x={960} y={GG - 260} text="WELCOME HUGO!" />
      <Bunting x0={300} x1={1700} y={420} t={t} />
      <TurtelFront x={420} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 0.8, 3.2), 'wave')} autoBlink />
      <Zip x={660} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 4.6 ? 'up' : 'happy'} gesture={gest(at(lt, 4.8, 7.0), 'shrug')} autoBlink />
      <MossRock x={880} y={GG} s={0.78} />
      <Hugo x={1180} y={GG} scale={0.8} flip rock blink={!hugoBlink} mood={hugoBlink ? 'shy' : 'happy'} mouth={mouthOf('hugo', t, pf)} look={-1} />
      <MossRock x={1480} y={GG} s={0.76} />
      <Pip x={1220} y={GG - 250 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Mango x={1650} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 17.4, 20), 'facepalm')} autoBlink />
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Decorating the Jungle Christmas Tree 🎄" />;
const SCENES: Record<string, React.FC<P>> = {
  cold: Cold, intro: IntroScene, meet: Meet, picnic: PicnicSc, chase: ChaseSc,
  makeover: MakeoverSc, storm: StormSc, low: LowSc, fact: FactSc, ferry: FerrySc,
  button: ButtonSc, end: EndScene,
};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 60}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const HugoEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 && sc.id !== 'end' ? iv(lt, [0, 0.22], [0.32, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Audio src={staticFile('hugo/mix.wav')} />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && lt < 2.4 && <Tag text="That's NOT a rock… 🦛" lt={lt} t0={0.05} />}
      {sc.id === 'button' && lt > 16.5 && <Tag text="Classic Hugo 😂" lt={lt} t0={16.5} size={56} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const HugoEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <RiverPlace t={t} cam={{cx: 980, cy: GG - 170, z: 2.05}}>
        <TurtelFront x={615} y={GG} scale={0.66} t={t} brow="up" shock={1} look={1} gesture="point" />
        <Hugo x={1115} y={GG} scale={1.0} flip rock mood="shock" mouth={0.5} lookY={-1} />
        <Zip x={1065} y={GG - 195} scale={0.62} t={t} brow="worried" shock={1} lookY={1} />
      </RiverPlace>
      <div style={{position: 'absolute', left: 55, top: 45}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 112, padding: '6px 38px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>NOT A ROCK?!</span>
      </div>
      <div style={{position: 'absolute', right: 60, bottom: 55}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 66, padding: '6px 30px', transform: 'rotate(2deg)'}}>NEW FRIEND 🦛</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
