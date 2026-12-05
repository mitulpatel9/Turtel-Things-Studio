// Eye acting for every character (upgrade C2). All props are OPTIONAL: when not set, characters look exactly like before.
//   look      -1..1  pupils turn backward (-1) / forward (+1)  (forward = the way the character faces; flip is handled)
//   lookY     -1..1  pupils up (-1) / down (+1)
//   blink     true = eyes closed now
//   autoBlink true = blink by itself every ~3.7 s (each character at a different moment)
//   brow      'up' | 'happy' | 'angry' | 'sad' | 'worried'  eyebrow shape
// Example:  <Zip x={900} y={960} t={tc} look={-1} brow="angry" autoBlink />
//           <TurtelFront … look={0.6} brow="worried" autoBlink />
import React from 'react';
import {C} from '../paper';

export type Brow = 'up' | 'happy' | 'angry' | 'sad' | 'worried';
export type EyeActing = {look?: number; lookY?: number; blink?: boolean; autoBlink?: boolean; brow?: Brow};

export const blinkNow = (p: EyeActing, t: number, seed = 0) => !!p.blink || (!!p.autoBlink && ((t + seed * 0.83) % 3.7) < 0.12);
const clamp = (v = 0) => Math.max(-1, Math.min(1, v));
export const lookXY = (p: EyeActing, rx: number, ry = rx) => ({dx: clamp(p.look) * rx, dy: clamp(p.lookY) * ry});

// A closed eye (curved line). w = half width.
export const ClosedEye: React.FC<{cx: number; cy: number; w: number; sw?: number; color?: string}> = ({cx, cy, w, sw = 4, color = C.charcoal}) => (
  <path d={`M ${cx - w} ${cy} Q ${cx} ${cy + w * 0.55} ${cx + w} ${cy}`} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" />
);

// One eyebrow above an eye. inner = +1 when the brow's inner end (toward the nose / the other eye) is on the +x side.
export const BrowLine: React.FC<{cx: number; cy: number; w: number; kind?: Brow; inner?: number; sw?: number; color?: string}> = ({cx, cy, w, kind, inner = 1, sw = 4.5, color = C.charcoal}) => {
  if (!kind) return null;
  const h = w / 2, ix = cx + inner * h, ox = cx - inner * h;
  let d: string;
  if (kind === 'up') d = `M ${cx - h} ${cy - w * 0.15} Q ${cx} ${cy - w * 0.55} ${cx + h} ${cy - w * 0.15}`;
  else if (kind === 'happy') d = `M ${cx - h} ${cy} Q ${cx} ${cy - w * 0.35} ${cx + h} ${cy}`;
  else if (kind === 'angry') d = `M ${ox} ${cy - w * 0.28} L ${ix} ${cy + w * 0.18}`;
  else if (kind === 'sad') d = `M ${ox} ${cy + w * 0.12} L ${ix} ${cy - w * 0.3}`;
  else d = `M ${ox} ${cy + w * 0.08} Q ${cx} ${cy - w * 0.1} ${ix} ${cy - w * 0.32}`; // worried
  return <path d={d} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" />;
};
