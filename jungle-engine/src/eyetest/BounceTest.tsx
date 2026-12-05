// Demo for upgrade C3 (bounce and wobble). 5 s, 1920x1080.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {TurtelFront} from '../upgrade';
import {JungleMorning} from '../jungle';
import {Squash, Trail, earLagFrom, hops, jump, settle, wobble} from '../kit/motion';
import {F, iv} from '../ui';

const zipAt = (t: number) => jump(t, {t0: 0.9, dur: 0.75, from: [260, 960], to: [820, 960], h: 300});
export const BounceTest: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30, tc = Math.floor(frame / 2) * 2 / 30;
  const z = zipAt(t);
  const m = hops(t, {speed: 1.6, h: 70});
  const step = Math.abs(Math.sin(t * 3.2));
  const ex = iv(t, [0, 3.2], [1900, 1500]);
  const eStomp = t < 3.2 ? (1 - step) * 0.12 : 0;
  const tx = iv(t, [2.2, 3.4], [-200, 640]) + settle(t, 3.4, 40);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <JungleMorning camX={-80} t={t} />
      <div style={{position: 'absolute', left: 0, top: 1000, width: 1920, height: 80, background: '#5E8F50'}} />
      {/* Zip: anticipation crouch → stretch in the air → squash on landing, ears follow the speed */}
      {z.air && <Trail at={[t - 0.05, t - 0.1, t - 0.15]} render={(tt) => { const g = zipAt(tt); return <Zip x={g.x} y={g.y} scale={0.7} t={tc} />; }} />}
      <Squash x={z.x} y={z.y} amount={z.squash}><Zip x={z.x} y={z.y} scale={0.7} t={tc} earLag={earLagFrom(z.vy)} shock={z.air ? 1 : 0} brow={z.air ? 'up' : undefined} /></Squash>
      {/* Mango: bouncing in place with squash and a wagging tail */}
      <Squash x={1150} y={975} amount={m.squash}><Mango x={1150} y={975 + m.y} scale={0.7} t={tc} tailWag={Math.sin(t * 9) * 18} laugh /></Squash>
      {/* Ellie: stomping in with flapping ears and a wobble when she stops */}
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${ex}px 985px`, transform: `rotate(${wobble(t, 3.2, 4)}deg)`}}>
        <Squash x={ex} y={985} amount={eStomp}><Ellie x={ex} y={985 - step * 10 * (t < 3.2 ? 1 : 0)} scale={0.6} flip t={tc} earFlap={0.5 + 0.5 * Math.sin(t * 7)} /></Squash>
      </div>
      {/* Turtel: walks in and overshoots a little when he stops */}
      <TurtelFront x={tx} y={990} scale={0.55} t={tc} walking={t > 2.2 && t < 3.4} autoBlink look={0.5} />
      <div style={{position: 'absolute', left: 40, top: 40, fontFamily: F, fontWeight: 800, fontSize: 48, background: C.mustard, padding: '6px 18px'}}>Bounce & wobble test</div>
      <PaperTexture opacity={0.25} />
    </AbsoluteFill>
  );
};
