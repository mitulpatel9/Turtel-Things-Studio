// Short: "Leo vs the Butterfly" (vertical 1080x1920)
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {MountainWorld, HideRock} from './MountainWorld';
import {Leo, LeoMood} from '../cast/Leo';
import {Butterfly} from '../cast/Butterfly';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);

const SHOTS: Shot[] = [
  {from: 0, cx: 960, cy: 740, z: 1.85, push: 0.04},     // 1 Wide: Leo roaring on mountain peak
  {from: 4.1, cx: 960, cy: 720, z: 2.3, push: 0.05},   // 2 Medium: Butterfly floats in, smug Leo
  {from: 8.8, cx: 960, cy: 550, z: 3.3, push: 0.08},   // 3 Close-up: Butterfly zips, Leo panics & swats
  {from: 14.8, cx: 1040, cy: 750, z: 2.2, push: 0.04}, // 4 Medium: Hiding behind rock, "tactical"
  {from: 19.4, cx: 960, cy: 600, z: 3.0, push: 0.12},  // 5 Extreme Close-up: Butterfly lands on nose, melt!
  {from: 22.2, cx: 960, cy: 750, z: 1.8},              // 6 Wide: Faints like a plank, thud + dust
  {from: 24.4, cx: 960, cy: 700, z: 2.5, push: 0.05},  // 7 Medium: Pops up with sunglasses, "I meant to do that"
];

// Shockwave rings for the roar
const RoarRings: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0.4 || t > 3.2) return null;
  const boil = useBoil();
  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      {[0, 0.4, 0.8].map((offset, i) => {
        const ringT = (t - 0.4 - offset) % 1.2;
        if (ringT < 0) return null;
        const r = ringT * 220;
        const op = Math.max(0, 1 - ringT / 1.1);
        return (
          <ellipse
            key={i}
            cx={x + ringT * 120}
            cy={y}
            rx={r * 0.4}
            ry={r}
            stroke="#FFE175"
            strokeWidth={14}
            fill="none"
            opacity={op}
            filter={`url(#paper${boil})`}
          />
        );
      })}
    </svg>
  );
};

// Impact Dust Puff when Leo faints
const DustPuff: React.FC<{x: number; y: number; t: number; t0: number}> = ({x, y, t, t0}) => {
  const dt = t - t0;
  if (dt < 0 || dt > 0.8) return null;
  const boil = useBoil();
  const s = dt * 1.8;
  const op = Math.max(0, 1 - dt / 0.8);
  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} filter={`url(#paper${boil})`}>
        <circle cx={-60} cy={-20} r={35} fill="#E2D4BE" />
        <circle cx={-20} cy={-40} r={45} fill="#EFE5D3" />
        <circle cx={40} cy={-25} r={38} fill="#E2D4BE" />
        <circle cx={80} cy={-15} r={28} fill="#EFE5D3" />
      </g>
    </svg>
  );
};

export const LeoShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  const cam = shotAt(SHOTS, t);

  // Camera Shake
  const roaring = t >= 0.4 && t <= 3.2;
  const panicSwat = t >= 9.6 && t <= 12.8;
  const impactThud = t >= 23.1 && t <= 23.35;
  const shake = roaring
    ? Math.sin(t * 85) * 8
    : panicSwat
    ? Math.sin(t * 110) * 12
    : impactThud
    ? Math.sin(t * 90) * 16
    : 0;

  // Leo animation states
  let mood: LeoMood = 'proud';
  let shock = 0;
  let melt = 0;
  let swat = 0;
  let faint = 0;
  let glasses = false;
  let leoX = 960;
  let leoY = 960;
  let leoScale = 0.88;

  if (t < 4.1) {
    mood = 'proud';
  } else if (t < 8.8) {
    mood = 'smug';
  } else if (t < 14.8) {
    mood = 'scared';
    shock = 1;
    swat = panicSwat ? (t * 6) % 1 : 0;
  } else if (t < 19.4) {
    // Behind rock
    mood = 'scared';
    shock = 0.6;
    leoX = 1120;
    leoY = 970;
  } else if (t < 22.2) {
    // Butterfly on nose
    mood = 'melt';
    melt = iv(t, [19.5, 20.8], [0, 1], Easing.out(Easing.quad));
  } else if (t < 24.2) {
    // Faint
    mood = 'faint';
    faint = iv(t, [22.4, 23.15], [0, 1], Easing.in(Easing.quad));
  } else {
    // Recovered with sunglasses
    mood = 'cool';
    glasses = true;
    leoScale = 0.92;
  }

  // Butterfly position
  let bX = 1600;
  let bY = 400;
  let bScale = 0.65;
  let bFlap = t * 7;
  let bRot = 0;
  let bSmear = false;
  let bVisible = true;

  if (t < 3.8) {
    bVisible = false;
  } else if (t < 8.8) {
    // Flutter in gently from top right to hover near Leo
    const p = iv(t, [3.8, 6.2], [0, 1], Easing.out(Easing.cubic));
    bX = iv(p, [0, 1], [1500, 1180]) + Math.sin(t * 4) * 25;
    bY = iv(p, [0, 1], [300, 680]) + Math.cos(t * 5) * 20;
    bRot = -12 + Math.sin(t * 4) * 10;
  } else if (t < 14.8) {
    // Rapid zip right at Leo's face!
    bSmear = true;
    const p = iv(t, [8.8, 9.6], [0, 1], Easing.inOut(Easing.quad));
    bX = iv(p, [0, 1], [1180, 880]) + Math.sin(t * 16) * 35;
    bY = iv(p, [0, 1], [680, 520]) + Math.cos(t * 14) * 30;
    bRot = 35 + Math.sin(t * 14) * 25;
  } else if (t < 19.4) {
    // Hovering above the rock looking for Leo
    bX = 1040 + Math.sin(t * 3) * 30;
    bY = 620 + Math.cos(t * 4) * 25;
    bRot = Math.sin(t * 3) * 15;
  } else if (t < 22.4) {
    // Descend and land right on Leo's nose! (Leo's nose tip in world coords is around ~1020, 755 in close up)
    const p = iv(t, [19.4, 20.4], [0, 1], Easing.out(Easing.quad));
    // Nose point when head is at (leoX + 70, leoY - 200) -> (960 + 70, 960 - 200) = (1030, 760)
    bX = iv(p, [0, 1], [1040, 1030]);
    bY = iv(p, [0, 1], [620, 785]);
    bFlap = p >= 1 ? 0.1 : t * 6; // stop flapping once landed
    bScale = 0.55;
  } else {
    // Flutters away triumphantly into the sky
    const p = iv(t, [22.4, 26.0], [0, 1], Easing.in(Easing.quad));
    bX = iv(p, [0, 1], [1030, 1400]) + Math.sin(t * 5) * 20;
    bY = iv(p, [0, 1], [785, 200]) + Math.cos(t * 4) * 15;
    bRot = 20;
  }

  // Mouth & viseme
  const v = visemeAt(words, 'leo', t);
  const m = mouthOf('leo', t, pf);

  // Top Hook Banner (only active 0.0 - 3.8s)
  const hookBanner = pop(t, 0.2, 0.4) * iv(t, [3.8, 4.1], [1, 0]);

  return (
    <AbsoluteFill style={{background: '#FDF3E3'}}>
      <PaperDefs />

      {/* Virtual Camera */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
        <MountainWorld t={tc} camX={cam.cx - 960} />

        {/* Roar shockwaves */}
        <RoarRings x={1030} y={760} t={t} />

        {/* Leo */}
        <Leo
          x={leoX}
          y={leoY}
          scale={leoScale}
          mood={mood}
          mouth={m}
          viseme={v}
          shock={shock}
          melt={melt}
          swat={swat}
          faint={faint}
          glasses={glasses}
          t={tc}
        />

        {/* Sweat drops during panic */}
        {panicSwat && <Sweat x={920} y={540} t={t} s={1.5} />}
        {panicSwat && <Sweat x={1120} y={520} t={t + 0.5} s={1.3} />}

        {/* Rock prop in Scene 4 */}
        {t >= 14.2 && t <= 20.0 && <HideRock x={1080} y={970} scale={1.1} />}

        {/* Dust puff on faint impact */}
        <DustPuff x={960} y={950} t={t} t0={23.1} />

        {/* Stars when fainted */}
        {t >= 23.2 && t <= 24.3 && <Stars x={1030} y={780} t={t} r={90} />}

        {/* The Butterfly */}
        {bVisible && (
          <Butterfly
            x={bX}
            y={bY}
            scale={bScale}
            flap={bFlap}
            rot={bRot}
            smear={bSmear}
          />
        )}
      </Camera>

      {/* Top Hook Banner (Fewer text labels rule: at most 1 per 20s, only at hook) */}
      {hookBanner > 0 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 170,
            transform: `translateX(-50%) scale(${hookBanner}) rotate(-1.5deg)`,
            background: C.cream,
            color: C.charcoal,
            fontFamily: F,
            fontWeight: 800,
            fontSize: 48,
            letterSpacing: -1,
            padding: '14px 34px',
            borderRadius: 16,
            filter: `url(#paper0)`,
            boxShadow: '0 8px 24px rgba(40,25,10,0.18)',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          POV: THE <span style={{color: C.brick}}>BRAVEST LION</span> IN THE JUNGLE 🦁
        </div>
      )}

      {/* Word-level captions with marker underline */}
      <Captions t={t} font={F} words={words} top={1520} size={64} />

      {/* Audio bed + voices + sfx */}
      <Audio src={staticFile('short6/mix.wav')} />

      {/* Handmade Paper Texture & Film Grain Finish */}
      <PaperTexture opacity={0.35} />
      <Finish />
    </AbsoluteFill>
  );
};

export const LeoThumb: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#EFC5A4', overflow: 'hidden'}}>
      <PaperDefs />
      <MountainWorld t={0} camX={0} />

      {/* Giant expressive Leo face, cross-eyed melting */}
      <Leo
        x={680}
        y={960}
        scale={1.5}
        mood="melt"
        melt={1}
        t={0}
      />
      {/* Butterfly right on the nose */}
      <Butterfly x={785} y={670} scale={1.0} flap={0.2} rot={-15} />

      {/* High contrast thumbnail text */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: 140,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 120,
          lineHeight: 0.95,
          color: C.cream,
          WebkitTextStroke: `18px ${C.charcoal}`,
          paintOrder: 'stroke fill',
          transform: 'rotate(-3deg)',
        }}
      >
        BRAVEST<br />
        <span style={{color: C.mustard}}>LION?!</span>
      </div>

      <PaperTexture opacity={0.35} />
      <Finish />
    </AbsoluteFill>
  );
};
