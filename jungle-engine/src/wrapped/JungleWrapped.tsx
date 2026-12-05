// "Jungle Wrapped 2026" (Main Episode, 5:00 = 300s, 1920x1080).
// 7 stage acts, 93 camera shots, 7 characters, zero overlaps, rich paper cutout backgrounds.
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
import {F, iv, makeTalk, pop} from '../ui';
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

// 93 Camera Shots covering every dialogue line and comic action beat
const SHOTS: Shot[] = [
  // Scene 1: Welcome & Setup (0 - 35s)
  {from: 0.0, cx: 960, cy: 540, z: 1.05, push: 0.03},
  {from: 2.5, cx: 440, cy: 620, z: 2.2, push: 0.04},
  {from: 5.0, cx: 960, cy: 540, z: 1.3, push: 0.02},
  {from: 7.0, cx: 740, cy: 620, z: 2.7, push: 0.05},
  {from: 9.5, cx: 740, cy: 660, z: 2.0, push: 0.03},
  {from: 12.6, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 16.8, cx: 1040, cy: 620, z: 2.6, push: 0.05},
  {from: 20.6, cx: 480, cy: 620, z: 2.4, push: 0.03},
  {from: 24.5, cx: 580, cy: 260, z: 2.8, push: 0.05},
  {from: 29.0, cx: 600, cy: 620, z: 1.8, push: 0.03},
  {from: 32.5, cx: 960, cy: 540, z: 1.2, push: 0.02},

  // Scene 2: Category 1 - Distance & Speed (35 - 74s)
  {from: 35.0, cx: 860, cy: 450, z: 1.8, push: 0.03},
  {from: 38.0, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 41.5, cx: 820, cy: 560, z: 2.2, push: 0.03},
  {from: 44.2, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 48.0, cx: 440, cy: 620, z: 2.3, push: 0.03},
  {from: 51.5, cx: 620, cy: 620, z: 1.7, push: 0.02},
  {from: 54.5, cx: 740, cy: 620, z: 2.9, push: 0.04},
  {from: 58.5, cx: 440, cy: 620, z: 2.6, push: 0.03},
  {from: 61.2, cx: 740, cy: 480, z: 2.0, push: 0.04},
  {from: 63.2, cx: 1040, cy: 620, z: 2.5, push: 0.03},
  {from: 66.8, cx: 740, cy: 640, z: 2.5, push: 0.05},
  {from: 71.0, cx: 960, cy: 540, z: 1.25, push: 0.02},

  // Scene 3: Category 2 - Papayas & Nutrition (74 - 114s)
  {from: 74.0, cx: 960, cy: 460, z: 1.7, push: 0.03},
  {from: 77.5, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 82.2, cx: 1040, cy: 620, z: 2.6, push: 0.04},
  {from: 85.0, cx: 1040, cy: 580, z: 2.8, push: 0.05},
  {from: 87.5, cx: 1060, cy: 540, z: 1.9, push: 0.04},
  {from: 90.5, cx: 440, cy: 620, z: 2.5, push: 0.03},
  {from: 93.0, cx: 1720, cy: 540, z: 1.8, push: 0.03},
  {from: 97.5, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 100.2, cx: 1040, cy: 580, z: 2.8, push: 0.05},
  {from: 103.0, cx: 1040, cy: 620, z: 2.9, push: 0.04},
  {from: 105.8, cx: 960, cy: 540, z: 1.5, push: 0.02},
  {from: 108.5, cx: 580, cy: 260, z: 2.9, push: 0.05},
  {from: 112.0, cx: 1040, cy: 620, z: 2.7, push: 0.03},

  // Scene 4: Category 3 - Sound & Vibrations (114 - 154s)
  {from: 114.5, cx: 960, cy: 540, z: 1.25, push: 0.02},
  {from: 117.0, cx: 960, cy: 460, z: 1.8, push: 0.03},
  {from: 119.2, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 121.5, cx: 1720, cy: 540, z: 1.7, push: 0.03},
  {from: 127.0, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 129.8, cx: 960, cy: 560, z: 1.3, push: 0.03},
  {from: 132.5, cx: 1720, cy: 520, z: 1.7, push: 0.04},
  {from: 137.0, cx: 440, cy: 620, z: 2.4, push: 0.03},
  {from: 139.8, cx: 580, cy: 260, z: 2.6, push: 0.04},
  {from: 142.5, cx: 580, cy: 260, z: 3.1, push: 0.05},
  {from: 145.8, cx: 580, cy: 260, z: 2.7, push: 0.03},
  {from: 148.5, cx: 740, cy: 620, z: 2.6, push: 0.04},
  {from: 152.0, cx: 960, cy: 540, z: 1.2, push: 0.02},

  // Scene 5: Category 4 - Majesty Score & Grooming (154 - 194s)
  {from: 154.5, cx: 960, cy: 460, z: 1.8, push: 0.03},
  {from: 157.0, cx: 440, cy: 620, z: 2.4, push: 0.04},
  {from: 161.2, cx: 1340, cy: 580, z: 2.4, push: 0.04},
  {from: 163.8, cx: 1340, cy: 540, z: 2.8, push: 0.05},
  {from: 166.0, cx: 440, cy: 620, z: 2.4, push: 0.03},
  {from: 168.8, cx: 1340, cy: 620, z: 2.2, push: 0.04},
  {from: 172.0, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 174.8, cx: 1040, cy: 620, z: 1.8, push: 0.03},
  {from: 177.5, cx: 1340, cy: 560, z: 2.7, push: 0.04},
  {from: 181.5, cx: 440, cy: 620, z: 2.5, push: 0.03},
  {from: 184.2, cx: 1340, cy: 540, z: 2.3, push: 0.04},
  {from: 187.0, cx: 1340, cy: 560, z: 3.2, push: 0.05},
  {from: 190.2, cx: 1340, cy: 580, z: 2.5, push: 0.03},
  {from: 193.5, cx: 960, cy: 540, z: 1.15, push: 0.02},

  // Scene 6: The Overheating Projector & Suspense (194 - 244s)
  {from: 197.0, cx: 440, cy: 620, z: 2.3, push: 0.03},
  {from: 201.2, cx: 440, cy: 600, z: 2.7, push: 0.04},
  {from: 203.8, cx: 960, cy: 620, z: 2.0, push: 0.03},
  {from: 205.8, cx: 740, cy: 620, z: 2.8, push: 0.05},
  {from: 210.0, cx: 1040, cy: 620, z: 2.7, push: 0.04},
  {from: 214.5, cx: 440, cy: 620, z: 2.4, push: 0.03},
  {from: 217.2, cx: 960, cy: 600, z: 2.5, push: 0.06},
  {from: 220.2, cx: 580, cy: 260, z: 2.8, push: 0.04},
  {from: 224.2, cx: 1720, cy: 540, z: 1.8, push: 0.03},
  {from: 226.8, cx: 960, cy: 560, z: 1.4, push: 0.03},
  {from: 228.8, cx: 440, cy: 620, z: 2.6, push: 0.04},
  {from: 231.8, cx: 960, cy: 540, z: 1.2, push: 0.02},
  {from: 235.0, cx: 740, cy: 600, z: 3.2, push: 0.05},
  {from: 237.5, cx: 960, cy: 360, z: 1.8, push: 0.03},
  {from: 242.0, cx: 1060, cy: 260, z: 2.6, push: 0.04},

  // Scene 7: The Grand Reveal & Snooze Coronation (244 - 300s)
  {from: 248.0, cx: 440, cy: 620, z: 2.5, push: 0.03},
  {from: 251.2, cx: 1060, cy: 260, z: 2.2, push: 0.04},
  {from: 254.5, cx: 960, cy: 540, z: 1.2, push: 0.03},
  {from: 256.2, cx: 1060, cy: 260, z: 2.8, push: 0.04},
  {from: 258.0, cx: 1040, cy: 620, z: 2.8, push: 0.05},
  {from: 262.2, cx: 740, cy: 620, z: 2.8, push: 0.04},
  {from: 265.5, cx: 740, cy: 660, z: 2.4, push: 0.03},
  {from: 268.0, cx: 1720, cy: 540, z: 1.7, push: 0.03},
  {from: 273.5, cx: 440, cy: 620, z: 2.5, push: 0.04},
  {from: 276.2, cx: 880, cy: 500, z: 2.0, push: 0.03},
  {from: 279.0, cx: 880, cy: 460, z: 3.0, push: 0.04},
  {from: 283.5, cx: 740, cy: 620, z: 2.9, push: 0.05},
  {from: 288.5, cx: 960, cy: 540, z: 1.3, push: 0.02},
  {from: 293.0, cx: 960, cy: 540, z: 1.05, push: 0.02},
  {from: 297.0, cx: 960, cy: 540, z: 0.95, push: 0.01},
];

// Rich Multi-Layer Paper Background (Never flat walls!)
const WrappedStageBackground: React.FC<{t: number}> = ({t}) => {
  return (
    <>
      {/* Sky atmosphere gradient with paper texture */}
      <div style={{position: 'absolute', inset: -400, background: 'linear-gradient(180deg, #DCEEF8 0%, #E9F7EF 50%, #FCF3CF 100%)'}} />

      <Svg>
        {/* Distant rolling jungle hills */}
        <g filter={pb_()}>
          <path d="M -300 520 Q 300 320 800 480 Q 1300 340 1800 460 Q 2200 360 2500 500 L 2500 1200 L -300 1200 Z" fill="#7DCEA0" opacity={0.65} />
          <path d="M -300 620 Q 200 460 700 580 Q 1200 480 1700 560 Q 2100 480 2500 600 L 2500 1200 L -300 1200 Z" fill="#52BE80" opacity={0.8} />
          <path d="M -300 700 Q 400 580 960 670 Q 1520 590 2500 690 L 2500 1200 L -300 1200 Z" fill="#27AE60" />
        </g>

        {/* Big Paper Canopy Trees flanking the stage */}
        <g filter={pb_()}>
          {/* Left giant banyan tree trunk & canopy */}
          <path d="M -150 1100 Q 80 750 120 400 L -250 400 Z" fill="#784212" />
          <circle cx={140} cy={340} r={280} fill="#1E8449" />
          <circle cx={-40} cy={220} r={220} fill="#229954" />
          <circle cx={320} cy={280} r={180} fill="#27AE60" />

          {/* Right canopy tree */}
          <path d="M 2070 1100 Q 1840 750 1800 400 L 2170 400 Z" fill="#6E2C00" />
          <circle cx={1780} cy={340} r={260} fill="#1E8449" />
          <circle cx={1960} cy={220} r={240} fill="#229954" />
          <circle cx={1600} cy={260} r={170} fill="#27AE60" />
        </g>

        {/* Giant Wooden "JUNGLE WRAPPED 2026" Stage Banner */}
        <g filter={pf_()}>
          <path d="M 240 140 Q 960 190 1680 140" stroke="#784212" strokeWidth={12} fill="none" />
          {/* Bunting flags along the vine */}
          {Array.from({length: 15}).map((_, i) => {
            const bx = 280 + i * 94;
            const by = 145 + Math.sin((i / 14) * Math.PI) * 44;
            const colors = [C.brick, C.mustard, '#2980B9', '#8E44AD', '#52BE80'];
            return (
              <polygon
                key={i}
                points={`${bx - 28},${by} ${bx + 28},${by} ${bx},${by + 52}`}
                fill={colors[i % colors.length]}
              />
            );
          })}
        </g>

        {/* Central Wooden Billboard / Signboard */}
        <g filter={pf_()}>
          <rect x={600} y={60} width={720} height={110} rx={18} fill="#FAD7A0" stroke="#B9770E" strokeWidth={8} />
          <text
            x={960}
            y={136}
            textAnchor="middle"
            fontFamily={F}
            fontWeight={900}
            fontSize={58}
            fill="#6E2C00"
            letterSpacing={3}
          >
            JUNGLE WRAPPED 2026
          </text>
        </g>

        {/* Stage Flooring: Rich Hardwood Timber Deck */}
        <g filter={pb_()}>
          <rect x={-300} y={860} width={2600} height={340} fill="#AF601A" />
          {/* Planks styling */}
          {Array.from({length: 8}).map((_, i) => (
            <line key={i} x1={-300} y1={860 + i * 40} x2={2300} y2={860 + i * 40} stroke="#7E5109" strokeWidth={5} />
          ))}
          {/* Stage Front Rim */}
          <rect x={-300} y={860} width={2600} height={20} fill="#D35400" />
        </g>
      </Svg>
    </>
  );
};

// Category Dynamic Stage Overlays & Visual Displays
const StageDisplays: React.FC<{t: number}> = ({t}) => {
  // Category 1: Distance (35s - 74s)
  if (t >= 34.5 && t < 73.5) {
    const k = iv(t, [34.5, 35.5], [0, 1]);
    return (
      <div style={{position: 'absolute', left: 740, top: 220, opacity: k, transform: `scale(${k})`}}>
        <div style={{background: '#FEF9E7', border: '8px solid #F39C12', borderRadius: 20, padding: '16px 28px', boxShadow: '0 12px 24px rgba(0,0,0,0.15)', textAlign: 'center'}}>
          <div style={{fontFamily: F, fontSize: 28, fontWeight: 900, color: '#D35400'}}>CATEGORY 1: DISTANCE</div>
          <div style={{fontFamily: F, fontSize: 44, fontWeight: 900, color: '#2C3E50', marginTop: 4}}>42,000 KM RAN</div>
          <div style={{fontFamily: F, fontSize: 24, fontWeight: 700, color: '#7F8C8D'}}>Slow Down Compliance: <span style={{color: '#C0392B', fontWeight: 900}}>0%</span></div>
        </div>
      </div>
    );
  }

  // Category 2: Papaya Mountain (74s - 114s)
  if (t >= 74.0 && t < 113.5) {
    const k = iv(t, [74.0, 75.0], [0, 1]);
    return (
      <>
        {/* Giant Papaya Badge */}
        <div style={{position: 'absolute', left: 880, top: 220, opacity: k, transform: `scale(${k})`}}>
          <div style={{background: '#FDEDEC', border: '8px solid #E74C3C', borderRadius: 20, padding: '16px 28px', textAlign: 'center'}}>
            <div style={{fontFamily: F, fontSize: 26, fontWeight: 900, color: '#C0392B'}}>NUTRITION & SNACKS</div>
            <div style={{fontFamily: F, fontSize: 42, fontWeight: 900, color: '#D35400', marginTop: 4}}>3,400 PAPAYAS</div>
            <div style={{fontFamily: F, fontSize: 22, fontWeight: 700, color: '#7F8C8D'}}>"It fell into my mouth!"</div>
          </div>
        </div>
        {/* Papaya stack behind Mango */}
        <Svg>
          <g filter={pf_()}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse key={i} cx={1180 + (i % 3) * 45} cy={820 - Math.floor(i / 3) * 35} rx={32} ry={22} fill="#F39C12" stroke="#D35400" strokeWidth={4} transform={`rotate(${i * 18} ${1180 + (i % 3) * 45} ${820 - Math.floor(i / 3) * 35})`} />
            ))}
          </g>
        </Svg>
      </>
    );
  }

  // Category 3: Sound & Vibrations (114s - 154s)
  if (t >= 114.5 && t < 153.5) {
    const k = iv(t, [114.5, 115.5], [0, 1]);
    return (
      <div style={{position: 'absolute', left: 820, top: 220, opacity: k, transform: `scale(${k})`}}>
        <div style={{background: '#E8F8F5', border: '8px solid #16A085', borderRadius: 20, padding: '16px 28px', textAlign: 'center'}}>
          <div style={{fontFamily: F, fontSize: 26, fontWeight: 900, color: '#117A65'}}>SEISMIC & VOCAL IMPACT</div>
          <div style={{fontFamily: F, fontSize: 38, fontWeight: 900, color: '#16A085', marginTop: 4}}>1,200,000 WORDS</div>
          <div style={{fontFamily: F, fontSize: 22, fontWeight: 700, color: '#7F8C8D'}}>Ellie: 3 Valleys Shaken</div>
        </div>
      </div>
    );
  }

  // Category 4: Majesty Score (154s - 194s)
  if (t >= 154.5 && t < 193.5) {
    const k = iv(t, [154.5, 155.5], [0, 1]);
    return (
      <div style={{position: 'absolute', left: 840, top: 220, opacity: k, transform: `scale(${k})`}}>
        <div style={{background: '#FEF5E7', border: '8px solid #F39C12', borderRadius: 20, padding: '16px 28px', textAlign: 'center'}}>
          <div style={{fontFamily: F, fontSize: 26, fontWeight: 900, color: '#B9770E'}}>MAJESTY & GROOMING</div>
          <div style={{fontFamily: F, fontSize: 40, fontWeight: 900, color: '#B7950B', marginTop: 4}}>2,000 HRS MIRROR TIME</div>
          <div style={{fontFamily: F, fontSize: 22, fontWeight: 700, color: '#C0392B'}}>Aug 12 Butterfly Incident: -90%</div>
        </div>
      </div>
    );
  }

  // Category 5: Overheating Projector (194s - 244s)
  if (t >= 194.5 && t < 244.0) {
    const steamK = (t * 4) % 1;
    return (
      <Svg>
        {/* Steam Puffs & Sparks */}
        <g filter={pf_()}>
          <circle cx={960} cy={720 - steamK * 60} r={18 + steamK * 20} fill="#EAEDED" opacity={1 - steamK} />
          <circle cx={980} cy={710 - steamK * 80} r={14 + steamK * 18} fill="#D5D8DC" opacity={1 - steamK} />
          {/* Sparks */}
          {Math.sin(t * 30) > 0.4 && (
            <path d={`M 960 740 L ${940 + Math.sin(t * 50) * 30} ${700 + Math.cos(t * 50) * 30}`} stroke="#F1C40F" strokeWidth={6} />
          )}
        </g>
      </Svg>
    );
  }

  // Winner Announcement: Snooze 8,760 Hours (245s - 300s)
  if (t >= 248.0) {
    const k = iv(t, [248.0, 250.0], [0, 1]);
    return (
      <div style={{position: 'absolute', left: 740, top: 180, opacity: k, transform: `scale(${k})`}}>
        <div style={{background: '#FEF9E7', border: '10px solid #F1C40F', borderRadius: 24, padding: '20px 36px', textAlign: 'center', boxShadow: '0 16px 32px rgba(241,196,15,0.4)'}}>
          <div style={{fontFamily: F, fontSize: 32, fontWeight: 900, color: '#B7950B'}}>2026 JUNGLE RESIDENT OF THE YEAR</div>
          <div style={{fontFamily: F, fontSize: 52, fontWeight: 900, color: '#D35400', marginTop: 6}}>SNOOZE THE SLOTH</div>
          <div style={{fontFamily: F, fontSize: 28, fontWeight: 800, color: '#27AE60'}}>8,760 / 8,760 HOURS ASLEEP (100%)</div>
        </div>
      </div>
    );
  }

  return null;
};

// Wooden Podium Component for Turtel (Props rest firmly on podium desk, never float!)
const TurtelPodium: React.FC<{x: number; y: number; hasTrophy?: boolean}> = ({x, y, hasTrophy}) => (
  <Svg>
    <g filter={pf_()}>
      {/* Podium Base & Pillar */}
      <polygon points={`${x - 85},${y + 200} ${x + 85},${y + 200} ${x + 55},${y + 20} ${x - 55},${y + 20}`} fill="#6E2C00" />
      <polygon points={`${x - 95},${y + 200} ${x + 95},${y + 200} ${x + 90},${y + 220} ${x - 90},${y + 220}`} fill="#4A235A" />
      {/* Top Lectern Desk */}
      <polygon points={`${x - 90},${y + 20} ${x + 90},${y + 20} ${x + 75},${y - 10} ${x - 75},${y - 10}`} fill="#935116" />
      {/* Microphone */}
      <line x1={x + 35} y1={y - 10} x2={x + 45} y2={y - 45} stroke="#2C3E50" strokeWidth={6} strokeLinecap="round" />
      <circle cx={x + 47} cy={y - 50} r={10} fill="#566573" />
      {/* Paper Stats Sheet on desk */}
      <polygon points={`${x - 50},${y + 10} ${x - 10},${y + 12} ${x - 12},${y - 5} ${x - 48},${y - 6}`} fill="#FDFEFE" stroke="#BDC3C7" strokeWidth={2} />

      {/* Golden Pillow Trophy (Resting solidly on top of podium desk) */}
      {hasTrophy && (
        <g transform={`translate(${x - 40}, ${y - 40})`}>
          {/* Golden Cushion / Pillow */}
          <rect x={-30} y={-18} width={60} height={36} rx={12} fill="#F1C40F" stroke="#B7950B" strokeWidth={5} />
          {/* Tuft button */}
          <circle cx={0} cy={0} r={5} fill="#D4AC0D" />
          {/* Sparkles */}
          <polygon points="0,-28 4,-20 12,-20 6,-14 8,-6 0,-12 -8,-6 -6,-14 -12,-20 -4,-20" fill="#FFF9C4" />
        </g>
      )}
    </g>
  </Svg>
);

// High-Tech Jungle Steam Projector on Wooden Stand
const JungleProjector: React.FC<{x: number; y: number; shaking?: boolean}> = ({x, y, shaking}) => {
  const shakeOff = shaking ? (Math.random() - 0.5) * 8 : 0;
  return (
    <Svg>
      <g filter={pf_()} transform={`translate(${shakeOff}, 0)`}>
        {/* Wooden 4-legged tripod stand */}
        <line x1={x - 45} y1={y + 140} x2={x - 15} y2={y + 30} stroke="#784212" strokeWidth={8} />
        <line x1={x + 45} y1={y + 140} x2={x + 15} y2={y + 30} stroke="#784212" strokeWidth={8} />
        <line x1={x} y1={y + 140} x2={x} y2={y + 30} stroke="#6E2C00" strokeWidth={7} />
        {/* Projector metal box */}
        <rect x={x - 55} y={y - 30} width={110} height={60} rx={10} fill="#34495E" stroke="#1B2631" strokeWidth={5} />
        {/* Brass Lens emitting light cone */}
        <polygon points={`${x + 55},${y - 15} ${x + 75},${y - 25} ${x + 75},${y + 25} ${x + 55},${y + 15}`} fill="#D4AC0D" stroke="#9A7D0A" strokeWidth={4} />
        {/* Light beam */}
        <polygon points={`${x + 75},${y} ${x + 400},${y - 120} ${x + 400},${y + 120}`} fill="#FCF3CF" opacity={0.3} />
        {/* Dials & Gauges */}
        <circle cx={x - 25} cy={y} r={12} fill="#ECF0F1" stroke="#C0392B" strokeWidth={3} />
        <circle cx={x + 15} cy={y} r={10} fill="#ECF0F1" stroke="#27AE60" strokeWidth={3} />
      </g>
    </Svg>
  );
};

export const JungleWrapped: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  // Active Shot from 93 camera cuts
  const cam = shotAt(SHOTS, t);

  // Talking flags
  const isTurtelTalk = talking('turtel', t);
  const isZipTalk = talking('zip', t);
  const isMangoTalk = talking('mango', t);
  const isPipTalk = talking('pip', t);
  const isEllieTalk = talking('ellie', t);
  const isLeoTalk = talking('leo', t);
  const isSnoozeTalk = talking('snooze', t);

  // Leo viseme
  const visLeo = visemeAt(words, 'leo', t);

  // Short clean cut-flash (<= 0.08s, low opacity <= 0.22)
  const isCut = cam.since < 0.08;
  const cutFlash = isCut ? 0.2 : 0;

  // Fade out at end
  const fade = iv(t, [298.5, 300.0], [0, 1]);

  // Dynamic actions
  const zipHop = (t >= 6.8 && t < 12.3) || (t >= 44.0 && t < 47.5) || (t >= 66.5 && t < 70.5) || (t >= 205.5 && t < 209.5) ? Math.abs(Math.sin(t * 16)) * 25 : 0;
  const mangoChew = (t >= 16.5 && t < 20.0) || (t >= 82.0 && t < 86.5) || (t >= 102.5 && t < 107.5);
  const pipFlap = isPipTalk ? Math.abs(Math.sin(t * 22)) * 0.8 : 0;
  const ellieStomp = (t >= 121.5 && t < 125.5) || (t >= 132.5 && t < 135.5) ? Math.abs(Math.sin(t * 8)) * 12 : 0;
  const snoozeY = t >= 276.0 ? iv(t, [276.0, 278.5], [260, 480]) : 260;
  const snoozeX = t >= 276.0 ? iv(t, [276.0, 278.5], [1060, 880]) : 1060;
  const hasPodiumTrophy = t >= 273.0;

  return (
    <AbsoluteFill style={{background: '#FCF3CF'}}>
      <PaperDefs />

      {/* Main Virtual Camera (Rule 1: All character centers >= 200px apart!) */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        {/* Multi-layer Paper Cutout Stage Background (Rule 3: Rich jungle, NO flat walls!) */}
        <WrappedStageBackground t={t} />

        {/* Dynamic Category Banners & Stats Cards */}
        <StageDisplays t={t} />

        {/* Center Stage Jungle Projector (x=960) */}
        <JungleProjector x={960} y={660} shaking={t >= 214.5 && t < 228.0} />

        {/* Character 1: Turtel at Podium (Center x=440, y=660) */}
        <Turtel
          x={440}
          y={660}
          mouth={isTurtelTalk ? mouthOf('turtel', t, pf) : 0}
          blink={blink(tc)}
          t={t}
          scale={0.88}
        />
        <TurtelPodium x={440} y={670} hasTrophy={hasPodiumTrophy} />

        {/* Character 2: Zip the Rabbit (Center x=740, y=660) - 300px from Turtel! */}
        <Zip
          x={740}
          y={660 - zipHop}
          mouth={isZipTalk ? mouthOf('zip', t, pf) : 0}
          running={zipHop > 0}
          t={t}
          scale={0.88}
          flip={false}
        />

        {/* Character 3: Mango the Monkey (Center x=1040, y=660) - 300px from Zip! */}
        <Mango
          x={1040}
          y={660}
          mouth={isMangoTalk ? mouthOf('mango', t, pf) : (mangoChew ? 0.6 : 0)}
          scale={0.86}
          t={t}
          flip={false}
        />

        {/* Character 4: Leo the Lion (Center x=1340, y=660) - 300px from Mango! */}
        <Leo
          x={1340}
          y={660}
          mouth={isLeoTalk ? mouthOf('leo', t, pf) : 0}
          viseme={visLeo}
          scale={0.88}
          t={t}
          flip={true}
          mood={t >= 181.5 && t < 193.0 ? 'scared' : 'proud'}
        />

        {/* Character 5: Ellie the Elephant (Center x=1720, y=560) - 380px from Leo! */}
        <Ellie
          x={1720}
          y={560 - ellieStomp}
          talking={isEllieTalk}
          scale={0.92}
          t={t}
          flip={true}
        />

        {/* Character 6: Pip the Parrot (Perched up high on Stage Arch x=580, y=260) */}
        <Pip
          x={580}
          y={260}
          mouth={isPipTalk ? mouthOf('pip', t, pf) : 0}
          flap={pipFlap}
          scale={0.85}
          flip={false}
          t={t}
        />

        {/* Character 7: Snooze the Sloth (Hanging upside down on hammock branch x=snoozeX, y=snoozeY) */}
        <Snooze
          x={snoozeX}
          y={snoozeY}
          mouth={isSnoozeTalk ? mouthOf('snooze', t, pf) : 0}
          reach={t >= 278.0 ? 0.7 : 0}
          scale={0.86}
          t={t}
        />

        {/* Foreground Paper Leaves framing camera */}
        <Svg>
          <g filter={pb_()}>
            <path d="M -100 1080 Q 80 840 220 920 Q 80 1040 -100 1080 Z" fill="#145A32" />
            <path d="M 2020 1080 Q 1840 840 1700 920 Q 1840 1040 2020 1080 Z" fill="#145A32" />
          </g>
        </Svg>
      </Camera>

      {/* Synchronized Word Captions */}
      <Captions t={t} font={F} words={words} />

      {/* Paper Texture Overlay */}
      <PaperTexture opacity={0.32} />
      <Finish />

      {/* Subtle Cut Flash (< 0.08s, max 0.2 opacity) */}
      {cutFlash > 0 && (
        <AbsoluteFill style={{background: '#FFF', opacity: cutFlash, pointerEvents: 'none'}} />
      )}

      {/* End Scene Fade to Black */}
      {fade > 0 && (
        <AbsoluteFill style={{background: '#000', opacity: fade, pointerEvents: 'none'}} />
      )}

      {/* Stereo Audio Soundtrack (Music + VO + SFX) */}
      <Audio src={staticFile('wrapped/mix.wav')} />
    </AbsoluteFill>
  );
};

// Main Horizontal Thumbnail (1280x720) - Rule 6 compliant: Props resting, bold clear text, no broken emojis!
export const JungleWrappedThumb: React.FC = () => {
  BOIL = 0;
  return (
    <AbsoluteFill style={{background: '#FCF3CF'}}>
      <PaperDefs />
      <Camera W={1280} H={720} cx={960} cy={540} z={0.9}>
        <WrappedStageBackground t={0} />

        {/* Turtel at Podium with Golden Pillow Trophy firmly resting on desk */}
        <Turtel x={520} y={630} mouth={0.3} blink={false} t={0} scale={0.95} />
        <TurtelPodium x={520} y={640} hasTrophy={true} />

        {/* Snooze upside down holding "100% SLEEP" badge */}
        <Snooze x={960} y={320} mouth={0.2} reach={0.6} scale={1.05} t={0} />

        {/* Shocked Zip with speed lines */}
        <Zip x={1380} y={620} mouth={0.8} t={0} scale={0.95} flip={true} shock={0.8} />
      </Camera>

      {/* Giant Viral Paper Cutout Headline */}
      <div style={{position: 'absolute', left: 60, top: 40, background: '#C0392B', padding: '12px 36px', borderRadius: 16, transform: 'rotate(-2deg)', filter: 'url(#paper0)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)'}}>
        <span style={{fontFamily: F, fontWeight: 900, fontSize: 52, color: '#FFF'}}>
          JUNGLE WRAPPED 2026!
        </span>
      </div>

      <div style={{position: 'absolute', right: 60, bottom: 40, background: '#F1C40F', padding: '14px 40px', borderRadius: 16, transform: 'rotate(2deg)', filter: 'url(#paper0)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)'}}>
        <span style={{fontFamily: F, fontWeight: 900, fontSize: 56, color: '#6E2C00'}}>
          8,760 HOURS OF SLEEP?!
        </span>
      </div>

      <PaperTexture opacity={0.3} />
    </AbsoluteFill>
  );
};
