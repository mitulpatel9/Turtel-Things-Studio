// Shared paper UI + timing helpers for episodes.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {loadFont} from '@remotion/google-fonts/BricolageGrotesque';
import {C, useBoil} from './paper';

export const {fontFamily: F} = loadFont('normal', {weights: ['700', '800'], subsets: ['latin']});
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const iv = (t: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(t, a, b, {...clamp, easing});
export const outE = Easing.bezier(0.16, 1, 0.3, 1);
export const springE = Easing.spring({damping: 11});
export const pop = (t: number, t0: number, d = 0.45) => iv(t, [t0, t0 + d], [0, 1], springE);

export const makeTalk = (words: any[], mouths?: any[]) => {
  const talking = (who: string, t: number) => words.some((w) => w.who === who && t >= w.s - 0.03 && t <= w.e + 0.02);
  const rhOpen: Record<string, number> = {X: 0, A: 0, B: 0.28, C: 0.55, D: 0.95, E: 0.6, F: 0.45, G: 0.25, H: 0.72};
  const mouthOf = (who: string, t: number, pf: number) => {
    if (mouths?.length) {
      const m = mouths.find((c) => c.who === who && t >= c.s && t <= c.e);
      if (m) return rhOpen[m.v] ?? 0.4;
    }
    return talking(who, t) ? 0.3 + 0.7 * Math.abs(Math.sin(pf * (who === 'turtel' ? 1.37 : 1.6))) : 0;
  };
  return {talking, mouthOf};
};

export const Label: React.FC<{text: React.ReactNode; s: number; size?: number; rot?: number; bg?: string; color?: string; tape?: boolean}> = ({text, s, size = 60, rot = -2, bg = C.cream, color = C.charcoal, tape = false}) => {
  const boil = useBoil();
  if (s <= 0) return null;
  return (
    <div style={{transform: `scale(${s}) rotate(${rot}deg)`, position: 'relative', opacity: Math.min(1, s * 3), maxWidth: '92%'}}>
      <div style={{background: bg, color, padding: `${size * 0.2}px ${size * 0.5}px ${size * 0.28}px`, fontFamily: F, fontWeight: 800, fontSize: size, letterSpacing: -1, filter: `url(#paper${boil})`, textAlign: 'center', lineHeight: 1.08, whiteSpace: 'normal'}}>{text}</div>
      {tape && <div style={{position: 'absolute', left: -20, top: -12, width: size * 1.1, height: size * 0.36, background: 'rgba(233,180,76,0.85)', transform: 'rotate(-28deg)'}} />}
    </div>
  );
};

export const At: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', left: x, top: y}}>{children}</div>
);
export const Center: React.FC<{top: number; children: React.ReactNode}> = ({top, children}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>{children}</div>
);

export const Tint: React.FC<{color: string; opacity?: number}> = ({color, opacity = 1}) => (
  <AbsoluteFill style={{background: color, mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}} />
);

export const Bubbles: React.FC<{t: number; n?: number; seed?: number; big?: boolean}> = ({t, n = 26, seed = 1, big}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: n}).map((_, i) => {
      const x = ((i * 397 + seed * 131) % 1900) + Math.sin(t * 2 + i) * 14;
      const speed = 120 + (i % 5) * 50;
      const y = 1100 - ((t * speed + i * 173) % 1200);
      const r = (big ? 14 : 5) + (i % 4) * (big ? 6 : 3);
      return <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="rgba(230,245,255,0.7)" strokeWidth={3} />;
    })}
  </svg>
);
