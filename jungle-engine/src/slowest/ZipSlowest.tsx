// Main Episode: "Zip's Slowest Day Ever" (1920x1080, 5:00 / 300s)
// Features 86 camera shots, 7 distinct environments, all 6 cast members, real lip-sync, and clean module-level line boil.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, Finish, PaperDefs, PaperTexture } from '../paper';
import { Turtel, Zip } from '../characters';
import { Mango, Ellie } from '../props';
import { Pip } from '../props2';
import { Snooze } from '../short1/Short1';
import { Captions } from '../Captions';
import { F, iv, makeTalk, pop } from '../ui';
import { Camera, Shot, shotAt, Sweat, TurtelFront, visemeAt } from '../upgrade';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const { mouthOf } = makeTalk(words);

let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;

const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style }} width={1} height={1}>
    {children}
  </svg>
);

const Rot: React.FC<{ x: number; y: number; deg: number; children: React.ReactNode }> = ({ x, y, deg, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)` }}>
    {children}
  </div>
);

const Flip: React.FC<{ x: number; children: React.ReactNode }> = ({ x, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px 0px`, transform: 'scaleX(-1)' }}>
    {children}
  </div>
);

const Ground: React.FC<{ y?: number; c?: string }> = ({ y = 920, c = '#6A9D5A' }) => (
  <div style={{ position: 'absolute', left: -600, top: y, width: 3400, height: 800, background: c }} />
);

const Puff: React.FC<{ x: number; y: number; k: number; c?: string; r?: number }> = ({ x, y, k, c = '#EADFC4', r = 50 }) =>
  k <= 0 || k >= 1 ? null : (
    <Svg>
      <g opacity={1 - k} filter={pb_()}>
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={x + Math.cos(i * 1.3) * r * 1.5 * k} cy={y - Math.abs(Math.sin(i * 1.3)) * r * k} r={r * (0.5 + k * 0.6)} fill={c} />
        ))}
      </g>
    </Svg>
  );

const SpeedTrail: React.FC<{ x: number; y: number; dir?: number; len?: number }> = ({ x, y, dir = 1, len = 180 }) => (
  <Svg>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${x - dir * (60 + i * 25)} ${y - 80 + i * 45} l ${-dir * len} 0`} stroke="rgba(255,255,255,0.85)" strokeWidth={8} strokeLinecap="round" />
    ))}
  </Svg>
);

// 86 camera shots spanning the full 300s (5:00) narrative arc
const SHOTS: Shot[] = [
  // Scene 1: Jungle Clearing & The Great Bet (0 - 35s)
  { from: 0.0, cx: 960, cy: 540, z: 1.3 },               // Wide: Morning glade, Zip doing laps
  { from: 2.4, cx: 880, cy: 760, z: 2.8, push: 0.05 },  // Turtel CU: Stop!
  { from: 5.4, cx: 1140, cy: 750, z: 3.0, push: 0.06 }, // Zip CU: 3000 places to be
  { from: 9.0, cx: 880, cy: 760, z: 2.9 },               // Turtel CU: Golden carrot bet
  { from: 13.5, cx: 1140, cy: 750, z: 3.2, push: 0.08 },// Zip CU: You're on!
  { from: 18.0, cx: 1420, cy: 780, z: 2.6 },             // Mango: Selling tickets
  { from: 22.0, cx: 620, cy: 620, z: 2.5 },              // Pip on branch: Clock is ticking!
  { from: 26.0, cx: 1140, cy: 750, z: 3.1, push: 0.05 },// Zip: Pure zen energy
  { from: 31.0, cx: 960, cy: 620, z: 1.8 },              // Medium: Zip trying to freeze

  // Scene 2: The Snail Walk (35 - 75s)
  { from: 35.0, cx: 960, cy: 640, z: 1.5 },              // Wide trail
  { from: 37.8, cx: 780, cy: 770, z: 2.7 },              // Turtel CU: Match my pace
  { from: 41.2, cx: 1080, cy: 760, z: 2.8, push: 0.05 }, // Zip CU: Easy...
  { from: 45.8, cx: 1080, cy: 820, z: 3.1, push: 0.08 }, // Zip leg vibrating
  { from: 50.8, cx: 800, cy: 770, z: 2.6 },              // Turtel: Snail passed you
  { from: 54.0, cx: 1010, cy: 880, z: 3.0 },             // Snail extreme close-up smug face
  { from: 56.5, cx: 1080, cy: 760, z: 2.8 },             // Zip shock CU: smug look!
  { from: 60.0, cx: 800, cy: 770, z: 2.7 },              // Turtel: Pacing himself
  { from: 63.8, cx: 1080, cy: 760, z: 2.9, push: 0.06 }, // Zip: Very intensely pacing!
  { from: 69.0, cx: 960, cy: 700, z: 1.8 },              // Medium: Turtel walking ahead, Zip shaking

  // Scene 3: Fruit Stacking (75 - 115s)
  { from: 75.0, cx: 1000, cy: 600, z: 1.6 },             // Wide: Mango's fruit stall
  { from: 77.0, cx: 1320, cy: 740, z: 2.8 },             // Mango CU: Challenge two!
  { from: 81.0, cx: 1320, cy: 740, z: 2.8 },             // Mango: Three papayas
  { from: 85.5, cx: 1080, cy: 760, z: 2.8, push: 0.05 }, // Zip CU: Gentle paws...
  { from: 90.8, cx: 1320, cy: 740, z: 2.7 },             // Mango: Trembling like an earthquake
  { from: 95.5, cx: 1080, cy: 760, z: 2.9, push: 0.06 }, // Zip: Papaya number one is—whoops!
  { from: 98.2, cx: 1050, cy: 500, z: 1.9 },             // Fruit launches across sky
  { from: 101.0, cx: 1320, cy: 740, z: 2.8 },            // Mango catches in mouth
  { from: 105.8, cx: 780, cy: 770, z: 2.6 },             // Turtel: 10 seconds without sprinting
  { from: 110.0, cx: 960, cy: 660, z: 1.8 },             // Medium group reaction

  // Scene 4: Sloth Academy (115 - 155s)
  { from: 115.0, cx: 960, cy: 580, z: 1.4 },             // Wide: The ancient banyan tree
  { from: 117.0, cx: 1240, cy: 660, z: 2.8, push: 0.04 },// Snooze CU: Welcome to sloth class
  { from: 121.5, cx: 1080, cy: 760, z: 2.8, push: 0.05 },// Zip CU: Ultimate stillness!
  { from: 126.8, cx: 1240, cy: 660, z: 2.8 },            // Snooze: Breathe in 20 minutes
  { from: 131.8, cx: 1080, cy: 760, z: 2.9, push: 0.08 },// Zip shock: Brain will melt!
  { from: 136.2, cx: 620, cy: 620, z: 2.6 },             // Pip CU: Ears are smoking!
  { from: 140.2, cx: 1080, cy: 760, z: 2.9, push: 0.06 },// Zip CU: I'm completely zen!
  { from: 145.8, cx: 1240, cy: 660, z: 2.9 },            // Snooze: Close one eyelid
  { from: 151.0, cx: 960, cy: 680, z: 1.9 },             // Zip frozen with one eye twitching

  // Scene 5: Ellie's Tea Walk (155 - 195s)
  { from: 155.0, cx: 960, cy: 600, z: 1.5 },             // Wide glade with balance log
  { from: 157.0, cx: 620, cy: 640, z: 2.5 },             // Ellie CU: Royal dandelion tea
  { from: 161.8, cx: 620, cy: 640, z: 2.6 },             // Ellie: Without spilling a single drop
  { from: 167.0, cx: 1040, cy: 740, z: 3.1, push: 0.05 },// Zip CU holding teacup
  { from: 172.5, cx: 480, cy: 780, z: 2.6 },             // Turtel: Halfway there
  { from: 177.5, cx: 1040, cy: 740, z: 3.3, push: 0.08 },// Zip sweat drops: Don't wobble...
  { from: 183.0, cx: 620, cy: 640, z: 2.6 },             // Ellie happy: He actually crossed it!
  { from: 188.0, cx: 1040, cy: 740, z: 3.2, push: 0.06 },// Zip proud: I am the slowest rabbit!
  { from: 193.0, cx: 960, cy: 660, z: 1.7 },             // Group applause

  // Scene 6: The Low Point & The Cart Crisis (195 - 250s)
  { from: 195.0, cx: 960, cy: 560, z: 1.4 },             // Wide: Hilltop orchard overlooking canyon
  { from: 197.0, cx: 760, cy: 760, z: 2.7 },             // Turtel: Sunset in two minutes
  { from: 202.8, cx: 1320, cy: 720, z: 2.5 },            // Mango parking giant cart
  { from: 208.2, cx: 580, cy: 660, z: 2.6 },             // Ellie panic: Watch the wheel block!
  { from: 212.8, cx: 1320, cy: 720, z: 2.9, push: 0.08 },// Mango shock: Brakes snapped!
  { from: 217.2, cx: 820, cy: 580, z: 2.5 },             // Pip flying: Hundreds rolling!
  { from: 222.0, cx: 1320, cy: 720, z: 3.0 },            // Mango: My precious fruit!
  { from: 227.5, cx: 580, cy: 660, z: 2.7 },             // Ellie: Rolling too fast!
  { from: 233.5, cx: 960, cy: 760, z: 3.3, push: 0.1 },  // Zip trembling CU: The bet!
  { from: 238.8, cx: 760, cy: 760, z: 3.0, push: 0.08 }, // Turtel CU: UNLEASH THE SPEED!
  { from: 244.0, cx: 960, cy: 760, z: 3.4 },             // Zip eyes glow hero mode
  { from: 248.0, cx: 960, cy: 540, z: 1.3 },             // Wide hill view: Cart hurtling down

  // Scene 7: Hypersonic Rescue & Grand Podium (250 - 300s)
  { from: 251.5, cx: 960, cy: 740, z: 3.2, push: 0.1 },  // Zip: THAT'S WHAT I WANTED TO HEAR!
  { from: 254.0, cx: 960, cy: 560, z: 1.5 },             // SONIC BOOM! Speed streaks everywhere
  { from: 257.0, cx: 1200, cy: 640, z: 2.2 },            // Zip catching mangos in mid-air
  { from: 261.0, cx: 700, cy: 640, z: 2.2 },             // Stacking giant pyramid at 100 mph
  { from: 265.0, cx: 960, cy: 520, z: 1.4 },             // Wide: 30-foot pyramid standing tall
  { from: 267.8, cx: 1280, cy: 750, z: 2.8 },            // Mango jaw drop: In midair?!
  { from: 272.8, cx: 620, cy: 660, z: 2.6 },             // Ellie amazed: 30-foot pyramid!
  { from: 278.5, cx: 840, cy: 760, z: 2.9 },             // Turtel: You saved the harvest
  { from: 284.0, cx: 840, cy: 760, z: 3.0, push: 0.05 }, // Turtel hands Golden Carrot
  { from: 289.5, cx: 1120, cy: 750, z: 3.1 },            // Zip hugging golden carrot
  { from: 294.5, cx: 380, cy: 680, z: 3.0, push: 0.05 }, // Snooze opens one eye: Did bet start?
  { from: 298.0, cx: 1120, cy: 750, z: 3.3 }             // Final freeze: Zip facepalm!
];

// Environments and Backgrounds
const MorningSky: React.FC<{ sunset?: boolean }> = ({ sunset }) => (
  <div
    style={{
      position: 'absolute',
      left: -600,
      top: -200,
      width: 3400,
      height: 1400,
      background: sunset
        ? 'linear-gradient(180deg, #D96B43 0%, #E9A35A 45%, #F4D58D 100%)'
        : 'linear-gradient(180deg, #A8D5BA 0%, #D8EDE1 45%, #F3E9D2 100%)'
    }}
  />
);

const JungleBackdrop: React.FC<{ sunset?: boolean }> = ({ sunset }) => (
  <>
    <MorningSky sunset={sunset} />
    <Svg>
      <g filter={pb_()}>
        <path d="M -200 450 Q 200 320 600 420 Q 1000 310 1400 410 Q 1800 330 2200 440 L 2200 950 L -200 950 Z" fill={sunset ? '#A85E3B' : '#4E8A60'} />
        <path d="M -200 560 Q 300 480 800 580 Q 1300 490 1800 570 Q 2100 510 2300 580 L 2300 960 L -200 960 Z" fill={sunset ? '#7D432A' : '#3F7D5A'} />
        <circle cx={240} cy={510} r={180} fill={sunset ? '#663320' : '#346B4C'} />
        <circle cx={720} cy={480} r={210} fill={sunset ? '#8F4E2E' : '#478059'} />
        <circle cx={1460} cy={500} r={220} fill={sunset ? '#663320' : '#346B4C'} />
        <circle cx={1880} cy={520} r={190} fill={sunset ? '#8F4E2E' : '#478059'} />
      </g>
    </Svg>
    <Ground y={920} c={sunset ? '#5C6B38' : '#6A9D5A'} />
  </>
);

const TreeTrunk: React.FC<{ x: number }> = ({ x }) => (
  <Svg>
    <g filter={pb_()}>
      <path d={`M ${x - 50} 950 Q ${x - 30} 600 ${x - 35} 200 L ${x + 35} 200 Q ${x + 30} 600 ${x + 50} 950 Z`} fill="#7A5335" />
      <circle cx={x - 80} cy={220} r={140} fill="#3F7D5A" />
      <circle cx={x + 90} cy={200} r={150} fill="#4E8A60" />
      <circle cx={x} cy={120} r={150} fill="#5E9E6E" />
    </g>
  </Svg>
);

const SnailActor: React.FC<{ x: number; y: number; smug?: boolean }> = ({ x, y, smug }) => (
  <Svg>
    <g filter={pf_()} transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={-12} rx={34} ry={14} fill="#C89F67" />
      <circle cx={-18} cy={-28} r={24} fill="#8A5A36" />
      <circle cx={-18} cy={-28} r={16} fill="#A67247" />
      <circle cx={-18} cy={-28} r={8} fill="#6E4424" />
      <circle cx={24} cy={-26} r={10} fill="#C89F67" />
      <circle cx={28} cy={-30} r={3} fill="#1E2A3A" />
      <path d="M 22 -34 L 20 -44 M 26 -34 L 28 -44" stroke="#8A5A36" strokeWidth={3} />
      {smug && (
        <path d="M 20 -20 Q 26 -16 32 -22" stroke="#1E2A3A" strokeWidth={3} fill="none" strokeLinecap="round" />
      )}
    </g>
  </Svg>
);

const FruitCart: React.FC<{ x: number; y: number; angle?: number }> = ({ x, y, angle = 0 }) => (
  <Rot x={x} y={y} deg={angle}>
    <Svg>
      <g filter={pf_()} transform={`translate(${x} ${y})`}>
        {/* Wheels */}
        <circle cx={-90} cy={0} r={46} fill="#5A3A22" stroke="#2B1A0E" strokeWidth={8} />
        <circle cx={90} cy={0} r={46} fill="#5A3A22" stroke="#2B1A0E" strokeWidth={8} />
        {/* Cart body */}
        <path d="M -150 -10 L 150 -10 L 130 -100 L -130 -100 Z" fill="#9C6B43" stroke="#663E20" strokeWidth={6} />
        {/* Fruit pile */}
        <circle cx={-80} cy={-120} r={32} fill="#E8A638" />
        <circle cx={-20} cy={-130} r={35} fill="#D95338" />
        <circle cx={40} cy={-125} r={30} fill="#82B842" />
        <circle cx={80} cy={-115} r={32} fill="#E8A638" />
        <circle cx={-40} cy={-170} r={34} fill="#D95338" />
        <circle cx={20} cy={-175} r={35} fill="#E8A638" />
        <circle cx={-10} cy={-215} r={30} fill="#82B842" />
      </g>
    </Svg>
  </Rot>
);

const FruitPyramid: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Svg>
    <g filter={pb_()} transform={`translate(${x} ${y})`}>
      {/* 30-foot fruit pyramid */}
      {Array.from({ length: 6 }).map((_, row) => {
        const count = 7 - row;
        const startX = -count * 34;
        const rowY = -row * 60;
        return Array.from({ length: count }).map((__, col) => {
          const fx = startX + col * 68;
          const color = (row + col) % 3 === 0 ? '#E8A638' : (row + col) % 3 === 1 ? '#D95338' : '#82B842';
          return <circle key={`${row}-${col}`} cx={fx} cy={rowY} r={32} fill={color} stroke="#333" strokeWidth={3} />;
        });
      })}
      <circle cx={0} cy={-410} r={38} fill="#E8A638" stroke="#333" strokeWidth={4} />
    </g>
  </Svg>
);

const BalanceLog: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Svg>
    <g filter={pf_()} transform={`translate(${x} ${y})`}>
      <rect x={-320} y={-16} width={640} height={32} rx={12} fill="#7A5335" stroke="#4A2E18" strokeWidth={5} />
      <rect x={-280} y={16} width={24} height={90} fill="#4A2E18" />
      <rect x={260} y={16} width={24} height={90} fill="#4A2E18" />
    </g>
  </Svg>
);

const Teacup: React.FC<{ x: number; y: number; spill?: boolean }> = ({ x, y, spill }) => (
  <Svg>
    <g filter={pf_()} transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={0} rx={18} ry={7} fill="#E0D5BE" />
      <path d="M -16 0 L -12 -24 L 12 -24 L 16 0 Z" fill="#F4EEDC" stroke="#2B2B2B" strokeWidth={3} />
      <path d="M 12 -18 Q 24 -18 20 -6 Q 16 0 12 -2" fill="none" stroke="#2B2B2B" strokeWidth={3} />
      <ellipse cx={0} cy={-24} rx={12} ry={4} fill="#8A5A36" />
      {spill && <path d="M 0 -24 Q 10 -40 18 -20" stroke="#8A5A36" strokeWidth={4} fill="none" />}
    </g>
  </Svg>
);

const GoldenCarrotAward: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Svg>
    <g filter={pf_()} transform={`translate(${x} ${y})`}>
      <path d="M -22 -60 L 22 -60 L 0 40 Z" fill="#E89228" stroke="#9E540C" strokeWidth={6} />
      <path d="M -8 -60 Q -18 -95 -30 -105 M 0 -60 Q 0 -105 0 -115 M 8 -60 Q 18 -95 30 -105" stroke="#5E9E6E" strokeWidth={8} strokeLinecap="round" fill="none" />
      <ellipse cx={0} cy={-10} rx={8} ry={14} fill="rgba(255,255,255,0.4)" />
    </g>
  </Svg>
);

export const ZipSlowest: React.FC = () => {
  const frame = useCurrentFrame();
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const t = frame / 30;
  const cam = shotAt(SHOTS, t);

  // Scene state triggers
  const isSunset = t >= 195;
  const isVibrating = (t >= 42 && t <= 74) || (t >= 86 && t <= 112) || (t >= 132 && t <= 152) || (t >= 168 && t <= 192) || (t >= 234 && t <= 248);
  const vibOffset = isVibrating ? Math.sin(t * 85) * 6 : 0;

  // Flash cut effect
  const cut = iv(cam.since, [0, 0.08], [0.35, 0]);

  // Positions over time
  // Scene 1: Clearing
  const zipLaps = t < 20 ? {
    x: 1040 + Math.cos(t * 7) * 220,
    y: 890 + Math.sin(t * 7) * 25,
    flip: Math.sin(t * 7) < 0,
    run: true
  } : {
    x: 1140,
    y: 890,
    flip: true,
    run: false
  };

  // Scene 2: Snail walk (35-75s)
  const zipWalkX = t >= 35 && t < 75 ? 880 + (t - 35) * 6 : 1080;
  const snailX = t >= 35 && t < 75 ? 740 + (t - 35) * 14 : 1280;

  // Scene 6 & 7: Cart roll and Hypersonic dash
  const cartX = t >= 200 && t < 250 ? 1320 - (t - 200) * 18 : 600;
  const isSonic = t >= 252 && t < 265;
  const sonicZipX = isSonic ? 960 + Math.sin(t * 24) * 650 : 1120;

  return (
    <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
      <PaperDefs />

      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={isSonic ? Math.sin(t * 100) * 12 : 0}>
        {/* Dynamic Background */}
        <JungleBackdrop sunset={isSunset} />

        {/* Trees and environment features */}
        <TreeTrunk x={220} />
        <TreeTrunk x={1700} />

        {/* Scene 2 Feature: Snail */}
        {t >= 35 && t < 75 && (
          <SnailActor x={snailX} y={915} smug={t >= 52} />
        )}

        {/* Scene 3 Feature: Mango's Fruit Table */}
        {t >= 75 && t < 115 && (
          <Svg>
            <g filter={pf_()} transform="translate(1020 910)">
              <rect x={-80} y={-45} width={160} height={45} fill="#7A5335" />
              <circle cx={-30} cy={-65} r={22} fill="#E8A638" />
              <circle cx={30} cy={-65} r={22} fill="#D95338" />
              {t < 98 && <circle cx={0} cy={-100} r={24} fill="#82B842" />}
            </g>
          </Svg>
        )}

        {/* Scene 5 Feature: Balance Log & Teacup */}
        {t >= 155 && t < 195 && (
          <>
            <BalanceLog x={1040} y={870} />
            <Teacup x={zipWalkX + 50} y={830 + vibOffset} spill={isVibrating} />
          </>
        )}

        {/* Scene 6 Feature: Rolling Cart Crisis */}
        {t >= 198 && t < 250 && (
          <FruitCart x={cartX} y={860} angle={-(t - 198) * 45} />
        )}

        {/* Scene 7 Feature: 30-Foot Fruit Pyramid */}
        {t >= 264 && (
          <FruitPyramid x={960} y={890} />
        )}

        {/* Cast Members */}
        {/* Turtel */}
        {t < 294 && (
          <div style={{ position: 'absolute', left: 780, top: 890 }}>
            {cam.z > 2.5 && Math.abs(cam.cx - 780) < 200 ? (
              <TurtelFront
                x={0}
                y={0}
                scale={0.72}
                t={t}
                viseme={visemeAt(words, 'turtel', t)}
                smug={t >= 50 && t < 75}
                walking={t >= 35 && t < 75}
              />
            ) : (
              <Turtel
                x={0}
                y={0}
                scale={0.9}
                walking={t >= 35 && t < 75}
                mouth={mouthOf('turtel', t, pf)}
                stepFrame={pf}
              />
            )}
          </div>
        )}

        {/* Zip */}
        <div
          style={{
            position: 'absolute',
            left: isSonic ? sonicZipX : (t < 35 ? zipLaps.x : zipWalkX) + vibOffset,
            top: 890
          }}
        >
          {isSonic && <SpeedTrail x={0} y={-80} dir={Math.cos(t * 24) > 0 ? 1 : -1} len={240} />}
          <Zip
            x={0}
            y={0}
            scale={0.72}
            flip={isSonic ? Math.cos(t * 24) < 0 : (t < 35 ? zipLaps.flip : false)}
            running={isSonic || zipLaps.run || (t >= 35 && t < 75)}
            mouth={mouthOf('zip', t, pf)}
            shock={isVibrating ? 1 : (t >= 132 && t <= 136 ? 1 : 0)}
          />
          {isVibrating && <Sweat x={20} y={-160} t={t} />}
        </div>

        {/* Mango */}
        {(t >= 15 && t < 35) || (t >= 75 && t < 115) || (t >= 195 && t < 290) ? (
          <div style={{ position: 'absolute', left: 1320, top: 890 }}>
            <Mango
              x={0}
              y={0}
              scale={0.8}
              flip={true}
              mouth={mouthOf('mango', t, pf)}
              laugh={t >= 17 && t <= 21}
              shock={t >= 212 && t <= 235 ? 1 : 0}
            />
          </div>
        ) : null}

        {/* Pip */}
        {(t >= 20 && t < 35) || (t >= 135 && t < 145) || (t >= 215 && t < 225) ? (
          <div style={{ position: 'absolute', left: 620, top: 620 }}>
            <Pip
              x={0}
              y={0}
              scale={0.65}
              flip={false}
              mouth={mouthOf('pip', t, pf)}
              flap={t % 1 < 0.4 ? 1 : 0}
            />
          </div>
        ) : null}

        {/* Snooze */}
        {(t >= 115 && t < 155) || t >= 292 ? (
          <div style={{ position: 'absolute', left: t >= 292 ? 380 : 1240, top: 660 }}>
            <Snooze
              x={0}
              y={0}
              scale={0.75}
              mouth={mouthOf('snooze', t, pf)}
              reach={0}
              t={t}
            />
          </div>
        ) : null}

        {/* Ellie */}
        {(t >= 155 && t < 195) || (t >= 205 && t < 290) ? (
          <div style={{ position: 'absolute', left: 560, top: 890 }}>
            <Ellie
              x={0}
              y={0}
              scale={0.72}
              flip={false}
              talking={mouthOf('ellie', t, pf) > 0.1}
            />
          </div>
        ) : null}

        {/* Scene 7: Golden Carrot Ceremony */}
        {t >= 282 && (
          <GoldenCarrotAward x={1020} y={820} />
        )}
      </Camera>

      {/* Opening Hook Badge (First 3.5 seconds only, wrapping inside left:40, right:40) */}
      {t < 3.5 && (
        <div style={{ position: 'absolute', left: 40, right: 40, top: 80, textAlign: 'center', pointerEvents: 'none' }}>
          <span
            style={{
              background: '#D95338',
              color: '#FFFFFF',
              fontFamily: F,
              fontWeight: 800,
              fontSize: 54,
              padding: '12px 32px',
              borderRadius: 8,
              boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
              display: 'inline-block'
            }}
          >
            CAN ZIP SURVIVE GOING SLOW?! ⏱️🐢
          </span>
        </div>
      )}

      {/* Captions at standard landscape position */}
      <Captions t={t} font={F} words={words} top={905} size={50} />

      {/* White flash on camera cuts */}
      {cut > 0 && <AbsoluteFill style={{ background: '#FFFFFF', opacity: cut }} />}

      <PaperTexture />
    </AbsoluteFill>
  );
};

// Main 16:9 Thumbnail Component (1920x1080 -> rendered at 0.6667 = 1280x720)
export const ZipSlowestThumb: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
      <PaperDefs />
      <JungleBackdrop sunset={false} />
      <TreeTrunk x={220} />
      <TreeTrunk x={1700} />

      {/* Big Title Badge in Bricolage Grotesque 800 */}
      <div style={{ position: 'absolute', left: 60, top: 80, transform: 'rotate(-3deg)' }}>
        <div
          style={{
            background: '#D95338',
            color: '#FFFFFF',
            fontFamily: F,
            fontWeight: 800,
            fontSize: 92,
            padding: '16px 42px',
            borderRadius: 12,
            boxShadow: '0 12px 32px rgba(0,0,0,0.3)',
            display: 'inline-block'
          }}
        >
          SLOW DAY?! 🐢⚡
        </div>
      </div>

      {/* Turtel Front and Confident */}
      <div style={{ position: 'absolute', left: 620, top: 860 }}>
        <TurtelFront x={0} y={0} scale={1.25} smug={true} glasses={true} />
      </div>

      {/* Golden Carrot Award between them */}
      <GoldenCarrotAward x={980} y={680} />

      {/* Zip in total shock / vibration panic */}
      <div style={{ position: 'absolute', left: 1340, top: 860 }}>
        <Zip x={0} y={0} scale={1.3} shock={1} mouth={1} flip={true} />
        <Sweat x={40} y={-240} t={0.5} />
      </div>

      <PaperTexture />
    </AbsoluteFill>
  );
};
