// "Snooze's Wrapped: 8,760 Hours of Sleep" (Short, 34s = 1020 frames, 1080x1920 vertical).
// 15 dynamic camera shots, vertical framing, rich paper cutout jungle canopy.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Mango} from '../props';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk} from '../ui';
import {Camera, Shot, shotAt} from '../upgrade';
import shortTl from './short-tl.json';

const W = 1080, H = 1920;
const words = shortTl.words as any[];
const {talking, mouthOf} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
const blink = (tc: number) => tc % 3.3 < 0.12;

const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}} width={1} height={1}>{children}</svg>
);

// 15 Vertical Camera Shots
const SHOTS: Shot[] = [
  {from: 0.0, cx: 540, cy: 960, z: 1.0, push: 0.03},
  {from: 2.2, cx: 340, cy: 1350, z: 1.8, push: 0.04}, // Turtel speaks
  {from: 5.0, cx: 540, cy: 750, z: 1.6, push: 0.03},  // Snooze sleeping
  {from: 7.5, cx: 740, cy: 1350, z: 1.9, push: 0.05}, // Zip shouting
  {from: 10.0, cx: 540, cy: 500, z: 1.5, push: 0.04}, // Card stats
  {from: 12.5, cx: 540, cy: 960, z: 1.1, push: 0.02}, // Full scene
  {from: 14.5, cx: 780, cy: 560, z: 1.8, push: 0.03}, // Mango intro
  {from: 16.5, cx: 780, cy: 560, z: 2.2, push: 0.05}, // Mango speaks
  {from: 19.0, cx: 540, cy: 750, z: 1.9, push: 0.03}, // Snooze close-up
  {from: 21.0, cx: 540, cy: 960, z: 1.15, push: 0.02},
  {from: 23.5, cx: 740, cy: 1350, z: 2.2, push: 0.06}, // Zip screaming "Bro moved four meters?!"
  {from: 26.0, cx: 540, cy: 960, z: 1.25, push: 0.03}, // Two shot
  {from: 28.5, cx: 540, cy: 720, z: 2.4, push: 0.04}, // Snooze: "Best year ever."
  {from: 31.0, cx: 540, cy: 960, z: 1.05, push: 0.02}, // Full celebration
  {from: 33.0, cx: 540, cy: 960, z: 0.98, push: 0.01}, // Outro
];

// Vertical Paper Cutout Background
const VerticalJungleBG: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: -200, background: 'linear-gradient(180deg, #D5F5E3 0%, #EAFAF1 40%, #FEF9E7 100%)'}} />
    <Svg>
      {/* Background canopy leaves */}
      <g filter={pb_()}>
        <circle cx={100} cy={200} r={280} fill="#27AE60" opacity={0.7} />
        <circle cx={980} cy={260} r={320} fill="#229954" opacity={0.7} />
        <circle cx={540} cy={100} r={240} fill="#1E8449" opacity={0.6} />

        {/* Thick middle branch where Snooze hangs */}
        <path d="M -100 680 Q 540 760 1180 660" stroke="#784212" strokeWidth={52} fill="none" strokeLinecap="round" />
        <path d="M 380 720 Q 540 790 700 720" stroke="#1E8449" strokeWidth={16} fill="none" />

        {/* Forest floor */}
        <rect x={-100} y={1580} width={1280} height={500} fill="#512E10" />
        <rect x={-100} y={1580} width={1280} height={40} fill="#27AE60" />
      </g>
    </Svg>
  </>
);

// Giant Wrapped Stats Card in Vertical Format
const VerticalStatsCard: React.FC<{t: number}> = ({t}) => {
  const k = iv(t, [0.5, 1.8], [0, 1]);
  return (
    <div style={{position: 'absolute', left: 80, top: 220, width: 920, opacity: k, transform: `scale(${k})`}}>
      <div style={{background: '#FEF9E7', border: '10px solid #F1C40F', borderRadius: 32, padding: '24px 32px', textAlign: 'center', boxShadow: '0 16px 36px rgba(0,0,0,0.18)'}}>
        <div style={{fontFamily: F, fontSize: 36, fontWeight: 900, color: '#D35400'}}>★ 2026 WRAPPED ★</div>
        <div style={{fontFamily: F, fontSize: 62, fontWeight: 900, color: '#2C3E50', marginTop: 4}}>SNOOZE THE SLOTH</div>
        <div style={{fontFamily: F, fontSize: 44, fontWeight: 800, color: '#27AE60', marginTop: 6}}>8,760 / 8,760 HOURS SLEPT</div>
        <div style={{fontFamily: F, fontSize: 32, fontWeight: 800, color: '#E74C3C', marginTop: 4}}>Distance Traveled: 4.2 Meters</div>
      </div>
    </div>
  );
};

export const SnoozeWrappedShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  const cam = shotAt(SHOTS, t);

  const isTurtelTalk = talking('turtel', t);
  const isZipTalk = talking('zip', t);
  const isMangoTalk = talking('mango', t);
  const isSnoozeTalk = talking('snooze', t);

  const zipHop = isZipTalk ? Math.abs(Math.sin(t * 18)) * 26 : 0;
  const cutFlash = cam.since < 0.08 ? 0.2 : 0;
  const fade = iv(t, [33.2, 34.0], [0, 1]);

  return (
    <AbsoluteFill style={{background: '#FEF9E7'}}>
      <PaperDefs />

      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <VerticalJungleBG t={t} />
        <VerticalStatsCard t={t} />

        {/* Snooze hanging upside down from middle branch (Center x=540, y=720) */}
        <Snooze
          x={540}
          y={720}
          mouth={isSnoozeTalk ? mouthOf('snooze', t, pf) : 0}
          reach={t >= 28.0 ? 0.7 : 0}
          scale={1.2}
          t={t}
        />

        {/* Mango hanging from top right branch (Center x=780, y=560) */}
        <Mango
          x={780}
          y={560}
          mouth={isMangoTalk ? mouthOf('mango', t, pf) : 0}
          scale={0.88}
          t={t}
          flip={true}
        />

        {/* Turtel on bottom left (Center x=300, y=1420) */}
        <Turtel
          x={300}
          y={1420}
          mouth={isTurtelTalk ? mouthOf('turtel', t, pf) : 0}
          blink={blink(tc)}
          t={t}
          scale={0.95}
        />

        {/* Zip on bottom right (Center x=780, y=1420) - 480px from Turtel! */}
        <Zip
          x={780}
          y={1420 - zipHop}
          mouth={isZipTalk ? mouthOf('zip', t, pf) : 0}
          running={zipHop > 0}
          t={t}
          scale={0.95}
          flip={true}
        />
      </Camera>

      {/* Captions styled for vertical mobile */}
      <Captions t={t} font={F} words={words} />

      <PaperTexture opacity={0.3} />
      <Finish />

      {cutFlash > 0 && (
        <AbsoluteFill style={{background: '#FFF', opacity: cutFlash, pointerEvents: 'none'}} />
      )}
      {fade > 0 && (
        <AbsoluteFill style={{background: '#000', opacity: fade, pointerEvents: 'none'}} />
      )}

      <Audio src={staticFile('wrapped/short-mix.wav')} />
    </AbsoluteFill>
  );
};

// Short Vertical Thumbnail (720x1280) - Rule 6 compliant: vertical, clear bold text, no broken emojis!
export const SnoozeWrappedThumb: React.FC = () => {
  BOIL = 0;
  return (
    <AbsoluteFill style={{background: '#FEF9E7'}}>
      <PaperDefs />
      <Camera W={720} H={1280} cx={540} cy={960} z={0.68}>
        <VerticalJungleBG t={0} />

        {/* Big Snooze sleeping peacefully */}
        <Snooze x={540} y={780} mouth={0.2} reach={0.5} scale={1.4} t={0} />

        {/* Turtel and Zip below */}
        <Turtel x={260} y={1440} mouth={0.3} blink={false} t={0} scale={1.0} />
        <Zip x={820} y={1440} mouth={0.8} t={0} scale={1.0} flip={true} shock={0.8} />
      </Camera>

      {/* Top Banner */}
      <div style={{position: 'absolute', left: 40, top: 60, right: 40, background: '#C0392B', padding: '16px 20px', borderRadius: 20, textAlign: 'center', filter: 'url(#paper0)', boxShadow: '0 8px 20px rgba(0,0,0,0.25)'}}>
        <div style={{fontFamily: F, fontWeight: 900, fontSize: 44, color: '#FFF'}}>
          JUNGLE WRAPPED 2026
        </div>
      </div>

      {/* Bottom Bold Punchline */}
      <div style={{position: 'absolute', left: 30, bottom: 80, right: 30, background: '#F1C40F', padding: '18px 24px', borderRadius: 24, textAlign: 'center', filter: 'url(#paper0)', boxShadow: '0 8px 24px rgba(0,0,0,0.3)'}}>
        <div style={{fontFamily: F, fontWeight: 900, fontSize: 52, color: '#6E2C00'}}>
          8,760 HOURS OF SLEEP?!
        </div>
        <div style={{fontFamily: F, fontWeight: 800, fontSize: 32, color: '#900C3F', marginTop: 4}}>
          A PERFECT 100% SCORE!
        </div>
      </div>

      <PaperTexture opacity={0.3} />
    </AbsoluteFill>
  );
};
