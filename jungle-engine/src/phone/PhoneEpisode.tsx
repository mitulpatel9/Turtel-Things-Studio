// Mon 7 Dec main episode (5:00, 1920x1080): "Pip Gets Her First Phone". Pairs with the Short "Jungle Animals as Phone Notifications".
// Places: forest path, hatch-day garden, the race track, the pond, sunset hill, firefly evening + intro/end screen.
// Fact (2 sources): some parrots copy sounds like phone ringtones (Scientific Reports 2022 survey of parrot vocal mimicry; NPR 8 Dec 2022).
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Bunting, Present, Table, RiverPlace, WaterFront, RW, setBoil as setTwoBoil} from '../twoday/TwoDay';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setTwoBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= THE PHONE =======================
export type Screen = 'cam' | 'feed' | 'low' | 'dead' | 'ring' | 'heart';
export const PhoneG: React.FC<{x: number; y: number; w?: number; rot?: number; screen?: Screen; t: number}> = ({x, y, w = 34, rot = 0, screen = 'feed', t}) => {
  const h = w * 1.75;
  const sc = screen === 'dead' ? '#1E2430' : screen === 'cam' ? '#9CC3D5' : screen === 'ring' ? '#9BC48A' : '#F3E9D2';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} rx={w * 0.22} fill="#2B2B2B" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill={sc} />
      {screen === 'feed' && [0, 1, 2].map((i) => <rect key={i} x={-w / 2 + w * 0.12} y={-h / 2 + h * (0.12 + i * 0.28) - ((t * 20) % (h * 0.28))} width={w * 0.76} height={h * 0.2} rx={3} fill={[C.brick, '#9BC48A', C.mustard][i]} opacity={0.85} />)}
      {screen === 'cam' && <circle cx={0} cy={0} r={w * 0.22} fill="none" stroke="#FBF7EE" strokeWidth={w * 0.06} />}
      {screen === 'low' && <><rect x={-w * 0.25} y={-h * 0.08} width={w * 0.5} height={h * 0.16} rx={2} fill="none" stroke={C.brick} strokeWidth={w * 0.05} /><rect x={-w * 0.22} y={-h * 0.05} width={w * 0.06} height={h * 0.1} fill={C.brick} /></>}
      {screen === 'ring' && <circle cx={0} cy={0} r={w * 0.2 + Math.abs(Math.sin(t * 10)) * w * 0.08} fill="#FBF7EE" />}
      {screen === 'heart' && <path d={`M 0 ${h * 0.1} C ${-w * 0.5} ${-h * 0.1}, ${-w * 0.1} ${-h * 0.3}, 0 ${-h * 0.1} C ${w * 0.1} ${-h * 0.3}, ${w * 0.5} ${-h * 0.1}, 0 ${h * 0.1} Z`} fill={C.brick} />}
      <rect x={-w * 0.18} y={-h / 2 + 2} width={w * 0.36} height={3} rx={1.5} fill="#2B2B2B" />
    </g>
  );
};
export const Phone: React.FC<{x: number; y: number; w?: number; rot?: number; screen?: Screen; t: number; glow?: number}> = ({glow = 0, ...p}) => (
  <Svg>
    {glow > 0 && <ellipse cx={p.x} cy={p.y} rx={(p.w ?? 34) * 2.2} ry={(p.w ?? 34) * 2.6} fill={`rgba(190,230,255,${0.28 * glow})`} />}
    <g filter={pf_()}><PhoneG {...p} /></g>
  </Svg>
);
// Pip + her phone. mode: 'down' = looking at it, 'selfie' = raised, 'none'
const PipPhone: React.FC<{x: number; y: number; s?: number; flip?: boolean; t: number; tc: number; pf: number; mode?: 'down' | 'selfie' | 'none'; screen?: Screen; flap?: number; brow?: any; shock?: number; look?: number; glow?: number; gesture?: any}> = ({x, y, s = 0.44, flip, t, pf, mode = 'down', screen = 'feed', flap = 0, brow, look, glow = 0.6, gesture}) => {
  const d = flip ? -1 : 1;
  const ph = mode === 'selfie' ? {x: x + d * 100 * s, y: y - 150 * s, rot: d * -8} : {x: x + d * 120 * s, y: y - 110 * s, rot: d * -25};
  return (
    <>
      <Pip x={x} y={y} scale={s} flip={flip} t={t} flap={flap} mouth={mouthOf('pip', t, pf)} brow={brow} lookY={mode === 'down' ? 0.9 : 0} look={look ?? (mode === 'down' ? 0.6 : mode === 'selfie' ? 0.3 : 0)} gesture={gesture} autoBlink />
      {mode !== 'none' && <Phone x={ph.x} y={ph.y} w={70 * s} rot={ph.rot} screen={screen} t={t} glow={mode === 'down' ? glow : 0} />}
    </>
  );
};
// notification card floating in the world
const Note: React.FC<{x: number; y: number; k: number; text: string; s?: number}> = ({x, y, k, text, s = 1}) => k <= 0 ? null : (
  <div style={{position: 'absolute', left: x - 170 * s, top: y - 30 * s - (1 - Math.min(1, k * 3)) * 30, width: 340 * s, opacity: k > 0.85 ? (1 - k) / 0.15 : Math.min(1, k * 5), transform: `scale(${s})`, transformOrigin: 'center'}}>
    <div style={{background: '#FBF7EE', border: `3px solid ${C.charcoal}`, borderRadius: 14, padding: '6px 12px', fontFamily: F, fontWeight: 800, fontSize: 24, color: C.charcoal, boxShadow: '4px 4px 0 rgba(43,43,43,0.25)', textAlign: 'center'}}>{text}</div>
  </div>
);
const Flash: React.FC<{lt: number; at: number[]}> = ({lt, at: ts}) => {
  const k = ts.reduce((a, s) => (lt >= s && lt < s + 0.3 ? Math.max(a, 1 - (lt - s) / 0.3) : a), 0);
  return k > 0 ? <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: '#fff', opacity: 0.55 * k}} /> : null;
};
const Fireflies: React.FC<{x: number; y: number; t: number; n?: number; spread?: number}> = ({x, y, t, n = 14, spread = 1600}) => (
  <Svg>{Array.from({length: n}).map((_, i) => { const px = x + Math.sin(t * 0.6 + i * 2.3) * 120 + (i - n / 2) * spread / n, py = y + Math.cos(t * 0.8 + i * 1.7) * 90 + (i % 3) * 60; const a = 0.5 + 0.5 * Math.sin(t * 3 + i); return <g key={i}><circle cx={px} cy={py} r={18} fill={`rgba(255,240,140,${0.25 * a})`} /><circle cx={px} cy={py} r={6} fill="#FFF3A0" opacity={0.6 + 0.4 * a} /></g>; })}</Svg>
);
const Nest: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g filter={pf_()}><ellipse cx={x} cy={y - 20} rx={90} ry={34} fill="#A87A50" stroke={C.charcoal} strokeWidth={3} />{[-60, -30, 0, 30, 60].map((o, i) => <path key={i} d={`M ${x + o - 30} ${y - 30 + (i % 2) * 8} q 30 -14 60 0`} stroke="#8A6040" strokeWidth={4} fill="none" />)}<ellipse cx={x} cy={y - 44} rx={70} ry={14} fill="#6A4A30" /></g></Svg>
);
const Cable: React.FC<{x0: number; y0: number; x1: number; y1: number}> = ({x0, y0, x1, y1}) => <Svg><path d={`M ${x0} ${y0} C ${x0 + 60} ${y0 + 80}, ${x1 - 80} ${y1 + 60}, ${x1} ${y1}`} stroke="#3F7D5A" strokeWidth={6} fill="none" /></Svg>;

// ======================= SCENES =======================
// garden spots
const TX = 640, ZX = 860, TBL = 1080, MX = 1300, EX = 1540;
const PTB = GG - 136; // table top (Pip stands here)

// ---------- COLD: the phantom ringtone ----------
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 720, z: 1.2}, {from: 1.5, cx: 760, cy: 800, z: 2.6, push: 0.04}, {from: 3.8, cx: 1080, cy: 800, z: 2.6}, {from: 6.6, cx: 1280, cy: 760, z: 3.0, push: 0.06}, {from: 9.0, cx: 960, cy: 720, z: 1.3}], lt);
  const check = at(lt, 0.4, 6.8);
  return (
    <Floor t={t} cam={cam}>
      <TurtelFront x={520} y={FG} scale={0.6} t={tc} brow="up" look={check ? -0.6 : 0} lookY={check ? 0.8 : 0} autoBlink />
      <Zip x={760} y={FG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" shock={at(lt, 0.4, 2.4) ? 1 : 0} look={lt > 7 ? 1 : 0} lookY={check ? 0.6 : 0} autoBlink />
      <Mango x={1060} y={FG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" gesture={gest(at(lt, 4.0, 6.4), 'shrug')} look={lt > 7 ? 1 : 0} autoBlink />
      <Pip x={1280} y={FG} scale={0.46} flip t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 8.4, 9.8), 'wave')} autoBlink />
      {at(lt, 0, 1.6) && <Svg>{[0, 1, 2].map((i) => <text key={i} x={1300 + i * 40} y={FG - 220 - i * 20} fontFamily={F} fontWeight={800} fontSize={40} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={Math.abs(Math.sin(lt * 10 + i))}>♪</text>)}</Svg>}
    </Floor>
  );
};

// ---------- SETUP: hatch day gift ----------
const GardenParty: React.FC<{lt: number; t: number; tc: number; cam: any; eve?: number; shake?: number; children: React.ReactNode}> = ({t, tc, cam, eve = 0, shake = 0, children}) => (
  <Garden t={t} cam={cam} eve={eve} shake={shake}>
    <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
    <Bunting x0={280} x1={1500} y={400} t={t} />
    <Table x={TBL} y={GG} w={240} />
    {children}
  </Garden>
);
const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1060, cy: 640, z: 1.0}, {from: 0.6, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 3.0, cx: MX, cy: 790, z: 2.6}, {from: 5.4, cx: TBL, cy: 760, z: 3.0},
    {from: 6.6, cx: TBL, cy: 720, z: 3.4, push: 0.06}, {from: 10.6, cx: EX, cy: 760, z: 2.4}, {from: 14.0, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 18.6, cx: TBL, cy: 720, z: 3.0}, {from: 22.0, cx: 1060, cy: 640, z: 1.1}, {from: 24.8, cx: ZX, cy: 800, z: 2.8, push: 0.05}], lt);
  const open = iv(lt, [6.2, 6.6], [0, 1]);
  const hasPhone = lt > 6.6;
  const selfie = lt > 22.2;
  return (
    <GardenParty t={t} tc={tc} lt={lt} cam={cam}>
      {lt < 7.2 && <Present x={TBL + 30} y={PTB} s={0.6} open={open} />}
      {at(lt, 6.4, 7.6) && <Svg>{[0, 1, 2, 3, 4].map((i) => <text key={i} x={TBL - 120 + i * 60} y={PTB - 140 - ((lt - 6.4) * 120 + i * 13) % 80} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">✦</text>)}</Svg>}
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 0.6, 2.4), 'wave') ?? gest(at(lt, 14.2, 17), 'point')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 24 ? 'up' : 'happy'} gesture={gest(at(lt, 24.8, 26.4), 'facepalm')} autoBlink />
      <Mango x={MX} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 3.0, 5.0), 'point')} autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" earFlap={at(lt, 6.6, 8) ? 1 : 0} autoBlink />
      <PipPhone x={TBL - 40} y={PTB} t={t} tc={tc} pf={pf} mode={hasPhone ? (selfie ? 'selfie' : 'down') : 'none'} screen={selfie ? 'cam' : 'feed'} brow="happy" look={hasPhone ? undefined : 0.5} />
      {at(lt, 6.6, 8.6) && <Stars x={TBL - 40} y={PTB - 220} t={t} r={50} />}
      <Flash lt={lt} at={[22.6]} />
    </GardenParty>
  );
};

// ---------- ATTEMPT 1: SELFIES ----------
const SELF = [{at: 0.6, x: TX + 110, tgt: 'turtel'}, {at: 2.2, x: ZX + 110, tgt: 'zip'}, {at: 8.0, x: EX - 230, tgt: 'ellie'}, {at: 15.2, x: MX - 150, tgt: 'mango'}, {at: 23.0, x: TBL - 40, tgt: 'table'}];
const Selfie: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TX + 60, cy: 760, z: 2.2}, {from: 2.2, cx: ZX + 60, cy: 780, z: 2.6}, {from: 4.4, cx: ZX, cy: 790, z: 3.0, push: 0.05}, {from: 6.4, cx: 1060, cy: 640, z: 1.0},
    {from: 8.0, cx: EX - 120, cy: 740, z: 2.4}, {from: 10.6, cx: EX + 40, cy: 740, z: 2.8, push: 0.04}, {from: 15.2, cx: MX - 60, cy: 780, z: 2.6}, {from: 18.6, cx: MX, cy: 790, z: 3.0, push: 0.05},
    {from: 21.4, cx: 1060, cy: 640, z: 1.0}, {from: 23.0, cx: TBL, cy: 740, z: 3.0, push: 0.04}, {from: 27.0, cx: TX, cy: 790, z: 2.8, push: 0.05}, {from: 31.4, cx: 1060, cy: 700, z: 1.4}, {from: 33.6, cx: 1060, cy: 720, z: 1.8}], lt);
  const i = SELF.reduce((a, s, k) => (lt >= s.at ? k : a), 0);
  const prev = SELF[Math.max(0, i - 1)], cur = SELF[i];
  const fly = iv(lt, [cur.at, cur.at + 0.5], [0, 1]);
  const squeeze = iv(lt, [31.6, 32.4], [0, 1]);
  const px = lt > 31.4 ? lerp(TBL - 40, 1060, squeeze) : lerp(prev.x, cur.x, fly);
  const py = lt > 31.4 ? GG - 300 : cur.tgt === 'table' ? PTB : GG - 230 - Math.sin(fly * Math.PI) * 60;
  const clicks = [1.2, 2.4, 3.6, 8.8, 9.6, 16.4, 17.2, 22.0, 22.3, 22.6, 22.9, 32.4, 33.0];
  const sq = (x0: number, x1: number) => lerp(x0, x1, squeeze);
  const blinded = at(lt, 3.6, 8.0);
  return (
    <GardenParty t={t} tc={tc} lt={lt} cam={cam}>
      <TurtelFront x={sq(TX, 860)} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 26 && lt < 31 ? 'up' : 'happy'} smug={at(lt, 0.6, 2)} autoBlink />
      <Zip x={sq(ZX, 960)} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={blinded ? 'worried' : 'happy'} blink={blinded ? true : undefined} gesture={gest(at(lt, 4.2, 6.4), 'coverEyes')} autoBlink />
      <Mango x={sq(MX, 1160)} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={at(lt, 18.6, 21) ? 'up' : 'happy'} gesture={gest(at(lt, 15.6, 18.4), 'wave') ?? gest(at(lt, 18.6, 20.6), 'shrug')} autoBlink />
      <Ellie x={sq(EX, 1290)} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(at(lt, 8.6, 14.4), 'coverEyes')} autoBlink />
      <PipPhone x={px} y={py} flip={cur.tgt === 'mango' || cur.tgt === 'ellie'} t={t} tc={tc} pf={pf} mode="selfie" screen="cam" flap={cur.tgt !== 'table' || lt > 31.4 ? 1 : 0} brow="happy" />
      {at(lt, 23.0, 27) && <Note x={TBL - 40} y={PTB - 300} k={(lt - 23.0) / 4} text="📸 42 photos" />}
      {blinded && <Stars x={sq(ZX, 960) + 10} y={GG - 220} t={t} r={44} />}
      <Flash lt={lt} at={clicks} />
    </GardenParty>
  );
};

// ---------- ATTEMPT 2: NOTIFICATIONS ----------
const Notif: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TBL, cy: 740, z: 2.8, push: 0.04}, {from: 4.4, cx: MX - 80, cy: 780, z: 2.6, push: 0.04}, {from: 9.6, cx: TBL, cy: 700, z: 2.4}, {from: 12.0, cx: ZX, cy: 790, z: 2.8},
    {from: 14.0, cx: ZX + 60, cy: 790, z: 2.6, push: 0.05}, {from: 16.8, cx: 1060, cy: 640, z: 1.0}, {from: 18.4, cx: EX - 60, cy: 760, z: 2.4}, {from: 22.0, cx: TBL, cy: 740, z: 3.0, push: 0.04},
    {from: 25.4, cx: EX, cy: 800, z: 2.6, push: 0.06}, {from: 28.4, cx: TBL + 100, cy: 720, z: 1.8}, {from: 32.4, cx: TX, cy: 790, z: 2.6, push: 0.05}, {from: 34.4, cx: 1060, cy: 640, z: 1.0}], lt);
  const notes: [number, string][] = [[0.6, '❤️ Mango liked your photo'], [9.4, '❤️ Zip liked your photo'], [10.0, '❤️ Zip liked your photo'], [10.6, '❤️ Zip liked your photo x9'], [18.0, '💬 Ellie: wanna play tag?'], [28.6, '❤️ Ellie liked your photo']];
  const ex = EX;
  return (
    <GardenParty t={t} tc={tc} lt={lt} cam={cam}>
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 30 ? 'sad' : 'up'} look={0.8} gesture={gest(at(lt, 32.6, 34), 'shrug')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 9.4, 12) && Math.floor(lt * 4) % 2 === 0, 'thumbsUp')} autoBlink />
      <Mango x={MX} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 4 ? 'up' : 'happy'} gesture={gest(at(lt, 4.4, 7.4), 'wave')} autoBlink />
      <Ellie x={ex} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 25 ? 'up' : 'happy'} gesture={gest(at(lt, 25.4, 27.6), 'point')} autoBlink />
      <PipPhone x={TBL - 40} y={PTB} t={t} tc={tc} pf={pf} mode="down" screen="feed" brow="happy" look={at(lt, 28.4, 29.4) ? -0.5 : undefined} glow={0.8} />
      {notes.map(([s, txt], i) => at(lt, s, s + 3.2) && <Note key={i} x={TBL - 40 + (i % 2) * 60} y={PTB - 260 - (i % 3) * 60} k={(lt - s) / 3.2} text={txt} s={0.9} />)}
    </GardenParty>
  );
};

// ---------- ATTEMPT 3: THE RACE ----------
const TREE = 2150, START = 400;
const Race: React.FC<P> = ({t, lt, tc, pf}) => {
  const zx = lt < 8 ? START : lt < 13 ? lerp(START, TREE - 140, (lt - 8) / 5) : lt < 19.4 ? lerp(TREE - 140, START + 40, (lt - 13) / 6.4) : START + 40;
  const mx = lt < 8 ? START + 130 : lt < 15 ? lerp(START + 130, TREE - 200, (lt - 8) / 7) : lt < 21 ? lerp(TREE - 200, START + 150, (lt - 15) / 6) : START + 150;
  const cam = shotAt([{from: 0, cx: 500, cy: 720, z: 1.4}, {from: 0.6, cx: START, cy: 790, z: 2.6, push: 0.04}, {from: 3.6, cx: START + 130, cy: 790, z: 2.6}, {from: 6.6, cx: 160, cy: 790, z: 2.6, push: 0.05},
    {from: 8.0, cx: 900, cy: 720, z: 1.1, dx: 900}, {from: 12.0, cx: 0, cy: 790, z: 2.6}, {from: 14.6, cx: 820, cy: 760, z: 2.8, push: 0.04}, {from: 16.6, cx: 1200, cy: 720, z: 1.1, dx: -700},
    {from: 19.4, cx: 420, cy: 760, z: 1.8}, {from: 20.0, cx: START + 150, cy: 790, z: 2.6}, {from: 23.0, cx: START + 40, cy: 790, z: 2.8, push: 0.05}, {from: 26.0, cx: 820, cy: 760, z: 3.0, push: 0.07}], lt);
  const camF = lt >= 12.0 && lt < 14.6 ? {...cam, cx: zx + 40} : cam;
  const zr = at(lt, 8, 19.4), mr = at(lt, 8, 21);
  return (
    <Floor t={t} cam={camF}>
      <Svg><g filter={pf_()}><rect x={START - 220} y={FG - 4} width={440} height={10} fill="#FBF7EE" /><rect x={TREE - 20} y={FG - 260} width={14} height={260} fill="#FBF7EE" /><path d={`M ${TREE - 6} ${FG - 260} l 70 20 l -70 20 Z`} fill={C.brick} stroke={C.charcoal} strokeWidth={2} /></g></Svg>
      <TurtelFront x={160} y={FG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 6.8, 8.6), 'point')} autoBlink />
      <PipPhone x={820} y={FG} t={t} tc={tc} pf={pf} mode="down" screen="feed" brow="happy" glow={0.7} />
      <Mango x={mx} y={FG + (mr ? hops(lt, {speed: 3.4, h: 30}).y : 0)} scale={0.58} flip={lt > 15 && lt < 21} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 19 ? 'happy' : 'angry'} gesture={gest(at(lt, 20.2, 22), 'point')} autoBlink />
      <Zip x={zx} y={FG + (zr ? -Math.abs(Math.sin(lt * 9)) * 26 : 0)} scale={0.55} flip={lt > 13 && lt < 19.4} t={tc} running={zr} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 19.6, 21.6), 'thumbsUp') ?? gest(at(lt, 23, 25), 'point')} earLag={zr ? 30 : 0} autoBlink />
      {zr && <Speed x={zx} y={FG - 80} dir={lt > 13 ? -1 : 1} s={0.7} />}
      {at(lt, 19.4, 20.4) && <Bang x={START + 40} y={FG - 330} k={(lt - 19.4) / 1.0} text="WIN!" />}
    </Floor>
  );
};

// ---------- ATTEMPT 4: WALKING AND LOOKING ----------
const Walk: React.FC<P> = ({t, lt, tc, pf}) => {
  if (lt < 13) {
    const cam = shotAt([{from: 0, cx: 1000, cy: 800, z: 2.2}, {from: 3.2, cx: 1200, cy: 820, z: 2.8}, {from: 4.4, cx: 1180, cy: 800, z: 3.2, push: 0.05}, {from: 8.6, cx: 900, cy: 760, z: 1.6}, {from: 11.6, cx: 1140, cy: 800, z: 2.8, push: 0.05}], lt);
    const bonk = lt > 3.4;
    const px = lt < 3.4 ? lerp(950, 1230, lt / 3.4) : lt < 3.8 ? lerp(1230, 1140, (lt - 3.4) / 0.4) : 1140;
    return (
      <Floor t={t} cam={cam} shake={at(lt, 3.4, 3.8) ? Math.sin(t * 90) * 8 : 0}>
        <TurtelFront x={760} y={FG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" gesture={gest(at(lt, 8.8, 10.4), 'point')} autoBlink />
        <Zip x={600} y={FG} scale={0.55} t={tc} brow="up" autoBlink />
        <Squash x={px} y={FG} amount={at(lt, 3.4, 3.8) ? 0.4 : 0}><PipPhone x={px} y={FG} t={t} tc={tc} pf={pf} mode={at(lt, 3.6, 5.6) ? 'none' : 'down'} screen="feed" brow={bonk && lt < 8 ? 'worried' : 'happy'} glow={0.6} /></Squash>
        {at(lt, 3.4, 7) && <Stars x={px + 10} y={FG - 190} t={t} r={40} />}
        {at(lt, 0.4, 3.4) && <Note x={px} y={FG - 300} k={(lt - 0.4) / 3} text="💬 14 new messages" s={0.8} />}
      </Floor>
    );
  }
  if (lt < 24) {
    const l = lt - 13;
    const cam = shotAt([{from: 0, cx: 800, cy: 760, z: 1.4}, {from: 2.0, cx: 1000, cy: 880, z: 2.4}, {from: 4.0, cx: 560, cy: 790, z: 2.6}, {from: 7.4, cx: 1000, cy: 880, z: 2.8, push: 0.05}], l);
    const fly = l < 2.2 ? {x: lerp(500, 1000, l / 2.2), y: GG - 260 + Math.sin(l * 3) * 10} : l < 5.0 ? {x: 1000, y: RW + 60} : {x: 1080, y: RW - 14};
    return (
      <RiverPlace t={t} cam={cam} shake={at(l, 2.2, 2.6) ? Math.sin(t * 90) * 8 : 0} front={<>
        <WaterFront x0={620} x1={1620} t={t} />
        {at(l, 2.2, 3.0) && <Puff x={1000} y={RW} k={(l - 2.2) / 0.8} color="#9CC3D5" r={40} />}
        {at(l, 2.2, 3.2) && <Bang x={1000} y={RW - 260} k={(l - 2.2) / 1.0} text="SPLASH!" />}
      </>}>
        <Zip x={520} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" shock={at(l, 2.2, 3.4) ? 1 : 0} autoBlink />
        <TurtelFront x={360} y={GG} scale={0.6} t={tc} brow="worried" autoBlink />
        <PipPhone x={fly.x} y={fly.y} t={t} tc={tc} pf={pf} mode={l > 5 ? 'selfie' : 'down'} screen="feed" flap={l < 2.2 ? 1 : 0} brow={l > 5 ? 'happy' : 'worried'} glow={0.6} />
        {l > 5 && <Sweat x={1120} y={RW - 140} t={t} />}
      </RiverPlace>
    );
  }
  const l = lt - 24;
  const cam = shotAt([{from: 0, cx: 1000, cy: 780, z: 1.8}, {from: 1.2, cx: 1060, cy: 840, z: 2.8, push: 0.05}, {from: 4.8, cx: 960, cy: 860, z: 2.8}, {from: 8.2, cx: 1100, cy: 800, z: 2.6, push: 0.06}, {from: 10.4, cx: 1000, cy: 680, z: 1.3}], l);
  const px = l < 1.0 ? lerp(700, 1000, l) : l < 1.4 ? lerp(1000, 900, (l - 1.0) / 0.4) : 900;
  return (
    <Garden t={t} cam={cam} shake={at(l, 1.0, 1.4) ? Math.sin(t * 90) * 8 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Ellie x={1120} y={GG} scale={0.55} flip t={tc} talking={talking('ellie', t)} brow={l > 7 ? 'up' : 'worried'} look={-0.5} gesture={gest(at(l, 8.4, 10.4), 'point')} autoBlink />
      <Squash x={px} y={GG} amount={at(l, 1.0, 1.4) ? 0.4 : 0}><PipPhone x={px} y={GG} t={t} tc={tc} pf={pf} mode={l < 1.0 ? 'down' : 'none'} brow={l > 4 ? 'sad' : 'worried'} glow={0.6} /></Squash>
      {l > 1.0 && l < 8 && <Phone x={px + 60} y={GG - 20} w={30} rot={80} screen="feed" t={t} />}
      {at(l, 1.0, 4) && <Stars x={px + 10} y={GG - 190} t={t} r={40} />}
      {at(l, 1.0, 2.0) && <Bang x={1050} y={GG - 360} k={(l - 1.0) / 1.0} text="BONK!" />}
    </Garden>
  );
};

// ---------- LOW: sunset, battery dies ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1100, cy: 560, z: 1.0}, {from: 1.0, cx: TX, cy: 790, z: 2.6, push: 0.03}, {from: 4.4, cx: TBL, cy: 760, z: 2.6}, {from: 7.0, cx: TBL + 60, cy: 820, z: 3.6}, {from: 9.0, cx: TBL, cy: 740, z: 3.0, push: 0.06},
    {from: 12.4, cx: TBL + 60, cy: 820, z: 3.6}, {from: 14.4, cx: TBL, cy: 740, z: 3.2, push: 0.05}, {from: 19.2, cx: SN.x + 20, cy: 600, z: 2.6, push: 0.04}, {from: 25.0, cx: 1100, cy: 560, z: 1.0}], lt);
  const screen: Screen = lt < 8.8 ? 'cam' : lt < 12.6 ? 'low' : 'dead';
  return (
    <Garden t={t} cam={cam} eve={1}>
      <Svg><circle cx={1500} cy={720} r={150} fill="#F2B93B" opacity={0.9} /></Svg>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} mouth={mouthOf('snooze', t, pf)} awake={lt > 19 ? 0.5 : 0} />
      <Table x={TBL} y={GG} w={240} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" look={1} gesture={gest(at(lt, 1.2, 3.2), 'point')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} brow="happy" look={1} autoBlink />
      <Mango x={MX} y={GG} scale={0.6} t={tc} brow="happy" autoBlink />
      <PipPhone x={TBL - 40} y={PTB} t={t} tc={tc} pf={pf} mode={lt < 14 ? 'selfie' : 'down'} screen={screen} brow={lt > 9 ? 'sad' : 'happy'} glow={screen === 'dead' ? 0 : 0.8} />
      {at(lt, 9.0, 12.6) && <Note x={TBL - 40} y={PTB - 330} k={(lt - 9) / 3.6} text="🔋 1%" s={0.8} />}
      {lt > 14.4 && lt < 19 && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${TBL - 10 + i * 24} ${PTB - 140 + ((t * 140 + i * 40) % 80)} c 6 10 6 16 0 20 c -6 -4 -6 -10 0 -20 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
    </Garden>
  );
};

// ---------- SOLUTION: look up ----------
const Solution: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TBL, cy: 720, z: 3.0, push: 0.04}, {from: 2.6, cx: 1100, cy: 560, z: 1.0}, {from: 4.6, cx: ZX, cy: 790, z: 2.6}, {from: 8.6, cx: 1000, cy: 720, z: 1.3},
    {from: 12.6, cx: TBL, cy: 730, z: 3.0, push: 0.05}, {from: 17.0, cx: TBL, cy: 690, z: 2.6, push: 0.04}, {from: 20.0, cx: MX, cy: 790, z: 2.8, push: 0.05}, {from: 23.4, cx: TBL, cy: 720, z: 2.8, push: 0.03}, {from: 29.6, cx: TX, cy: 790, z: 2.6}, {from: 31.6, cx: 1100, cy: 600, z: 1.0}], lt);
  const run = at(lt, 8.6, 12.4);
  const zx = run ? 1000 + Math.sin((lt - 8.6) * 3.2) * 520 : ZX;
  return (
    <Garden t={t} cam={cam} eve={1}>
      <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'rgba(40,40,90,0.22)'}} />
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Fireflies x={1000} y={420} t={t} n={16} spread={1800} />
      <Table x={TBL} y={GG} w={240} />
      <Phone x={TBL + 70} y={PTB - 6} w={30} rot={90} screen="dead" t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 29.6, 31), 'thumbsUp')} autoBlink />
      <Zip x={zx} y={GG + (run ? -Math.abs(Math.sin(lt * 9)) * 26 : 0)} scale={0.56} flip={run && Math.cos((lt - 8.6) * 3.2) < 0} t={tc} running={run} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 4.8, 7.6), 'point')} earLag={run ? 30 : 0} autoBlink />
      {run && <Speed x={zx} y={GG - 80} dir={Math.cos((lt - 8.6) * 3.2) < 0 ? -1 : 1} s={0.7} />}
      <Mango x={MX} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={at(lt, 20, 23) ? 'up' : 'happy'} autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} brow="happy" autoBlink />
      <Pip x={TBL - 40} y={PTB} scale={0.44} t={t} mouth={mouthOf('pip', t, pf)} brow="happy" lookY={lt < 2.6 ? -0.8 : 0} flap={at(lt, 12.6, 14) ? 1 : 0} gesture={gest(at(lt, 23.6, 26), 'point')} autoBlink />
      {at(lt, 17.0, 20.0) && <Note x={TBL - 40} y={PTB - 300} k={(lt - 17) / 3} text="❤️ Pip liked this sunset" s={0.9} />}
    </Garden>
  );
};

// ---------- PAYOFF: phone in its nest ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1060, cy: 640, z: 1.0}, {from: 1.0, cx: 1760, cy: 860, z: 3.0, push: 0.04}, {from: 3.4, cx: TBL, cy: 740, z: 2.8}, {from: 5.6, cx: EX - 80, cy: 760, z: 2.6}, {from: 8.6, cx: TBL, cy: 720, z: 2.6},
    {from: 10.4, cx: 1060, cy: 640, z: 1.0}, {from: 13.0, cx: ZX, cy: 790, z: 2.6}, {from: 14.6, cx: 1060, cy: 700, z: 1.2}, {from: 19.0, cx: TBL, cy: 720, z: 3.0, push: 0.05}, {from: 21.0, cx: MX, cy: 790, z: 2.8, push: 0.05}, {from: 24.0, cx: TBL, cy: 720, z: 2.8}, {from: 27.6, cx: 1060, cy: 640, z: 1.0}], lt);
  const tag = at(lt, 13.6, 19.0);
  const stop = lt > 19.0;
  const runX = (base: number, ph: number) => (tag ? base + Math.sin((lt - 13.6) * 2.4 + ph) * 160 : base);
  const runY = () => (tag ? -Math.abs(Math.sin(lt * 8)) * 20 : 0);
  const chk = at(lt, 19.4, 23.6);
  return (
    <GardenParty t={t} tc={tc} lt={lt} cam={cam}>
      <Nest x={1760} y={GG} />
      <Phone x={1760} y={GG - 60} w={40} rot={-70} screen="low" t={t} />
      <Cable x0={1790} y0={GG - 60} x1={TRX - 40} y1={GG - 40} />
      <TurtelFront x={runX(TX, 0)} y={GG + runY()} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" lookY={chk ? 0.7 : 0} autoBlink />
      <Zip x={runX(ZX, 1.5)} y={GG + runY()} scale={0.56} t={tc} running={tag} mouth={mouthOf('zip', t, pf)} brow="happy" lookY={chk ? 0.7 : 0} gesture={gest(at(lt, 13.0, 14.2), 'point')} autoBlink />
      <Mango x={runX(MX, 3)} y={GG + runY()} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={chk ? 'up' : 'happy'} shock={at(lt, 20.6, 22.4) ? 1 : 0} gesture={gest(at(lt, 21, 23), 'shrug')} autoBlink />
      <Ellie x={runX(EX, 4.5)} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" lookY={chk ? 0.7 : 0} autoBlink />
      <PipPhone x={stop || !tag ? TBL - 40 : runX(TBL - 40, 2)} y={stop || !tag ? PTB : GG - 220} t={t} tc={tc} pf={pf} mode={at(lt, 8.6, 10.4) ? 'selfie' : 'none'} screen="cam" flap={tag ? 1 : 0} brow="happy" gesture={gest(at(lt, 24.0, 26), 'wave')} />
      <Flash lt={lt} at={[9.6]} />
      {at(lt, 19.0, 20.2) && <Svg>{[0, 1, 2].map((i) => <text key={i} x={TBL - 20 + i * 40} y={PTB - 230 - i * 20} fontFamily={F} fontWeight={800} fontSize={40} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">♪</text>)}</Svg>}
    </GardenParty>
  );
};

// ---------- BUTTON: Snooze's new pillow ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: SN.x + 20, cy: 600, z: 2.6, push: 0.03}, {from: 5.6, cx: SN.x + 60, cy: 560, z: 3.4}, {from: 8.0, cx: SN.x + 20, cy: 600, z: 2.8, push: 0.05}, {from: 12.4, cx: 1400, cy: 560, z: 1.3}], lt);
  const ring = at(lt, 5.6, 8.0);
  return (
    <Garden t={t} cam={cam} eve={0.6}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} mouth={mouthOf('snooze', t, pf)} />
      <Phone x={SN.x + 110 + (ring ? Math.sin(t * 60) * 3 : 0)} y={SN.y - 14} w={30} rot={90} screen={ring ? 'ring' : 'dead'} t={t} glow={ring ? 1 : 0} />
      {ring && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${SN.x + 150 + i * 16} ${SN.y - 40 - i * 10} q 14 10 0 24`} stroke={C.charcoal} strokeWidth={3} fill="none" />)}</Svg>}
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="The Storm Night ⛈️" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, selfie: Selfie, notif: Notif, race: Race, walk: Walk, low: Low, solution: Solution, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const PhoneEpisode: React.FC = () => {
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
  const later = sc.id === 'payoff' && lt < 1.0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && lt > 0.2 && lt < 3.2 && <Tag text="WHO'S RINGING? 📱" lt={lt} t0={0.2} />}
      {later && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: `rgba(30,42,58,${0.45 * iv(lt, [0, 0.15], [0, 1])})`}}><span style={{background: C.cream, padding: '14px 44px', fontFamily: F, fontWeight: 800, fontSize: 96, color: C.charcoal, transform: `scale(${pop(lt, 0, 0.3)}) rotate(-3deg)`}}>NEXT MORNING ☀️</span></AbsoluteFill>}
      {sc.id === 'button' && lt > 10.6 && <Tag text="Tag a friend glued to their phone 📱😂" lt={lt} t0={10.6} size={58} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Pip's face lit by her phone, 99+ notifications, friends behind. Text top-left, face clear.
export const PhoneEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: TBL + 40, cy: PTB - 60, z: 4.2}} eve={0.5}>
        <SnoozeTree x={TRX} t={t} tc={t} dens={0.45} />
        <Table x={TBL} y={GG} w={240} />
        <Mango x={MX} y={GG} scale={0.6} flip t={t} brow="up" />
        <Pip x={TBL - 40} y={PTB} scale={0.44} t={t} brow="up" lookY={0.9} look={0.6} />
        <Phone x={TBL + 40} y={PTB - 40} w={34} rot={-20} screen="feed" t={t} glow={0.5} />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 120, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>PHONE ADDICT?!</span></div>
      <div style={{position: 'absolute', right: 70, top: 250}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 90, padding: '4px 30px', borderRadius: 50, border: `5px solid ${C.charcoal}`, transform: 'rotate(4deg)'}}>99+ 🔔</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
