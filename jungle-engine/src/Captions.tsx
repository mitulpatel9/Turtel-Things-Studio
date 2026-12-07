import React from 'react';
import {interpolate, Easing} from 'remotion';
import {words as testWords} from './timeline';
import {C} from './paper';

type W = {w: string; s: number; e: number; who: string};
const cache = new Map<any, W[][]>();
const makeGroups = (words: W[]): W[][] => {
  if (cache.has(words)) return cache.get(words)!;
  const groups: W[][] = [];
  let g: W[] = [];
  words.forEach((w, i) => {
    g.push(w);
    const nx = words[i + 1];
    if (!nx || g.length >= 4 || nx.s - w.e > 0.3 || nx.who !== w.who || /[.,!?]$/.test(w.w)) {
      groups.push(g);
      g = [];
    }
  });
  cache.set(words, groups);
  return groups;
};

// Torn-paper strip with charcoal words; the spoken word gets a hand-drawn marker underline.
export const Captions: React.FC<{t: number; font: string; words?: W[]; top?: number; size?: number}> = ({t, font, words = testWords as W[], top = 905, size = 62}) => {
  const groups = makeGroups(words);
  const gi = groups.findIndex((g, i) => t >= g[0].s - 0.05 && t < Math.min(groups[i + 1] ? groups[i + 1][0].s - 0.05 : 1e9, g[g.length - 1].e + 0.45));
  if (gi < 0) return null;
  const g = groups[gi];
  const pop = interpolate(t, [g[0].s - 0.05, g[0].s + 0.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12})});
  const zip = g[0].who !== 'turtel';
  const tint = ({
    zip: '#F6D9D3',
    mango: '#F3E0C8',
    ellie: '#E4DDF0',
    snooze: '#E3EAD8',
    leo: '#FFEAA7',
    fifi: '#FCE4EC',
    coco: '#DCEAD7',
    jaya: '#FCE8C8',
    hugo: '#E5E7F0',
  } as any)[g[0].who] || '#FBF7EE';
  const tilt = (gi % 2 ? 1 : -1) * 1.2;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          transform: `scale(${0.85 + 0.15 * pop}) rotate(${tilt}deg)`,
          opacity: Math.min(1, pop * 2),
          background: tint,
          padding: '14px 44px 20px',
          clipPath: 'polygon(0% 8%, 4% 0%, 12% 6%, 22% 1%, 35% 7%, 48% 0%, 61% 6%, 74% 1%, 86% 7%, 96% 0%, 100% 9%, 99% 88%, 94% 100%, 82% 93%, 70% 100%, 57% 94%, 44% 100%, 31% 93%, 18% 99%, 7% 92%, 0% 100%)',
          filter: 'drop-shadow(0 6px 6px rgba(40,25,10,0.3))',
          fontFamily: font,
          fontWeight: 800,
          fontSize: size,
          color: C.charcoal,
          letterSpacing: -0.5,
          display: 'flex',
          gap: 18,
        }}
      >
        {g.map((w, i) => {
          const active = t >= w.s - 0.03 && (i === g.length - 1 ? true : t < g[i + 1].s - 0.03);
          const draw = interpolate(t, [w.s - 0.03, w.s + 0.18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <span key={i} style={{position: 'relative', display: 'inline-block'}}>
              {active && (
                <svg style={{position: 'absolute', left: -6, bottom: -4, width: 'calc(100% + 12px)', height: 26, overflow: 'visible'}} viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M 2 12 C 25 8, 55 16, 98 9" stroke={C.mustard} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={0.9} />
                </svg>
              )}
              <span style={{position: 'relative'}}>{w.w}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
