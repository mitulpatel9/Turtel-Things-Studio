// 2-second channel intro (upgrade C8). Use in MAIN videos only, right AFTER the cold open (never at 0:00: the hook comes first).
// Usage:  {t >= T0 && t < T0 + 2.1 && <Intro t={t - T0} />}   and in build.mjs mix music('theme-intro-2s') at T0.
// Timing matches theme-intro-2s.wav: 4 hook notes at 0, 0.25, 0.5, 0.75 s, the big hit at 1.0 s.
// Works in 1920x1080 and 1080x1920. Set BOIL in your file as usual; this component uses the shared paper filters.
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {C} from '../paper';
import {F, iv, pop} from '../ui';
import {TurtelFront} from '../upgrade';
import {Squash, jump} from './motion';

export const Intro: React.FC<{t: number}> = ({t}) => {
  const {width: W, height: H} = useVideoConfig();
  const vertical = H > W;
  const s = vertical ? 0.62 : 1;
  const strips = [C.leaf, C.mustard, C.brick];
  const out = iv(t, [1.75, 2.1], [0, 1]);
  const j = jump(t, {t0: 0.55, dur: 0.45, from: [W / 2, H + 420 * s], to: [W / 2, H * (vertical ? 0.8 : 1.04)], h: 120 * s, antic: 0.05});
  return (
    <AbsoluteFill style={{overflow: 'hidden', transform: `translateY(${-out * H}px)`}}>
      <AbsoluteFill style={{background: C.cream}} />
      {strips.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: -W * 0.2, top: H * (0.12 + i * 0.12) * (vertical ? 1.3 : 1), width: W * 1.4, height: H * 0.11, background: c, transform: `translateX(${(1 - iv(t, [i * 0.08, 0.3 + i * 0.08], [0, 1])) * (i % 2 ? 1 : -1) * W * 1.4}px) rotate(${-4 + i * 3}deg)`, filter: 'url(#paperBig0)', opacity: 0.9}} />
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: H * (vertical ? 0.2 : 0.16), textAlign: 'center', transform: `scale(${pop(t, 0.2, 0.35)}) rotate(-3deg)`}}>
        <span style={{display: 'inline-block', background: C.cream, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 130 * s, padding: `${10 * s}px ${44 * s}px`, filter: 'url(#paper1)', boxShadow: '8px 8px 0 rgba(43,43,43,0.25)'}}>TURTEL THINGS</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: H * (vertical ? 0.2 : 0.16) + 190 * s, textAlign: 'center', transform: `scale(${pop(t, 0.5, 0.35)}) rotate(2deg)`}}>
        <span style={{display: 'inline-block', background: C.leaf, color: C.cream, fontFamily: F, fontWeight: 800, fontSize: 96 * s, padding: `${6 * s}px ${36 * s}px`, filter: 'url(#paper2)'}}>STUDIO</span>
      </div>
      <Squash x={j.x} y={j.y} amount={j.squash}>
        <TurtelFront x={j.x} y={j.y} scale={0.95 * s} t={t} gesture={t > 1.0 ? 'wave' : undefined} brow={t > 1.0 ? 'happy' : 'up'} viseme={t > 1.0 && t < 1.6 ? 'open' : 'rest'} />
      </Squash>
      {t > 1.0 && t < 1.25 && <AbsoluteFill style={{background: '#fff', opacity: iv(t, [1.0, 1.25], [0.5, 0])}} />}
    </AbsoluteFill>
  );
};
