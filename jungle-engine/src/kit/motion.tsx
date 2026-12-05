// Bounce and wobble (upgrade C3): cartoon motion helpers. Nothing here changes old videos; use them in new ones.
//
//   <Squash x={zx} y={zy} amount={j.squash}> <Zip …/> </Squash>    squash (+) / stretch (−) any character around its feet
//   const j = jump(t, {t0: 2.0, dur: 0.8, from: [400, 960], to: [900, 960], h: 220});
//        → {x, y, squash, vy, air}  with anticipation crouch, stretch in the air, squash on landing and a little settle
//   const h = hops(t, {speed: 2.2, h: 40})  → {y, squash, vy}  for continuous hopping (Zip running, Mango bouncing)
//   wobble(t, t0)        → degrees; jelly wobble after an impact (use in <Rot deg={…}>)
//   settle(t, t0, amt)   → px; overshoot when a character stops (add to x)
//   <Trail at={[t - 0.05, t - 0.1]} render={(tt) => <Zip … x={xAt(tt)} />} />   smear/ghost copies behind fast moves
//   ears/tails: Zip `earLag` (deg, + = ears flop forward, − = swept back), Mango `tailWag` (deg), Ellie `earFlap` (0..1)
//   earLagFrom(vy) turns vertical speed into a good earLag value.
import React from 'react';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (k: number) => 1 - (1 - k) * (1 - k);

export const Squash: React.FC<{x: number; y: number; amount?: number; children: React.ReactNode}> = ({x, y, amount = 0, children}) => {
  const a = Math.max(-0.6, Math.min(0.6, amount));
  const sy = 1 - a * 0.35, sx = 1 + a * 0.28;
  return <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `scale(${sx}, ${sy})`}}>{children}</div>;
};

// A single jump with anticipation, stretch, landing squash and settle.
export function jump(t: number, o: {t0: number; dur: number; from: [number, number]; to: [number, number]; h: number; antic?: number; land?: number}) {
  const antic = o.antic ?? 0.16, land = o.land ?? 0.32;
  const [x0, y0] = o.from, [x1, y1] = o.to;
  if (t < o.t0 - antic) return {x: x0, y: y0, squash: 0, vy: 0, air: false};
  if (t < o.t0) { const k = (t - (o.t0 - antic)) / antic; return {x: x0, y: y0, squash: 0.45 * Math.sin(k * Math.PI / 2), vy: 0, air: false}; }
  if (t < o.t0 + o.dur) {
    const k = (t - o.t0) / o.dur;
    const y = y0 + (y1 - y0) * k - 4 * o.h * k * (1 - k);
    const vy = (y1 - y0) / o.dur - 4 * o.h * (1 - 2 * k) / o.dur;
    return {x: x0 + (x1 - x0) * k, y, squash: -0.35 * Math.sin(Math.PI * Math.min(1, k * 1.4)) * (k < 0.5 ? 1 : 0.6), vy, air: true};
  }
  const k = clamp01((t - o.t0 - o.dur) / land);
  const sq = 0.5 * Math.exp(-k * 5) * Math.cos(k * Math.PI * 2.5);
  return {x: x1, y: y1, squash: k < 1 ? sq : 0, vy: 0, air: false};
}

// Continuous hopping: y offset (up is negative), squash at each landing.
export function hops(t: number, o: {speed?: number; h?: number; phase?: number} = {}) {
  const speed = o.speed ?? 2.2, h = o.h ?? 40;
  const p = (t * speed + (o.phase ?? 0)) % 1;
  const air = 0.78; // part of each hop spent in the air
  if (p < air) { const k = p / air; return {y: -4 * h * k * (1 - k), squash: -0.18 * Math.sin(Math.PI * k), vy: -4 * h * (1 - 2 * k) * speed / air}; }
  const k = (p - air) / (1 - air);
  return {y: 0, squash: 0.35 * Math.sin(Math.PI * k), vy: 0};
}

export const wobble = (t: number, t0: number, deg = 10, dur = 0.8) => (t < t0 || t > t0 + dur ? 0 : deg * Math.exp(-(t - t0) * 6 / dur) * Math.sin((t - t0) * 30));
export const settle = (t: number, t0: number, amt = 30, dur = 0.5) => (t < t0 || t > t0 + dur ? 0 : amt * Math.exp(-(t - t0) * 7 / dur) * Math.sin((t - t0) * 22));
export const earLagFrom = (vy: number) => Math.max(-35, Math.min(35, vy * 0.04));
export const easeInOut = (k: number) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
export const arrive = (t: number, t0: number, dur: number) => easeOut(clamp01((t - t0) / dur));

export const Trail: React.FC<{at: number[]; render: (tt: number) => React.ReactNode; opacity?: number}> = ({at, render, opacity = 0.28}) => (
  <>{at.map((tt, i) => <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: opacity * (1 - i / (at.length + 1))}}>{render(tt)}</div>)}</>
);
