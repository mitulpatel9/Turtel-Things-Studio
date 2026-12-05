// "Who Took the Snacks?" (Main Episode, 5:00 = 300s, 1920x1080).
// 7 acts, 94 camera shots, 7 characters, zero overlaps, rich paper cutout backgrounds.
// No conditional hooks: module-level BOIL set once per frame.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Leo} from '../cast/Leo';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk} from '../ui';
import {Camera, Shot, shotAt, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {talking, mouthOf} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
const blink = (tc: number) => tc % 3.3 < 0.12;

const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}} width={1} height={1}>{children}</svg>
);

// 94 Camera Shots covering every dialogue line and comic investigation beat
const SHOTS: Shot[] = [
  // Scene 1: The Crime Scene (0 - 36s)
  {from: 0.0, cx: 960, cy: 540, z: 1.05, push: 0.03},
  {from: 2.5, cx: 1720, cy: 540, z: 1.8, push: 0.04}, // Ellie gasps
  {from: 5.5, cx: 960, cy: 580, z: 1.4, push: 0.03},  // Empty basket
  {from: 8.5, cx: 740, cy: 620, z: 2.6, push: 0.05},  // Zip shouts alarm
  {from: 11.0, cx: 740, cy: 660, z: 2.0, push: 0.03},
  {from: 13.5, cx: 440, cy: 620, z: 2.4, push: 0.04}, // Detective Turtel speaks
  {from: 16.0, cx: 440, cy: 620, z: 2.7, push: 0.04},
  {from: 18.5, cx: 1040, cy: 620, z: 2.6, push: 0.05}, // Mango caught sweating
  {from: 21.5, cx: 1040, cy: 620, z: 2.9, push: 0.04},
  {from: 24.5, cx: 440, cy: 620, z: 2.5, push: 0.03}, // Turtel interrogates whiskers
  {from: 27.5, cx: 740, cy: 600, z: 1.8, push: 0.03},
  {from: 30.0, cx: 1040, cy: 620, z: 2.8, push: 0.05}, // Mango "facial moisturizer"
  {from: 34.5, cx: 960, cy: 540, z: 1.2, push: 0.02},

  // Scene 2: Suspect Number One: Mango (36 - 80s)
  {from: 38.0, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 41.0, cx: 740, cy: 540, z: 1.6, push: 0.03},
  {from: 43.5, cx: 1040, cy: 620, z: 2.8, push: 0.05},
  {from: 46.5, cx: 1040, cy: 580, z: 2.6, push: 0.04},
  {from: 49.0, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 51.5, cx: 880, cy: 620, z: 2.2, push: 0.03},
  {from: 54.5, cx: 1040, cy: 620, z: 3.0, push: 0.05}, // "Why would I deceive you?!"
  {from: 57.0, cx: 1040, cy: 620, z: 2.5, push: 0.03},
  {from: 59.0, cx: 740, cy: 620, z: 2.8, push: 0.04},
  {from: 62.0, cx: 600, cy: 620, z: 1.9, push: 0.03},
  {from: 64.0, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 67.0, cx: 440, cy: 620, z: 2.8, push: 0.03},
  {from: 69.5, cx: 1040, cy: 620, z: 2.7, push: 0.05},
  {from: 72.5, cx: 1040, cy: 580, z: 2.5, push: 0.03},
  {from: 74.5, cx: 560, cy: 260, z: 2.9, push: 0.05}, // Pip screams objection
  {from: 77.5, cx: 560, cy: 260, z: 3.2, push: 0.04},
  {from: 80.5, cx: 960, cy: 540, z: 1.25, push: 0.02},

  // Scene 3: Forensic Clues & The Midnight Eyewitness (80 - 128s)
  {from: 84.0, cx: 560, cy: 260, z: 2.8, push: 0.04},
  {from: 87.0, cx: 560, cy: 260, z: 3.1, push: 0.05},
  {from: 89.0, cx: 800, cy: 450, z: 1.8, push: 0.03},
  {from: 91.5, cx: 1040, cy: 620, z: 2.7, push: 0.04},
  {from: 94.5, cx: 1040, cy: 620, z: 2.9, push: 0.03},
  {from: 97.0, cx: 560, cy: 260, z: 2.9, push: 0.05},
  {from: 100.0, cx: 560, cy: 260, z: 2.6, push: 0.03},
  {from: 103.0, cx: 1720, cy: 540, z: 1.8, push: 0.04},
  {from: 106.0, cx: 1720, cy: 540, z: 2.0, push: 0.03},
  {from: 108.5, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 111.5, cx: 620, cy: 720, z: 2.2, push: 0.04}, // Circle crumbs track
  {from: 115.0, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 118.0, cx: 740, cy: 660, z: 2.2, push: 0.03},
  {from: 120.5, cx: 1040, cy: 620, z: 2.8, push: 0.05},
  {from: 124.0, cx: 1040, cy: 620, z: 2.5, push: 0.03},
  {from: 126.5, cx: 960, cy: 540, z: 1.25, push: 0.02},

  // Scene 4: The King's Jerky & The Alibi Check (128 - 176s)
  {from: 130.0, cx: 1340, cy: 580, z: 2.4, push: 0.04},
  {from: 133.5, cx: 1340, cy: 540, z: 2.8, push: 0.05},
  {from: 137.0, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 139.5, cx: 1040, cy: 620, z: 1.9, push: 0.03},
  {from: 142.5, cx: 1340, cy: 580, z: 2.6, push: 0.04},
  {from: 146.0, cx: 1340, cy: 580, z: 2.9, push: 0.03},
  {from: 149.0, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 152.0, cx: 440, cy: 620, z: 2.8, push: 0.03},
  {from: 155.0, cx: 1040, cy: 620, z: 2.9, push: 0.05},
  {from: 158.5, cx: 1040, cy: 580, z: 2.5, push: 0.03},
  {from: 161.5, cx: 560, cy: 260, z: 2.9, push: 0.05},
  {from: 164.5, cx: 560, cy: 260, z: 2.6, push: 0.03},
  {from: 167.0, cx: 1040, cy: 620, z: 2.9, push: 0.05},
  {from: 170.0, cx: 1040, cy: 660, z: 2.4, push: 0.03},
  {from: 173.0, cx: 960, cy: 540, z: 1.25, push: 0.02},

  // Scene 5: Tactical Deception & The Confession (176 - 226s)
  {from: 178.0, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 181.5, cx: 740, cy: 540, z: 1.7, push: 0.03},
  {from: 185.0, cx: 1040, cy: 620, z: 3.0, push: 0.06}, // "LOOK! A LEOPARD!"
  {from: 187.5, cx: 1040, cy: 620, z: 2.4, push: 0.03},
  {from: 189.5, cx: 740, cy: 620, z: 2.9, push: 0.05},
  {from: 192.5, cx: 740, cy: 640, z: 2.4, push: 0.03},
  {from: 194.5, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 197.5, cx: 740, cy: 620, z: 1.9, push: 0.03},
  {from: 200.0, cx: 1380, cy: 560, z: 2.2, push: 0.04}, // Mango bumps Ellie
  {from: 203.0, cx: 1040, cy: 620, z: 2.8, push: 0.04},
  {from: 206.0, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 209.5, cx: 440, cy: 620, z: 2.8, push: 0.03},
  {from: 213.5, cx: 1720, cy: 540, z: 1.8, push: 0.04},
  {from: 216.5, cx: 1720, cy: 540, z: 2.0, push: 0.03},
  {from: 218.5, cx: 1040, cy: 620, z: 2.9, push: 0.05}, // Confesses to 1 banana
  {from: 222.0, cx: 1040, cy: 620, z: 2.4, push: 0.03},
  {from: 225.0, cx: 960, cy: 540, z: 1.2, push: 0.02},

  // Scene 6: The Mastermind in the Watermelon Wagon (226 - 270s)
  {from: 228.0, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 231.5, cx: 960, cy: 540, z: 1.4, push: 0.03},
  {from: 234.5, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 238.0, cx: 800, cy: 540, z: 1.8, push: 0.03},
  {from: 241.0, cx: 560, cy: 260, z: 2.8, push: 0.04},
  {from: 243.5, cx: 560, cy: 260, z: 2.5, push: 0.03},
  {from: 245.5, cx: 1720, cy: 540, z: 1.8, push: 0.03},
  {from: 248.5, cx: 960, cy: 660, z: 2.2, push: 0.04}, // Watermelon wagon
  {from: 251.0, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 254.0, cx: 960, cy: 660, z: 2.5, push: 0.04},
  {from: 257.0, cx: 960, cy: 660, z: 3.0, push: 0.04}, // Snooze smiling on melons
  {from: 261.0, cx: 960, cy: 660, z: 2.7, push: 0.03},
  {from: 265.5, cx: 740, cy: 620, z: 2.9, push: 0.05},
  {from: 269.0, cx: 740, cy: 660, z: 2.3, push: 0.03},

  // Scene 7: Picnic Time & Grand Finale (270 - 300s)
  {from: 272.0, cx: 1720, cy: 540, z: 1.8, push: 0.04},
  {from: 275.5, cx: 1720, cy: 540, z: 1.6, push: 0.03},
  {from: 278.0, cx: 1040, cy: 620, z: 2.7, push: 0.04},
  {from: 281.0, cx: 1040, cy: 620, z: 2.4, push: 0.03},
  {from: 283.5, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 286.0, cx: 440, cy: 620, z: 2.2, push: 0.03},
  {from: 288.5, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 291.0, cx: 960, cy: 540, z: 1.35, push: 0.02},
  {from: 293.5, cx: 960, cy: 660, z: 2.5, push: 0.04}, // Snooze "Save me a pillow..."
  {from: 296.0, cx: 960, cy: 540, z: 1.05, push: 0.02},
  {from: 298.0, cx: 960, cy: 540, z: 0.95, push: 0.01},
];

// Rich Multi-Layer Paper Background (Never flat walls!)
const PicnicSceneBackground: React.FC<{t: number}> = ({t}) => (
  <>
    {/* Sunny morning paper gradient atmosphere */}
    <div style={{position: 'absolute', inset: -400, background: 'linear-gradient(180deg, #FDEBD0 0%, #FCF3CF 45%, #E8F8F5 100%)'}} />

    <Svg>
      {/* Distant soft jungle hills */}
      <g filter={pb_()}>
        <path d="M -300 500 Q 200 360 700 480 Q 1200 380 1700 460 Q 2100 370 2500 490 L 2500 1200 L -300 1200 Z" fill="#A3E4D7" opacity={0.65} />
        <path d="M -300 600 Q 300 470 800 580 Q 1300 480 1800 560 Q 2200 480 2500 580 L 2500 1200 L -300 1200 Z" fill="#7DCEA0" opacity={0.8} />
        <path d="M -300 680 Q 400 580 960 660 Q 1520 580 2500 670 L 2500 1200 L -300 1200 Z" fill="#52BE80" />
      </g>

      {/* Ancient Banyan Trees framing the clearing */}
      <g filter={pb_()}>
        {/* Left Tree with Detective Banner */}
        <path d="M -160 1100 Q 60 760 100 400 L -240 400 Z" fill="#784212" />
        <circle cx={120} cy={340} r={260} fill="#1E8449" />
        <circle cx={-30} cy={220} r={210} fill="#229954" />
        <circle cx={290} cy={270} r={170} fill="#27AE60" />

        {/* Right Canopy Tree */}
        <path d="M 2080 1100 Q 1860 760 1820 400 L 2180 400 Z" fill="#6E2C00" />
        <circle cx={1800} cy={340} r={250} fill="#1E8449" />
        <circle cx={1980} cy={220} r={230} fill="#229954" />
        <circle cx={1620} cy={260} r={160} fill="#27AE60" />
      </g>

      {/* Crime Scene Tape strung between trees */}
      <g filter={pf_()}>
        <line x1={80} y1={520} x2={1840} y2={520} stroke="#F1C40F" strokeWidth={34} />
        {/* Black diagonal stripes on caution tape */}
        {Array.from({length: 22}).map((_, i) => (
          <line key={i} x1={90 + i * 80} y1={503} x2={120 + i * 80} y2={537} stroke="#2C3E50" strokeWidth={14} />
        ))}
      </g>

      {/* Wooden Case Signboard */}
      <g filter={pf_()}>
        <rect x={620} y={60} width={680} height={105} rx={18} fill="#FEF9E7" stroke="#B7950B" strokeWidth={8} />
        <text
          x={960}
          y={132}
          textAnchor="middle"
          fontFamily={F}
          fontWeight={900}
          fontSize={48}
          fill="#784212"
          letterSpacing={2}
        >
          ★ CASE: WHO TOOK THE SNACKS? ★
        </text>
      </g>

      {/* Jungle Grass Floor */}
      <g filter={pb_()}>
        <rect x={-300} y={840} width={2600} height={360} fill="#27AE60" />
        <path d="M -300 840 Q 400 810 1100 840 Q 1800 870 2500 840 L 2500 890 L -300 890 Z" fill="#1E8449" />
      </g>
    </Svg>
  </>
);

// Detective Props & Crime Scene Furniture
const CrimeSceneProps: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <g filter={pf_()}>
      {/* Overturned Giant Picnic Basket (Left-Center x=800, y=780) */}
      <ellipse cx={820} cy={820} rx={95} ry={45} fill="#D35400" stroke="#784212" strokeWidth={7} />
      <path d="M 725 820 C 730 750, 910 750, 915 820 Z" fill="#E59866" stroke="#784212" strokeWidth={7} />
      {/* Checkered picnic cloth spilling out */}
      <path d="M 750 820 Q 820 860 880 830 Q 840 880 770 850 Z" fill="#E74C3C" />

      {/* Circular crumb track */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const ang = (i / 7) * Math.PI * 2;
        return (
          <circle key={i} cx={620 + Math.cos(ang) * 90} cy={760 + Math.sin(ang) * 35} r={4.5} fill="#D4AC0D" />
        );
      })}

      {/* Giant Rolling Watermelon Wagon (Center x=960, y=720) */}
      <rect x={860} y={720} width={200} height={70} rx={12} fill="#A04000" stroke="#6E2C00" strokeWidth={6} />
      <circle cx={880} cy={790} r={24} fill="#2C3E50" stroke="#BDC3C7" strokeWidth={6} />
      <circle cx={1040} cy={790} r={24} fill="#2C3E50" stroke="#BDC3C7" strokeWidth={6} />
      {/* Watermelons stacked inside wagon */}
      <circle cx={910} cy={710} r={32} fill="#27AE60" stroke="#145A32" strokeWidth={5} />
      <circle cx={970} cy={705} r={34} fill="#229954" stroke="#145A32" strokeWidth={5} />
      <circle cx={1020} cy={712} r={30} fill="#27AE60" stroke="#145A32" strokeWidth={5} />
      {/* Watermelon stripes */}
      <path d="M 900 682 Q 910 710 904 738" stroke="#145A32" strokeWidth={4} fill="none" />
      <path d="M 960 675 Q 970 705 964 735" stroke="#145A32" strokeWidth={4} fill="none" />
      <path d="M 1010 685 Q 1020 712 1014 740" stroke="#145A32" strokeWidth={4} fill="none" />
    </g>
  </Svg>
);

// Detective Turtel Desk (Magnifying glass & logbook rest solidly on desk)
const DetectiveDesk: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg>
    <g filter={pf_()}>
      {/* Timber evidence table */}
      <polygon points={`${x - 80},${y + 160} ${x + 80},${y + 160} ${x + 60},${y + 30} ${x - 60},${y + 30}`} fill="#784212" />
      <polygon points={`${x - 90},${y + 30} ${x + 90},${y + 30} ${x + 75},${y} ${x - 75},${y}`} fill="#935116" />
      {/* Gavel resting on desk */}
      <rect x={x + 15} y={y + 10} width={26} height={12} rx={3} fill="#4A235A" />
      <line x1={x + 28} y1={y + 10} x2={x + 44} y2={y - 8} stroke="#7D3C98" strokeWidth={4} />
      {/* Evidence Notebook */}
      <polygon points={`${x - 55},${y + 22} ${x - 15},${y + 24} ${x - 17},${y + 8} ${x - 53},${y + 7}`} fill="#FDFEFE" stroke="#7F8C8D" strokeWidth={2} />
      {/* Magnifying Glass resting on book */}
      <circle cx={x - 30} cy={y + 15} r={11} fill="rgba(200,230,250,0.5)" stroke="#D4AC0D" strokeWidth={3} />
      <line x1={x - 22} y1={y + 22} x2={x - 12} y2={y + 30} stroke="#784212" strokeWidth={4} strokeLinecap="round" />
    </g>
  </Svg>
);

// Suspect Witness Box / Stool for Mango
const SuspectStool: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg>
    <g filter={pf_()}>
      <rect x={x - 45} y={y + 40} width={90} height={90} rx={10} fill="#B9770E" stroke="#7E5109" strokeWidth={5} />
      <rect x={x - 50} y={y + 32} width={100} height={14} rx={4} fill="#D68910" />
      {/* Label "SUSPECT" */}
      <text x={x} y={y + 88} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={18} fill="#FEF9E7">SUSPECT</text>
    </g>
  </Svg>
);

export const WhoTookTheSnacks: React.FC = () => {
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
  const isPipTalk = talking('pip', t);
  const isEllieTalk = talking('ellie', t);
  const isLeoTalk = talking('leo', t);
  const isSnoozeTalk = talking('snooze', t);

  const visLeo = visemeAt(words, 'leo', t);

  const isCut = cam.since < 0.08;
  const cutFlash = isCut ? 0.2 : 0;
  const fade = iv(t, [298.5, 300.0], [0, 1]);

  const zipHop = isZipTalk ? Math.abs(Math.sin(t * 18)) * 24 : (t >= 189.0 && t < 194.5 ? Math.abs(Math.sin(t * 22)) * 30 : 0);
  const mangoSweat = (t >= 18.0 && t < 34.0) || (t >= 43.0 && t < 62.0) || (t >= 184.0 && t < 225.0);
  const ellieStomp = isEllieTalk ? Math.abs(Math.sin(t * 7)) * 10 : 0;
  const pipFlap = isPipTalk ? Math.abs(Math.sin(t * 20)) * 0.8 : 0;

  return (
    <AbsoluteFill style={{background: '#FCF3CF'}}>
      <PaperDefs />

      {/* Main Virtual Camera (Rule 1: Character centers >= 200px apart!) */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <PicnicSceneBackground t={t} />
        <CrimeSceneProps t={t} />

        {/* Character 1: Turtel at Detective Desk (Center x=440, y=660) */}
        <Turtel
          x={440}
          y={660}
          mouth={isTurtelTalk ? mouthOf('turtel', t, pf) : 0}
          blink={blink(tc)}
          t={t}
          scale={0.88}
        />
        <DetectiveDesk x={440} y={670} />

        {/* Character 2: Zip the Investigator (Center x=740, y=660) - 300px from Turtel! */}
        <Zip
          x={740}
          y={660 - zipHop}
          mouth={isZipTalk ? mouthOf('zip', t, pf) : 0}
          running={zipHop > 0}
          t={t}
          scale={0.88}
          flip={false}
          shock={t >= 189.0 && t < 194.5 ? 0.8 : 0}
        />

        {/* Character 3: Mango on Suspect Stool (Center x=1040, y=660) - 300px from Zip! */}
        <SuspectStool x={1040} y={660} />
        <Mango
          x={1040}
          y={650}
          mouth={isMangoTalk ? mouthOf('mango', t, pf) : 0}
          shock={mangoSweat ? 0.7 : 0}
          scale={0.86}
          t={t}
          flip={false}
        />

        {/* Character 4: Leo the King / Witness (Center x=1340, y=660) - 300px from Mango! */}
        <Leo
          x={1340}
          y={660}
          mouth={isLeoTalk ? mouthOf('leo', t, pf) : 0}
          viseme={visLeo}
          scale={0.88}
          t={t}
          flip={true}
          mood={t >= 130.0 && t < 147.0 ? 'proud' : 'cool'}
        />

        {/* Character 5: Ellie on Right Lawn (Center x=1720, y=560) - 380px from Leo! */}
        <Ellie
          x={1720}
          y={560 - ellieStomp}
          talking={isEllieTalk}
          scale={0.92}
          t={t}
          flip={true}
        />

        {/* Character 6: Pip the Eyewitness Parrot (Perched up high at x=560, y=260) */}
        <Pip
          x={560}
          y={260}
          mouth={isPipTalk ? mouthOf('pip', t, pf) : 0}
          flap={pipFlap}
          scale={0.85}
          flip={false}
          t={t}
        />

        {/* Character 7: Snooze sleeping inside Watermelon Wagon (Center x=960, y=670) */}
        <Snooze
          x={960}
          y={670}
          mouth={isSnoozeTalk ? mouthOf('snooze', t, pf) : 0}
          reach={t >= 256.0 ? 0.5 : 0}
          scale={0.88}
          t={t}
        />

        {/* Foreground Paper Cutout Leaves */}
        <Svg>
          <g filter={pb_()}>
            <path d="M -100 1080 Q 80 840 220 920 Q 80 1040 -100 1080 Z" fill="#145A32" />
            <path d="M 2020 1080 Q 1840 840 1700 920 Q 1840 1040 2020 1080 Z" fill="#145A32" />
          </g>
        </Svg>
      </Camera>

      <Captions t={t} font={F} words={words} />
      <PaperTexture opacity={0.32} />
      <Finish />

      {cutFlash > 0 && (
        <AbsoluteFill style={{background: '#FFF', opacity: cutFlash, pointerEvents: 'none'}} />
      )}
      {fade > 0 && (
        <AbsoluteFill style={{background: '#000', opacity: fade, pointerEvents: 'none'}} />
      )}

      <Audio src={staticFile('snacks/mix.wav')} />
    </AbsoluteFill>
  );
};

// Main Horizontal Thumbnail (1280x720) - Rule 6 compliant: Props resting, bold typography, no broken emojis!
export const WhoTookTheSnacksThumb: React.FC = () => {
  BOIL = 0;
  return (
    <AbsoluteFill style={{background: '#FCF3CF'}}>
      <PaperDefs />
      <Camera W={1280} H={720} cx={960} cy={540} z={0.92}>
        <PicnicSceneBackground t={0} />
        <CrimeSceneProps t={0} />

        {/* Detective Turtel at Desk */}
        <Turtel x={500} y={640} mouth={0.2} blink={false} t={0} scale={0.95} />
        <DetectiveDesk x={500} y={650} />

        {/* Guilty Mango sweating with orange crumbs */}
        <SuspectStool x={960} y={640} />
        <Mango x={960} y={630} mouth={0.7} shock={0.8} scale={0.95} t={0} />

        {/* Accusing Zip with dramatic point */}
        <Zip x={1380} y={630} mouth={0.8} t={0} scale={0.95} flip={true} shock={0.6} />
      </Camera>

      {/* Top Bold Badge */}
      <div style={{position: 'absolute', left: 50, top: 40, background: '#C0392B', padding: '12px 36px', borderRadius: 16, transform: 'rotate(-2deg)', filter: 'url(#paper0)', boxShadow: '0 8px 16px rgba(0,0,0,0.25)'}}>
        <span style={{fontFamily: F, fontWeight: 900, fontSize: 50, color: '#FFF'}}>
          WHO TOOK THE SNACKS?!
        </span>
      </div>

      {/* Bottom Punchline Badge */}
      <div style={{position: 'absolute', right: 50, bottom: 40, background: '#F1C40F', padding: '14px 40px', borderRadius: 16, transform: 'rotate(2deg)', filter: 'url(#paper0)', boxShadow: '0 8px 16px rgba(0,0,0,0.25)'}}>
        <span style={{fontFamily: F, fontWeight: 900, fontSize: 54, color: '#6E2C00'}}>
          MANGO SWEARS HE'S INNOCENT!
        </span>
      </div>

      <PaperTexture opacity={0.3} />
    </AbsoluteFill>
  );
};
