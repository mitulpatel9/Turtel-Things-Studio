// Standard end screen for MAIN videos (upgrade C8): the last 15 s of every main video. Mix music('theme-end-15s') under it.
// It leaves clear spaces for YouTube's end-screen elements (add them in YouTube Studio › Editor › End screen):
//   LEFT box  = "Best for viewer" video,  RIGHT box = your next / newest episode,  CIRCLE (middle) = Subscribe button.
// Usage:  {t >= T0 && <EndScreen t={t - T0} next="The Jungle Swimming Race 🏊" />}   (1920x1080 only)
// Hide <Captions> while it shows (nobody talks), or keep the end lines before T0.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../paper';
import {F, iv, pop} from '../ui';
import {JungleMorning} from '../jungle';
import {TurtelFront} from '../upgrade';
import {Zip} from '../characters';
import {Mango} from '../props';
import {hops} from './motion';

const Box: React.FC<{x: number; y: number; w: number; h: number; t: number; t0: number; label: string}> = ({x, y, w, h, t, t0, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${pop(t, t0, 0.4)})`, border: `8px dashed ${C.cream}`, borderRadius: 18, background: 'rgba(30,42,58,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <span style={{fontFamily: F, fontWeight: 800, fontSize: 34, color: C.cream, opacity: 0.85}}>{label}</span>
  </div>
);

export const EndScreen: React.FC<{t: number; next?: string}> = ({t, next}) => {
  const tc = Math.floor(t * 15) / 15;
  const z = hops(t, {speed: 1.4, h: 26}), m = hops(t, {speed: 1.4, h: 26, phase: 0.5});
  return (
    <AbsoluteFill style={{opacity: iv(t, [0, 0.4], [0, 1])}}>
      <JungleMorning camX={-80} t={t} />
      <AbsoluteFill style={{background: 'rgba(30,42,58,0.55)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', transform: `scale(${pop(t, 0.2, 0.45)}) rotate(-2deg)`}}>
        <span style={{background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 84, padding: '8px 40px', filter: 'url(#paper0)'}}>Thanks for watching! 🐢</span>
      </div>
      {next && <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 42, color: C.cream, opacity: iv(t, [0.8, 1.2], [0, 1])}}>Next episode: {next}</div>}
      {/* spaces for YouTube's end-screen elements */}
      <Box x={110} y={300} w={640} h={360} t={t} t0={0.5} label="▶ watch next" />
      <Box x={1170} y={300} w={640} h={360} t={t} t0={0.65} label="▶ newest episode" />
      <div style={{position: 'absolute', left: 960 - 130, top: 350, width: 260, height: 260, borderRadius: '50%', border: `8px dashed ${C.cream}`, background: 'rgba(200,85,61,0.55)', transform: `scale(${pop(t, 0.8, 0.4)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{fontFamily: F, fontWeight: 800, fontSize: 36, color: C.cream}}>SUBSCRIBE</span>
      </div>
      {/* the gang says bye at the bottom, never under the boxes */}
      <Zip x={660} y={1070 + z.y} scale={0.62} t={tc} flip={false} gesture="wave" autoBlink />
      <TurtelFront x={960} y={1085} scale={0.6} t={tc} gesture="wave" brow="happy" autoBlink />
      <Mango x={1260} y={1070 + m.y} scale={0.66} flip t={tc} gesture="wave" autoBlink tailWag={Math.sin(t * 6) * 15} />
    </AbsoluteFill>
  );
};
