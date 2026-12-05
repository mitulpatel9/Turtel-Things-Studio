// Short: "POV: Turtel is aura farming" (vertical 1080x1920). First test of the animation upgrade pack:
// virtual camera with cuts/close-ups, front-facing Turtel with lip-sync, reaction faces, impact effects.
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Zip} from '../characters';
import {Mango} from '../props';
import {Pip} from '../props2';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
const SHOTS: Shot[] = [
  {from: 0, cx: 960, cy: 640, z: 2.2, push: 0.1},      // 1 Turtel walks toward us
  {from: 4.4, cx: 1000, cy: 700, z: 1.8},               // 2 wide: Zip zooms past and crashes
  {from: 6.4, cx: 640, cy: 790, z: 3.4, push: 0.05},   // 3 close-up: dizzy Zip
  {from: 7.6, cx: 960, cy: 540, z: 3.0},                // 4 close-up: Turtel unbothered
  {from: 8.6, cx: 960, cy: 600, z: 2.0},                // 5 medium: coconut bonk
  {from: 10.3, cx: 720, cy: 370, z: 3.2, push: 0.06},  // 6 close-up: Mango jaw drop
  {from: 12.6, cx: 960, cy: 620, z: 1.9},               // 7 medium: Pip circles screaming
  {from: 16.0, cx: 960, cy: 500, z: 4.0, push: 0.12},  // 8 extreme close-up: glasses down + wink
  {from: 18.4, cx: 640, cy: 770, z: 3.0},               // 9 close-up: Zip "how is he so calm?"
  {from: 20.4, cx: 960, cy: 560, z: 2.6, push: 0.18},  // 10 close-up: "Slow... is a lifestyle"
  {from: 24.4, cx: 960, cy: 720, z: 1.85},              // 11 wide: the trip
];
const AURA: [number, string, boolean][] = [[2.2, '+1,000 AURA', true], [7.0, '+500 AURA', true], [11.9, '+2,000 AURA', true], [16.4, '+5,000 AURA', true], [22.9, '+∞ AURA', true], [25.0, '-10,000 AURA', false]];
const COUNT: [number, string][] = [[0, '0'], [2.2, '1,000'], [7.0, '1,500'], [11.9, '3,500'], [16.4, '8,500'], [22.9, '∞'], [25.0, '-10,000']];

const Coconut: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
    <g filter={`url(#paper${useBoil()})`} transform={`translate(${x} ${y}) rotate(${r})`}><circle r={30} fill="#7A4E2D" /><circle cx={-8} cy={-6} r={4} fill="#3a2414" /><circle cx={6} cy={-8} r={4} fill="#3a2414" /><circle cx={-1} cy={4} r={4} fill="#3a2414" /></g>
  </svg>
);

export const AuraFarming: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const cam = shotAt(SHOTS, t);
  const impact = [6.1, 9.3, 24.8].some((s) => t > s && t < s + 0.25);
  const shake = impact ? Math.sin(t * 95) * 18 : 0;
  // Turtel
  const tripK = iv(t, [24.8, 25.15], [0, 1], Easing.in(Easing.quad));
  const tScale = iv(t, [0, 24.4], [0.78, 0.98]);
  const tilt = tripK * 82;
  const glassesDown = iv(t, [16.0, 16.3, 17.8, 18.1], [0, 1, 1, 0]);
  const wink = t > 16.25 && t < 16.75 ? 1 : 0;
  const auraGlow = Math.max(...AURA.filter((a) => a[2]).map(([s]) => iv(t, [s, s + 0.2, s + 1.6], [0, 1, 0])), t > 22.9 && t < 24.5 ? 1 : 0);
  // Zip: zoom past, crash into tree, dizzy, then recovers and stands shocked
  const zipRun = iv(t, [4.6, 6.1], [1600, 650], Easing.in(Easing.quad));
  const zipDown = t > 6.1 && t < 18.3;
  // coconut
  const cK = iv(t, [8.7, 9.3], [0, 1], Easing.in(Easing.quad));
  const bK = iv(t, [9.3, 10.2], [0, 1]);
  const headY = 930 - 330 * tScale;
  const coX = t < 9.3 ? 960 : 960 + bK * 380, coY = t < 9.3 ? 120 + (headY - 120) * cK : headY - Math.sin(Math.PI * bK) * 260 + bK * (950 - headY);
  // Pip orbit
  const pipOn = t > 12.8 && t < 16.4;
  const pa = (t - 12.8) * 3.2;
  const shotIdx = SHOTS.filter((s) => t >= s.from).length - 1;
  const cutFlash = iv(cam.since, [0, 0.12], [0.35, 0]);
  const tripGrey = t > 24.9 && t < 26.4;
  const fade = iv(t, [0, 0.2], [1, 0]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <AbsoluteFill style={{filter: tripGrey ? 'grayscale(0.7) contrast(1.1)' : undefined}}>
        <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
          <JungleMorning camX={0} t={t} />
          <div style={{position: 'absolute', left: -400, top: 1000, width: 2720, height: 900, background: 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}} />
          {/* golden aura glow behind Turtel */}
          {auraGlow > 0 && <div style={{position: 'absolute', left: 960 - 420, top: headY - 300, width: 840, height: 840, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,214,90,${0.75 * auraGlow}) 0%, rgba(255,180,60,${0.35 * auraGlow}) 40%, rgba(255,180,60,0) 70%)`}} />}
          {auraGlow > 0 && <svg width={1920} height={1080} style={{position: 'absolute', opacity: auraGlow * 0.6}}>{Array.from({length: 14}).map((_, i) => <path key={i} d="M 0 0 L 700 -40 L 700 40 Z" fill="#FFD25A" transform={`translate(960 ${headY + 60}) rotate(${i * 25.7 + t * 30})`} />)}</svg>}
          {/* branch + Mango */}
          <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><g filter={`url(#paper${useBoil()})`}><path d="M 480 410 Q 700 380 900 420 L 900 438 Q 700 400 480 430 Z" fill="#7a5a3a" /></g></svg>
          {t < 24.0 ? <Mango x={720} y={415} scale={0.55} flip t={tc} shock={t > 9.4 && t < 13 ? 1 : 0} mouth={mouthOf('mango', t, pf)} /> : <Mango x={1180} y={930} scale={0.62} flip t={tc} laugh={t > 26.2} />}
          {/* Zip */}
          {t > 4.5 && t < 6.1 && [3, 2, 1].map((k) => <Zip key={k} x={zipRun + k * 120} y={860} scale={0.55} flip running t={t} ghost={0.12 * (4 - k)} />)}
          {t > 4.5 && t < 6.1 && <Zip x={zipRun} y={860} scale={0.55} flip running t={t} mouth={mouthOf('zip', t, pf)} />}
          {zipDown && (
            <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '650px 850px', transform: 'rotate(-75deg)'}}>
              <Zip x={650} y={860} scale={0.55} t={tc} shock={1} />
            </div>
          )}
          {zipDown && <Stars x={620} y={700} t={t} r={70} />}
          {t >= 18.3 && <Zip x={600} y={862} scale={0.55} t={tc} shock={t < 24 ? 1 : 0} mouth={mouthOf('zip', t, pf) || (t > 26.2 ? 0.7 * Math.abs(Math.sin(t * 14)) : 0)} />}
          {t >= 18.3 && t < 24 && <Sweat x={670} y={740} t={t} s={1.2} />}
          {t > 6.0 && t < 6.5 && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><text x={560} y={760} fontSize={90} fontFamily={F} fontWeight={800} fill={C.brick} stroke={C.charcoal} strokeWidth={6} paintOrder="stroke" transform={`rotate(-10 740 760) scale(${1 + (t - 6) * 0.5})`}>BONK!</text></svg>}
          {/* pebble for the trip */}
          {t > 24.4 && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><ellipse cx={985} cy={944} rx={14} ry={9} fill="#9C8A72" stroke={C.charcoal} strokeWidth={3} /></svg>}
          {/* Turtel (front-facing) */}
          <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `960px 930px`, transform: `translateY(${tripK * 40}px)`}}>
            <TurtelFront x={960} y={930} scale={tScale} t={tc} walking={t < 20.4 && t < 24.8} glasses glassesDown={glassesDown} wink={wink} smug={t < 24.8} shock={t > 24.8 ? 1 : 0} viseme={visemeAt(words, 'turtel', t)} tilt={tilt} />
          </div>
          {/* coconut */}
          {t > 8.7 && t < 10.3 && <Coconut x={coX} y={coY} r={t * 400} />}
          {t > 9.3 && t < 9.7 && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><text x={1020} y={headY - 60} fontSize={70} fontFamily={F} fontWeight={800} fill={C.mustard} stroke={C.charcoal} strokeWidth={6} paintOrder="stroke">BONK</text></svg>}
          {/* Pip orbit */}
          {pipOn && <Pip x={960 + Math.cos(pa) * 260} y={headY + 80 + Math.sin(pa) * 70} scale={0.42} flip={Math.sin(pa) > 0} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />}
          {pipOn && <svg width={1920} height={1080} style={{position: 'absolute'}}>{Array.from({length: 10}).map((_, i) => { const k = ((t - 12.8) * 0.5 + i / 10) % 1; return <ellipse key={i} cx={760 + i * 45 + Math.sin(t * 3 + i) * 20} cy={headY - 100 + k * 500} rx={10} ry={20} fill={[C.brick, '#4A7FB0', C.mustard][i % 3]} transform={`rotate(${t * 120 + i * 40} ${760 + i * 45} ${headY - 100 + k * 500})`} />; })}</svg>}
          {t > 24.8 && t < 25.6 && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={960 + (i - 1.5) * 90 * (1 + (t - 24.8))} cy={930 - (t - 24.8) * 60} r={30 + (t - 24.8) * 60} fill="#EADFC4" opacity={0.8 - (t - 24.8)} />)}</svg>}
          <Foreground camX={0} t={t} />
        </Camera>
      </AbsoluteFill>
      {/* slow-motion drifting leaves (screen space) */}
      <svg width={W} height={H} style={{position: 'absolute', opacity: 0.85}}>
        {Array.from({length: 9}).map((_, i) => { const k = ((t * 0.06 + i / 9) % 1); const x = (i * 137) % W + Math.sin(t * 0.8 + i) * 60; const y = -60 + k * (H + 120); return <ellipse key={i} cx={x} cy={y} rx={22} ry={10} fill={i % 2 ? '#5E9E6E' : '#8DBF7A'} transform={`rotate(${t * 40 + i * 50} ${x} ${y})`} />; })}
      </svg>
      {/* hook + aura counter */}
      {t < 3.6 && <div style={{position: 'absolute', left: 50, right: 50, top: 220, textAlign: 'center', transform: `scale(${pop(t, 0.05, 0.4)}) rotate(-2deg)`}}><span style={{background: '#FBF7EE', padding: '14px 26px', fontFamily: F, fontWeight: 800, fontSize: 78, color: C.charcoal, lineHeight: 1.25, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', filter: 'url(#paper0)'}}>POV: Turtel is <span style={{color: C.brick}}>aura farming</span> 😎</span></div>}
      {t >= 3.6 && (
        <div style={{position: 'absolute', right: 50, top: 130, background: '#1E2A3A', color: '#FFD25A', fontFamily: F, fontWeight: 800, fontSize: 52, padding: '10px 26px', borderRadius: 12, transform: 'rotate(2deg)', boxShadow: '0 6px 0 rgba(0,0,0,0.25)'}}>
          AURA: {COUNT.filter((c) => t >= c[0]).pop()![1]}
        </div>
      )}
      {AURA.map(([s, label, good]) => t > s && t < s + 1.7 && (
        <div key={s} style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: label.includes('∞') ? 150 : 110, color: good ? '#FFD25A' : '#E0453A', transform: `scale(${pop(t, s, 0.35)}) rotate(${good ? -5 : 4}deg) translateY(${-(t - s) * 40}px)`, opacity: iv(t, [s + 1.3, s + 1.7], [1, 0]), textShadow: '6px 6px 0 #2B2B2B, -6px 6px 0 #2B2B2B, 6px -6px 0 #2B2B2B, -6px -6px 0 #2B2B2B, 0 0 40px rgba(255,200,80,0.8)'}}>{label}</div>
      ))}
      <Captions t={t} font={F} words={words} top={1500} size={64} />
      <PaperTexture opacity={0.32} />
      <Finish />
      {cutFlash > 0 && shotIdx > 0 && <AbsoluteFill style={{background: '#fff', opacity: cutFlash * 0.4}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('short3/mix.wav')} />
    </AbsoluteFill>
  );
};
