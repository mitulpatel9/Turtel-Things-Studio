import React from 'react';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from '../kit/eyes';
import {ArmRig, Gesture, GestureArms} from '../kit/gestures';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/google-fonts/BricolageGrotesque';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {JungleMorning} from '../jungle';
import {Captions} from '../Captions';
import tl from './tl.json';

const {fontFamily: F} = loadFont('normal', {weights: ['700', '800'], subsets: ['latin']});
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const iv = (t: number, a: number[], b: number[], e?: (n: number) => number) => interpolate(t, a, b, {...clamp, easing: e});
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const springE = Easing.spring({damping: 11});
const pop = (t: number, t0: number, d = 0.45) => iv(t, [t0, t0 + d], [0, 1], springE);
const W = tl.words as any[];
const L: any = tl.L;
const CU: any = tl.cues;
const talking = (who: string, t: number) => W.some((w) => w.who === who && t >= w.s - 0.03 && t <= w.e + 0.02);
const mouthOf = (who: string, t: number, pf: number) => (talking(who, t) ? 0.3 + 0.7 * Math.abs(Math.sin(pf * 1.4)) : 0);

// Snooze the sloth, crawling on the ground, facing right.
// awake: 0 = sleepy half-closed eyes (default), 1 = eyes wide open (surprise). look/lookY/brow work when awake.
const SNOOZE_RIG: ArmRig = {
  sh: [40, -40], sh2: [10, -44], face: [124, -76], eye: [130, -86],
  L: 80, w: 22, hand: 14, color: '#7E6C56', handColor: '#9C8A72',
};
export const Snooze: React.FC<{x: number; y: number; scale?: number; reach?: number; mouth?: number; t?: number; awake?: number} & EyeActing & {gesture?: Gesture}> = ({x, y, scale = 1, reach = 0, mouth = 0, t = 0, awake = 0, look, lookY, blink, autoBlink, brow, gesture}) => {
  const sl = lookXY({look, lookY}, 3, 3);
  const closed = blinkNow({blink, autoBlink}, t, 7);
  const f = `url(#paper${useBoil()})`;
  const fur = '#9C8A72', dark = '#7E6C56', face = '#E8DCC4';
  const arm = reach * 40;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx={0} cy={6} rx={170} ry={15} fill="rgba(40,25,10,0.22)" />
        <g filter={f}>
          <path d={`M -40 -40 C 0 -30, 60 -20, ${110 + arm} -6 L ${110 + arm} 6 C 60 -4, 0 -10, -40 -20 Z`} fill={dark} />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${110 + arm} ${-4 + i * 4} l 18 ${4 + i * 3}`} stroke="#5a4a3a" strokeWidth={4} strokeLinecap="round" />)}
          <ellipse cx={-30} cy={-55} rx={140} ry={58} fill={fur} />
          <path d="M -150 -30 C -170 -10, -150 0, -120 -4 L -100 -24 Z" fill={dark} />
        </g>
        <g filter={f}>
          <circle cx={110} cy={-80} r={52} fill={fur} />
          <ellipse cx={122} cy={-76} rx={40} ry={34} fill={face} />
          <path d="M 92 -86 C 100 -100, 120 -98, 126 -84 C 118 -76, 100 -76, 92 -86 Z" fill="#5a4a3a" />
          <path d="M 132 -86 C 140 -100, 158 -96, 160 -82 C 154 -76, 140 -76, 132 -86 Z" fill="#5a4a3a" />
        </g>
        {/* sleepy half-closed eyes */}
        {awake > 0.5 && !closed ? <>{[110, 148].map((ex) => <g key={ex}><circle cx={ex} cy={-87} r={9} fill="#FFF8EC" /><circle cx={ex + 1 + sl.dx} cy={-87 + sl.dy} r={4.5} fill="#1f1a14" /></g>)}</> : <>
        <path d="M 102 -86 Q 110 -82 118 -86" stroke="#1f1a14" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M 140 -86 Q 148 -82 156 -86" stroke="#1f1a14" strokeWidth={4} fill="none" strokeLinecap="round" /></>}
        <BrowLine cx={110} cy={-104} w={18} kind={brow} inner={1} sw={3.5} /><BrowLine cx={148} cy={-104} w={18} kind={brow} inner={-1} sw={3.5} />
        <ellipse cx={136} cy={-70} rx={7} ry={5} fill="#3a2e24" />
        {mouth > 0.08 ? <ellipse cx={134} cy={-56} rx={9} ry={2 + mouth * 6} fill="#5a2a22" /> : <path d="M 124 -58 Q 134 -52 144 -58" stroke="#5a4a3a" strokeWidth={3} fill="none" strokeLinecap="round" />}
        <GestureArms kind={gesture} t={t} rig={SNOOZE_RIG} filter={f} />
        <text x={190} y={-150 - Math.sin(t * 2) * 6} fontSize={40} fontWeight={800} fill="#6b7a8a" fontFamily="sans-serif" opacity={0.7}>z</text>
      </g>
    </svg>
  );
};

// The speedy snail.
export const Snail: React.FC<{x: number; y: number; scale?: number; ghost?: number}> = ({x, y, scale = 1, ghost = 1}) => {
  const f = `url(#paper${useBoil()})`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: ghost}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <g filter={f}>
          <path d="M -70 0 C -70 -30, 40 -30, 80 -20 C 100 -16, 110 -40, 100 -60 L 112 -62 C 124 -36, 112 -6, 80 0 Z" fill="#C8B89A" />
          <circle cx={-10} cy={-48} r={46} fill={C.brick} />
          <circle cx={-6} cy={-50} r={30} fill={C.mustard} />
          <circle cx={-2} cy={-52} r={14} fill={C.brick} />
        </g>
        <line x1={100} y1={-58} x2={92} y2={-92} stroke="#a89878" strokeWidth={4} />
        <line x1={108} y1={-58} x2={114} y2={-94} stroke="#a89878" strokeWidth={4} />
        <circle cx={92} cy={-94} r={6} fill={C.charcoal} />
        <circle cx={114} cy={-96} r={6} fill={C.charcoal} />
        {/* tiny sunglasses: the snail is cool */}
        <rect x={84} y={-100} width={38} height={10} rx={4} fill={C.charcoal} />
      </g>
    </svg>
  );
};

const Label: React.FC<{text: React.ReactNode; s: number; size?: number; rot?: number; bg?: string; color?: string}> = ({text, s, size = 60, rot = -2, bg = C.cream, color = C.charcoal}) => {
  const boil = useBoil();
  if (s <= 0) return null;
  return (
    <div style={{transform: `scale(${s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 3), background: bg, color, padding: `${size * 0.2}px ${size * 0.45}px ${size * 0.28}px`, fontFamily: F, fontWeight: 800, fontSize: size, letterSpacing: -1, filter: `url(#paper${boil})`, textAlign: 'center', lineHeight: 1.05}}>
      {text}
    </div>
  );
};

export const Short1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const card = CU.card, snail = CU.snail;
  const after = t > card + 0.9; // "20 seconds later"
  // timer: real seconds until the card, then jumps by 20
  const timer = t < CU.go ? 0 : t < card + 0.9 ? t - CU.go : t - CU.go + 20;
  const mm = String(Math.floor(timer / 60)).padStart(2, '0'), ss = String(Math.floor(timer % 60)).padStart(2, '0');
  // tiny progress: both barely move
  const tx = 170 + (t > CU.go ? Math.min(14, (t - CU.go) * 1.2) : 0) + (after ? 4 : 0);
  const sx = 235 + (t > CU.go ? Math.min(6, (t - CU.go) * 0.4) : 0) + (after ? 2 : 0);
  const snailX = iv(t, [snail, snail + 0.55], [-300, 1500], Easing.bezier(0.3, 0, 0.7, 1));
  const wind = t > snail && t < snail + 1.2 ? Math.sin((t - snail) * 30) * 6 * (1 - (t - snail) / 1.2) : 0;
  const cardS = iv(t, [card, card + 0.25, card + 1.6, card + 1.9], [0, 1, 1, 0]);
  const winS = pop(t, L.won.s + 0.2);
  const zipIn = iv(t, [0.2, 0.7], [1500, 760], outE);
  const fade = iv(t, [0, 0.25], [1, 0]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      {/* sky + jungle (horizontal layers placed in the middle band) */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 60%)'}} />
      <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 1080, transform: `translateX(${wind}px)`}}>
        <JungleMorning camX={-150} t={t} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 1360, width: 1080, height: 560, background: '#6A9D5A'}} />
      {/* start line + river sign */}
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
        <g filter={`url(#paper${useBoil()})`}>
          {Array.from({length: 12}).map((_, i) => <rect key={i} x={i % 2 ? 470 : 486} y={1150 + i * 24} width={16} height={24} fill={i % 2 ? '#fff' : C.charcoal} />)}
          <rect x={990} y={1000} width={14} height={150} fill="#7a5a3a" />
          <rect x={905} y={960} width={175} height={70} fill="#FBF7EE" />
        </g>
        <text x={992} y={1008} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.charcoal} fontFamily={F}>RIVER →</text>
      </svg>
      <Turtel x={tx} y={1200} scale={0.95} walking={t > CU.go && !after ? true : false} stepFrame={Math.floor(t * 3)} mouth={mouthOf('turtel', t, pf)} t={tc} surprised={iv(t, [snail + 0.2, snail + 0.4, L.moving.s - 0.3, L.moving.s], [0, 1, 1, 0])} glasses={t > L.moving.s + 0.4} />
      <Snooze x={sx} y={1420} scale={1.15} reach={Math.abs(Math.sin(t * 0.6))} mouth={mouthOf('snooze', t, pf)} t={t} />
      {t > snail - 0.1 && t < snail + 0.8 && [4, 3, 2, 1].map((k) => <Snail key={k} x={snailX - k * 120} y={1500} scale={1} ghost={0.1 * (5 - k)} />)}
      {t > snail - 0.1 && <Snail x={t < snail + 0.6 ? snailX : 930} y={t < snail + 0.6 ? 1500 : 1340} scale={0.9} />}
      {t > snail + 0.6 && <div style={{position: 'absolute', left: 860, top: 1130, transform: `scale(${pop(t, snail + 0.6)}) rotate(6deg)`, fontFamily: F, fontWeight: 800, fontSize: 64, color: C.mustard, textShadow: '3px 3px 0 #2B2B2B'}}>🏆 1st</div>}
      <Zip x={zipIn} y={1190} scale={0.72} flip t={tc} mouth={mouthOf('zip', t, pf)} />
      {/* hook text */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 170, display: 'flex', justifyContent: 'center'}}>
        <Label text={<>POV: you're the <span style={{color: C.brick}}>slowest</span> animal in the jungle</>} s={pop(t, 0.05, 0.4)} size={68} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center'}}>
        <Label text={`⏱ ${mm}:${ss}`} s={pop(t, CU.go - 0.1)} size={54} bg="#FBF7EE" rot={2} />
      </div>
      {/* 20 seconds later card */}
      {cardS > 0 && (
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', background: `rgba(30,42,58,${0.55 * cardS})`}}>
          <Label text="20 SECONDS LATER..." s={cardS} size={78} bg={C.mustard} rot={-3} />
        </AbsoluteFill>
      )}
      {winS > 0 && t < L.moving.s && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}>
          <Label text="WINNER: THE SNAIL" s={winS} size={64} bg={C.leaf} color={C.cream} rot={-4} />
        </div>
      )}
      {t > L.moving.s && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}>
          <Label text="Slow is still moving 🐢" s={pop(t, L.moving.s + 0.6)} size={60} bg="#FBF7EE" rot={2} />
        </div>
      )}
      <Captions t={t} font={F} words={W} top={1560} size={58} />
      <PaperTexture opacity={0.36} />
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('short1/mix.wav')} />
    </AbsoluteFill>
  );
};
