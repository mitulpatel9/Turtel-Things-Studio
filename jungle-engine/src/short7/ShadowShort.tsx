// Short: "Guess the Jungle Animal by Its Shadow" (vertical 1080x1920)
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {CaveStage} from './CaveStage';
import {ShadowViper, ShadowMonster, ShadowLump} from './ShadowSilhouettes';
import {Turtel, Zip} from '../characters';
import {Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Sweat} from '../upgrade';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);

const SHOTS: Shot[] = [
  {from: 0, cx: 960, cy: 680, z: 2.1, push: 0.04},     // 1 Medium on Pip & screen (Round 1 shadow)
  {from: 3.6, cx: 780, cy: 820, z: 2.6},               // 2 Close on Zip buzzing in
  {from: 6.2, cx: 960, cy: 840, z: 2.3, push: 0.05},   // 3 Reveal: Turtel neck stretch
  {from: 8.2, cx: 960, cy: 650, z: 2.0},               // 4 Wide: Monster shadow, Mango & Zip panic
  {from: 13.0, cx: 960, cy: 520, z: 3.2, push: 0.08},  // 5 Extreme Close-Up: Pip holding twigs
  {from: 15.5, cx: 960, cy: 660, z: 2.0},              // 6 Final Round screen, guesses
  {from: 21.8, cx: 960, cy: 600, z: 2.8, push: 0.12},  // 7 Push-in on shadow silence ticking
  {from: 24.8, cx: 960, cy: 620, z: 2.7},              // 8 Reveal: Snooze dangling asleep
  {from: 27.2, cx: 960, cy: 680, z: 2.3, push: 0.04},  // 9 Pip facepalm & loop
];

// Little paper game-show buzzer desk
const BuzzerDesk: React.FC<{x: number; y: number; pressed?: boolean}> = ({x, y, pressed = false}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y})`} filter={f}>
        {/* Wooden Pod */}
        <polygon points="-45,0 45,0 35,-65 -35,-65" fill="#5A3E2A" />
        <rect x={-35} y={-72} width={70} height={12} rx={4} fill="#8B5E3C" />
        {/* Red Buzzer Button */}
        <ellipse cx={0} cy={-76 + (pressed ? 4 : 0)} rx={18} ry={8} fill={C.brick} />
      </g>
    </svg>
  );
};

export const ShadowShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  const cam = shotAt(SHOTS, t);

  // Screen shake on monster roar and buzzer hits
  const monsterShake = t >= 8.4 && t <= 11.4;
  const buzzerShake = (t >= 3.6 && t <= 3.8) || (t >= 18.5 && t <= 18.7) || (t >= 20.1 && t <= 20.3);
  const shake = monsterShake ? Math.sin(t * 90) * 12 : buzzerShake ? Math.sin(t * 120) * 8 : 0;

  // Active round state
  const isRound1 = t < 8.2;
  const isRound2 = t >= 8.2 && t < 15.5;
  const isRound3 = t >= 15.5;

  // Top banner pop
  const hookBanner = pop(t, 0.2, 0.4) * iv(t, [3.4, 3.6], [1, 0]);

  // Round label badges (small & unobtrusive)
  const roundTag = isRound1 ? 'ROUND 1' : isRound2 ? 'ROUND 2' : 'FINAL ROUND';

  return (
    <AbsoluteFill style={{background: '#18110B'}}>
      <PaperDefs />

      {/* Virtual Camera */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
        <CaveStage t={tc} flicker={Math.sin(t * 14) * 0.5} />

        {/* --- ROUND 1 SHADOW (0.0 - 6.2s) --- */}
        {t < 6.2 && <ShadowViper t={tc} x={960} y={620} scale={0.95} />}

        {/* Reveal 1: Turtel stretching neck (6.2 - 8.2s) */}
        {t >= 6.2 && t < 8.2 && (
          <>
            <Turtel x={960} y={900} scale={0.75} t={tc} surprised={0.6} mouth={mouthOf('turtel', t, pf)} />
            {/* Strawberry on leaf */}
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              <g transform="translate(1120 730)">
                <ellipse cx={0} cy={0} rx={16} ry={22} fill={C.brick} />
                <path d="M -8 -20 L 0 -26 L 8 -20 Z" fill={C.leaf} />
              </g>
            </svg>
          </>
        )}

        {/* --- ROUND 2 SHADOW: The Giant Monster (8.2 - 13.0s) --- */}
        {t >= 8.2 && t < 13.0 && <ShadowMonster t={tc} x={960} y={540} scale={0.88} />}

        {/* Reveal 2: Tiny Pip holding twigs in front of candle (13.0 - 15.5s) */}
        {t >= 13.0 && t < 15.5 && (
          <g transform="translate(960 620)">
            <Pip x={0} y={0} scale={1.2} t={tc} flap={Math.sin(t * 6) * 4} mouth={mouthOf('pip', t, pf)} />
            {/* Twigs in claws */}
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              <line x1={-30} y1={-40} x2={-60} y2={-110} stroke="#543824" strokeWidth={6} strokeLinecap="round" />
              <line x1={30} y1={-40} x2={60} y2={-110} stroke="#543824" strokeWidth={6} strokeLinecap="round" />
            </svg>
          </g>
        )}

        {/* --- ROUND 3 SHADOW: The Mystery Lump (15.5 - 24.8s) --- */}
        {t >= 15.5 && t < 24.8 && <ShadowLump t={tc} x={960} y={520} scale={0.92} />}

        {/* Reveal 3: Snooze dangling upside down asleep (24.8 - 30.0s) */}
        {t >= 24.8 && (
          <g transform="translate(960 620)">
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              {/* Wooden branch */}
              <rect x={-320} y={-220} width={640} height={32} rx={12} fill="#543824" />
            </svg>
            <div style={{position: 'absolute', left: -90, top: -40, transform: 'rotate(180deg)'}}>
              <Snooze x={0} y={0} scale={0.75} mouth={mouthOf('snooze', t, pf)} t={tc} />
            </div>
            {/* Drool drip */}
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              <ellipse cx={-5} cy={120 + ((t * 40) % 60)} rx={4} ry={7} fill="#B0D8FF" opacity={0.8} />
            </svg>
          </g>
        )}

        {/* Contestants: Zip and Mango at buzzer desks */}
        {/* Zip on Left */}
        <g transform="translate(680 920)">
          <Zip
            x={0}
            y={0}
            scale={0.52}
            running={false}
            t={tc}
            shock={monsterShake ? 1 : 0}
            mouth={mouthOf('zip', t, pf)}
          />
          <BuzzerDesk x={70} y={0} pressed={t >= 3.6 && t <= 4.0} />
          {monsterShake && <Sweat x={20} y={-180} t={t} s={1.3} />}
        </g>

        {/* Mango on Right */}
        <g transform="translate(1240 920)">
          <Mango
            x={0}
            y={0}
            scale={0.58}
            flip={true}
            t={tc}
            shock={monsterShake ? 1 : 0}
            mouth={mouthOf('mango', t, pf)}
          />
          <BuzzerDesk x={-70} y={0} pressed={t >= 8.8 && t <= 9.2} />
          {monsterShake && <Sweat x={-20} y={-180} t={t} s={1.3} />}
        </g>

        {/* Pip Game Show Host (Present in Scenes 1, 6, 9) */}
        {(t < 3.6 || (t >= 15.5 && t < 18.5) || t >= 27.2) && (
          <g transform="translate(960 880)">
            <Pip
              x={0}
              y={0}
              scale={0.7}
              t={tc}
              flap={Math.sin(t * 8) * 6}
              mouth={mouthOf('pip', t, pf)}
            />
            {/* Tiny microphone */}
            <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
              <rect x={18} y={-70} width={6} height={40} rx={2} fill="#888" />
              <circle cx={21} cy={-75} r={8} fill="#222" />
            </svg>
          </g>
        )}
      </Camera>

      {/* Top Hook Banner (Only active at the hook 0.0 - 3.4s) */}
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
            fontSize: 48,
            letterSpacing: -1,
            padding: '12px 32px',
            borderRadius: 16,
            filter: `url(#paper0)`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          GUESS THE ANIMAL BY ITS SHADOW! 🔦
        </div>
      )}

      {/* Minimal Round Indicator Badge (Top Left, strictly within safe zone) */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          top: 110,
          background: C.brick,
          color: C.cream,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 28,
          padding: '6px 18px',
          borderRadius: 8,
          filter: 'url(#paper0)',
        }}
      >
        {roundTag}
      </div>

      {/* Word-level captions with marker underline */}
      <Captions t={t} font={F} words={words} top={1520} size={64} />

      {/* Audio mix */}
      <Audio src={staticFile('short7/mix.wav')} />

      {/* Paper texture & finish */}
      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};

/**
 * HIGH-IMPACT THUMBNAIL (1280x720)
 * Designed for maximum CTR:
 * - Bright golden spotlight on dark cave wall
 * - Mysterious shadow with giant glowing "?"
 * - Zip & Mango in MAX shock reaction pointing at it
 * - Huge bold title: "GUESS WHO?!"
 */
export const ShadowThumb: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#1F160E', overflow: 'hidden'}}>
      <PaperDefs />

      {/* Dramatic Warm Spotlight Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 62% 48%, rgba(255, 205, 95, 0.45) 0%, rgba(210, 140, 40, 0.15) 50%, rgba(0,0,0,0) 80%)',
        }}
      />

      {/* Cave Stalactites Top */}
      <svg style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 180}}>
        <g fill="#2B1E14" filter="url(#paper0)">
          <polygon points="0,0 80,120 160,0" />
          <polygon points="200,0 300,150 400,0" />
          <polygon points="500,0 620,130 740,0" />
          <polygon points="850,0 960,160 1070,0" />
          <polygon points="1120,0 1200,110 1280,0" />
        </g>
      </svg>

      {/* Central Backlit Shadow Projection Screen */}
      <div
        style={{
          position: 'absolute',
          left: 440,
          top: 100,
          width: 580,
          height: 440,
          background: '#FFF3DB',
          borderRadius: 24,
          border: '10px solid #5A4432',
          boxShadow: '0 0 60px rgba(255, 210, 110, 0.5)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'url(#paper0)',
        }}
      >
        {/* The Mysterious Shadow with Question Mark */}
        <div style={{transform: 'scale(0.85) translate(0px, 30px)'}}>
          <ShadowLump t={0} x={280} y={200} scale={0.9} />
          {/* Big Glowing Question Mark inside shadow */}
          <div
            style={{
              position: 'absolute',
              left: 240,
              top: 130,
              fontFamily: F,
              fontWeight: 800,
              fontSize: 140,
              color: C.mustard,
              textShadow: '0 0 20px rgba(255, 210, 60, 0.9), 0 0 40px rgba(255, 180, 20, 0.6)',
              transform: 'rotate(-5deg)',
            }}
          >
            ?
          </div>
        </div>
      </div>

      {/* Left Foreground: Zip in SHOCK */}
      <g transform="translate(180 580)">
        <Zip x={0} y={0} scale={0.88} running={false} t={0} shock={1} />
        <Sweat x={40} y={-220} t={0} s={1.6} />
      </g>

      {/* Center-Right Foreground: Mango in MAX DISBELIEF */}
      <g transform="translate(1080 580)">
        <Mango x={0} y={0} scale={0.95} flip={true} t={0} shock={1} />
        <Sweat x={-30} y={-220} t={0} s={1.6} />
      </g>

      {/* Top Bold Catchy Title */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 50,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 105,
          lineHeight: 0.95,
          color: C.cream,
          WebkitTextStroke: `16px ${C.charcoal}`,
          paintOrder: 'stroke fill',
          transform: 'rotate(-3deg)',
          filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.5))',
        }}
      >
        GUESS<br />
        <span style={{color: C.mustard}}>WHO?!</span>
      </div>

      {/* Red Badge */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 260,
          background: C.brick,
          color: C.cream,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 32,
          padding: '8px 24px',
          borderRadius: 12,
          filter: 'url(#paper0)',
          transform: 'rotate(-2deg)',
          boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
        }}
      >
        🚨 FINAL ROUND
      </div>

      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};
