// Short: "Things in the Jungle That Just Make Sense" (vertical 1080x1920)
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {JungleMorning} from '../jungle';
import {Turtel, Zip} from '../characters';
import {Mango, Bamboo} from '../props';
import {Snooze, Snail} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);

const SHOTS: Shot[] = [
  {from: 0, cx: 960, cy: 620, z: 2.3, push: 0.04},      // 1 Turtel vlog selfie intro
  {from: 2.8, cx: 860, cy: 820, z: 2.2, push: 0.03},    // 2 Snooze speed lane + snail zoom
  {from: 7.2, cx: 960, cy: 560, z: 2.5, push: 0.04},    // 3 Mango hoard in tree
  {from: 13.2, cx: 960, cy: 750, z: 1.8},               // 4 Zip hyper wind-down + bonk
  {from: 19.4, cx: 960, cy: 720, z: 2.2},               // 5 Turtel stress shell retract
  {from: 24.8, cx: 960, cy: 650, z: 2.6, push: 0.05},   // 6 Sunglasses pop & loop
];

// Coconut prop falling
const FallingCoconut: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => {
  const boil = useBoil();
  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g filter={`url(#paper${boil})`} transform={`translate(${x} ${y}) rotate(${r})`}>
        <circle r={34} fill="#6B4226" />
        <circle cx={-10} cy={-8} r={5} fill="#3E2412" />
        <circle cx={8} cy={-10} r={5} fill="#3E2412" />
        <circle cx={0} cy={6} r={5} fill="#3E2412" />
      </g>
    </svg>
  );
};

// Hand-drawn paper Speed Lane sign
const SpeedLaneSign: React.FC<{x: number; y: number}> = ({x, y}) => {
  const boil = useBoil();
  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y})`} filter={`url(#paper${boil})`}>
        <rect x={-8} y={-140} width={16} height={140} fill="#5A3E2A" />
        <polygon points="-85,-200 85,-200 75,-130 -75,-130" fill="#E9B44C" />
        <text
          x={0}
          y={-170}
          fontFamily={F}
          fontWeight={800}
          fontSize={22}
          fill={C.charcoal}
          textAnchor="middle"
        >
          SPEED LANE
        </text>
        <text
          x={0}
          y={-145}
          fontFamily={F}
          fontWeight={800}
          fontSize={16}
          fill={C.brick}
          textAnchor="middle"
        >
          MAX 1 CM/H
        </text>
      </g>
    </svg>
  );
};

export const MakeSenseShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const boil = useBoil();

  const cam = shotAt(SHOTS, t);

  // Screen shake on Zip crash (18.9s) and coconut hit (22.2s)
  const bonkImpact = t >= 18.9 && t <= 19.2;
  const coconutPing = t >= 22.2 && t <= 22.4;
  const shake = bonkImpact ? Math.sin(t * 120) * 14 : coconutPing ? Math.sin(t * 90) * 8 : 0;

  // Turtel shell retraction (19.5 - 24.8s)
  // 21.6s is schwoop: head retracts down inside shell
  const retractP = iv(t, [21.5, 21.8], [0, 1], Easing.inOut(Easing.quad)) * iv(t, [24.8, 25.1], [1, 0]);
  const isRetracted = retractP >= 0.95;

  // Coconut physics
  // Falls from y: 0 to y: 880 (shell top) between 21.7 and 22.2s, then bounces away to y: 960, x: 1200
  const cocoFall = iv(t, [21.7, 22.2], [100, 840], Easing.in(Easing.quad));
  const cocoBounceX = iv(t, [22.2, 23.2], [960, 1260]);
  const cocoBounceY = iv(t, [22.2, 22.6, 23.2], [840, 680, 1020]);
  const cocoX = t < 22.2 ? 960 : cocoBounceX;
  const cocoY = t < 22.2 ? cocoFall : cocoBounceY;

  // Snail speeding in scene 2 (t: 4.2 - 6.8s)
  const snailX = iv(t, [4.2, 5.8], [200, 1500], Easing.in(Easing.quad));

  // Zip hyper run in scene 4 (13.2 - 18.9s)
  const zipAngle = (t * 16) % (Math.PI * 2);
  const zipX = 960 + Math.cos(zipAngle) * 220;
  const zipY = 920 + Math.sin(zipAngle) * 35;
  const zipCrashed = t >= 18.9 && t < 19.4;

  // Mouth visemes
  const vTurtel = visemeAt(words, 'turtel', t);
  const vMango = visemeAt(words, 'mango', t);
  const vZip = visemeAt(words, 'zip', t);
  const vSnooze = visemeAt(words, 'snooze', t);

  // Top Hook Banner (0.0 - 2.8s)
  const hookBanner = pop(t, 0.2, 0.4) * iv(t, [2.6, 2.8], [1, 0]);

  // Outro glasses on Turtel
  const glassesOn = t >= 25.0;

  return (
    <AbsoluteFill style={{background: '#FDF3E3'}}>
      <PaperDefs />

      {/* Virtual Camera */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
        <JungleMorning camX={cam.cx - 960} t={t} />

        {/* --- SCENE 1 & 5 & 6: Turtel Vlog & Shell Defense --- */}
        {(t < 2.8 || t >= 19.4) && (
          <div style={{position: 'absolute', left: 0, top: 0}}>
            {/* Turtel Front-facing */}
            <TurtelFront
              x={960}
              y={940}
              scale={0.92}
              t={tc}
              viseme={vTurtel}
              glasses={glassesOn}
              smug={glassesOn}
              blink={!isRetracted && tc % 3.3 < 0.15}
            />

            {/* Selfie stick held in hand during Intro (0.0 - 2.8s) */}
            {t < 2.8 && (
              <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
                <g transform="translate(1080 840)" filter={`url(#paper${boil})`}>
                  <line x1={0} y1={0} x2={160} y2={-190} stroke="#5A7840" strokeWidth={10} strokeLinecap="round" />
                  {/* Phone / camera holder */}
                  <rect x={140} y={-230} width={40} height={50} rx={8} fill={C.charcoal} transform="rotate(25 160 -205)" />
                  <circle cx={160} cy={-205} r={10} fill="#6DAA74" />
                </g>
              </svg>
            )}

            {/* Falling / Bouncing Coconut in Scene 5 */}
            {t >= 21.7 && t <= 23.5 && (
              <FallingCoconut x={cocoX} y={cocoY} r={t * 360} />
            )}
          </div>
        )}

        {/* --- SCENE 2: Snooze vs Snail (2.8 - 7.2s) --- */}
        {t >= 2.8 && t < 7.2 && (
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <SpeedLaneSign x={520} y={940} />

            {/* Snooze crawling at 0.1mm / sec */}
            <Snooze
              x={680 + (t - 2.8) * 4}
              y={940}
              scale={0.82}
              reach={Math.sin(t * 3) * 0.4}
              mouth={mouthOf('snooze', t, pf)}
              t={tc}
            />

            {/* Snail speeding past with speed ghosts */}
            {t >= 4.2 && t <= 6.2 && (
              <>
                {[3, 2, 1].map((k) => (
                  <Snail
                    key={k}
                    x={snailX - k * 140}
                    y={940}
                    scale={0.9}
                    ghost={0.15 * (4 - k)}
                  />
                ))}
                <Snail x={snailX} y={940} scale={0.9} />
              </>
            )}
          </div>
        )}

        {/* --- SCENE 3: Mango's Lost & Found (7.2 - 13.2s) --- */}
        {t >= 7.2 && t < 13.2 && (
          <div style={{position: 'absolute', left: 0, top: 0}}>
            {/* Tree Branch */}
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              <g filter={`url(#paper${boil})`} transform="translate(680 720)">
                <path d="M -200 40 Q 200 -20 500 50 L 500 90 Q 200 20 -200 80 Z" fill="#6A4E32" />
              </g>
            </svg>

            {/* Mango with Stolen Goods */}
            <Mango
              x={960}
              y={700}
              scale={0.88}
              flip={false}
              mouth={mouthOf('mango', t, pf)}
              t={tc}
            />

            {/* Stolen pile: bananas, sunglasses, carrot */}
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              <g transform="translate(1060 670)" filter={`url(#paper${boil})`}>
                {/* 3 Bananas */}
                <path d="M 0 0 Q 30 -20 60 0 Q 30 10 0 0 Z" fill="#E9B44C" />
                <path d="M 10 12 Q 40 -8 70 12 Q 40 22 10 12 Z" fill="#E9B44C" />
                <path d="M -10 22 Q 20 2 50 22 Q 20 32 -10 22 Z" fill="#E9B44C" />
                {/* Carrot */}
                <polygon points="20,15 70,5 65,30" fill="#E05520" />
                {/* Sunglasses */}
                <rect x={-40} y={-20} width={45} height={20} rx={6} fill={C.charcoal} />
              </g>
            </svg>
          </div>
        )}

        {/* --- SCENE 4: Zip Bedtime Routine (13.2 - 19.4s) --- */}
        {t >= 13.2 && t < 19.4 && (
          <div style={{position: 'absolute', left: 0, top: 0}}>
            {/* Bamboo stalk in center */}
            <Bamboo x={960} y={960} height={450} scale={1.2} />

            {/* Soft bush on right for crash */}
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              <g transform="translate(1220 950)" filter={`url(#paper${boil})`}>
                <ellipse cx={0} cy={-50} rx={120} ry={70} fill="#4E7840" />
                <ellipse cx={-40} cy={-70} rx={80} ry={60} fill="#5E8F50" />
                <ellipse cx={40} cy={-70} rx={80} ry={60} fill="#5E8F50" />
              </g>
            </svg>

            {/* Zip running crazy in circles before 18.9s */}
            {!zipCrashed && (
              <>
                {[3, 2, 1].map((k) => (
                  <Zip
                    key={k}
                    x={zipX - k * 35}
                    y={zipY}
                    scale={0.7}
                    running={true}
                    ghost={0.12 * (4 - k)}
                    t={t}
                  />
                ))}
                <Zip
                  x={zipX}
                  y={zipY}
                  scale={0.7}
                  running={true}
                  mouth={mouthOf('zip', t, pf)}
                  t={t}
                />
              </>
            )}

            {/* Crashed head-first in bush with stars */}
            {zipCrashed && (
              <g transform="translate(1180 940) rotate(65)">
                <Zip x={0} y={0} scale={0.7} shock={1} t={tc} />
                <Stars x={-30} y={-160} t={t} r={75} />
              </g>
            )}
          </div>
        )}
      </Camera>

      {/* Top Hook Banner (0.0 - 2.8s) */}
      {hookBanner > 0 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 170,
            transform: `translateX(-50%) scale(${hookBanner}) rotate(-1deg)`,
            background: C.cream,
            color: C.charcoal,
            fontFamily: F,
            fontWeight: 800,
            fontSize: 44,
            letterSpacing: -1,
            padding: '12px 30px',
            borderRadius: 16,
            filter: 'url(#paper0)',
            boxShadow: '0 8px 24px rgba(40,25,10,0.2)',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          THINGS IN THE JUNGLE THAT <span style={{color: C.brick}}>JUST MAKE SENSE</span> 🌴
        </div>
      )}

      {/* Word-level captions with marker underline */}
      <Captions t={t} font={F} words={words} top={1520} size={64} />

      {/* Audio mix */}
      <Audio src={staticFile('short8/mix.wav')} />

      {/* Paper texture & finish */}
      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};

/**
 * HIGH-IMPACT THUMBNAIL (1280x720)
 * Maximum CTR design:
 * - Left: Turtel inside his shell with just sunglasses peeking out, completely chill
 * - Right: Zip vibrating with crazy wide eyes & Mango with stolen bananas in chaos
 * - Bold 2-word title: "JUNGLE LOGIC?!"
 * - Badge: "💀 100% ACCURATE"
 */
export const MakeSenseThumb: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#FAF0DC', overflow: 'hidden'}}>
      <PaperDefs />
      <JungleMorning camX={0} t={0} />

      {/* Warm mustard burst behind Turtel */}
      <svg style={{position: 'absolute', left: 160, top: 120, width: 450, height: 450}}>
        <circle cx={225} cy={225} r={200} fill={C.mustard} opacity={0.7} filter="url(#paper0)" />
      </svg>

      {/* Left: Turtel with Sunglasses */}
      <div style={{position: 'absolute', left: 180, top: 220}}>
        <TurtelFront x={0} y={380} scale={1.25} glasses={true} smug={true} t={0} />
      </div>

      {/* Right: Zip in hyper panic */}
      <div style={{position: 'absolute', left: 740, top: 380}}>
        <Zip x={0} y={0} scale={0.9} running={false} shock={1} t={0} />
        <Sweat x={40} y={-220} t={0} s={1.6} />
      </div>

      {/* Far Right: Mango with Stolen Bananas */}
      <div style={{position: 'absolute', left: 1040, top: 410}}>
        <Mango x={0} y={0} scale={0.95} flip={true} shock={1} t={0} />
        {/* Stolen banana in hand */}
        <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
          <g transform="translate(-40 -90)" filter="url(#paper0)">
            <path d="M 0 0 Q 35 -25 70 0 Q 35 12 0 0 Z" fill="#E9B44C" />
          </g>
        </svg>
      </div>

      {/* Top Bold Headline */}
      <div
        style={{
          position: 'absolute',
          left: 55,
          top: 45,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 105,
          lineHeight: 0.95,
          color: C.cream,
          WebkitTextStroke: `16px ${C.charcoal}`,
          paintOrder: 'stroke fill',
          transform: 'rotate(-3deg)',
          filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.4))',
        }}
      >
        JUNGLE<br />
        <span style={{color: C.mustard}}>LOGIC?!</span>
      </div>

      {/* Red Badge */}
      <div
        style={{
          position: 'absolute',
          left: 55,
          top: 255,
          background: C.brick,
          color: C.cream,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 32,
          padding: '8px 24px',
          borderRadius: 12,
          filter: 'url(#paper0)',
          transform: 'rotate(-2deg)',
          boxShadow: '0 6px 16px rgba(0,0,0,0.3)',
        }}
      >
        💀 100% ACCURATE
      </div>

      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};
