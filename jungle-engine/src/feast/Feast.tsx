// "Mango Ate the Whole Jungle Feast": Thanksgiving 5-Minute Special (300 s / 9000 frames)
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie} from '../props';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat} from '../upgrade';
import {SunsetFeastBackground, BanquetTable, ChonkyMango, KingMelon} from './FeastProps';
import tl from './tl.json';

const W = 1920, H = 1080;
const SC: any = tl.SC;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);

const SHOTS: Shot[] = [
  // Scene 1: Kitchen Prep (0 - 20s)
  {from: 0, cx: 800, cy: 620, z: 1.15, push: 0.05},
  {from: 8.5, cx: 1350, cy: 580, z: 1.25, push: 0.03},
  {from: 14.0, cx: 700, cy: 660, z: 1.2, push: 0.04},

  // Scene 2: Banquet Intro (20 - 45s)
  {from: 20.0, cx: 960, cy: 550, z: 1.0, push: 0.08},
  {from: 34.0, cx: 450, cy: 680, z: 1.3},

  // Scene 3: Wash Break (45 - 60s)
  {from: 45.0, cx: 960, cy: 580, z: 1.05},
  {from: 53.0, cx: 800, cy: 640, z: 1.15},

  // Scene 4: Crime Scene (60 - 80s)
  {from: 60.0, cx: 960, cy: 600, z: 1.15, push: 0.05},
  {from: 68.0, cx: 960, cy: 560, z: 1.45}, // Extreme reaction zoom on Turtel!
  {from: 74.0, cx: 720, cy: 640, z: 1.3},

  // Scene 5: Investigation (80 - 105s)
  {from: 80.0, cx: 1100, cy: 620, z: 1.2},
  {from: 89.0, cx: 960, cy: 750, z: 1.25, push: 0.04},
  {from: 95.0, cx: 480, cy: 700, z: 1.3},

  // Scene 6: Unmask Mango (105 - 140s)
  {from: 105.0, cx: 960, cy: 760, z: 1.25},
  {from: 113.0, cx: 960, cy: 820, z: 1.45}, // Close up on bloated Mango
  {from: 123.0, cx: 820, cy: 680, z: 1.3},
  {from: 132.0, cx: 960, cy: 820, z: 1.35},

  // Scene 7: Zip Forage (140 - 170s)
  {from: 140.0, cx: 820, cy: 660, z: 1.25},
  {from: 153.0, cx: 960, cy: 640, z: 1.2},
  {from: 160.0, cx: 850, cy: 620, z: 1.3},

  // Scene 8: Snooze Emergency Fig (170 - 205s)
  {from: 170.0, cx: 520, cy: 680, z: 1.3},
  {from: 187.0, cx: 620, cy: 700, z: 1.45}, // Close up on the tiny fig
  {from: 194.0, cx: 960, cy: 720, z: 1.25},

  // Scene 9: Ellie Tree Shake (205 - 240s)
  {from: 205.0, cx: 1380, cy: 520, z: 1.1},
  {from: 215.0, cx: 1380, cy: 450, z: 0.95}, // Wide view of giant tree
  {from: 226.0, cx: 960, cy: 580, z: 1.15},

  // Scene 10: Melon Trampoline Bounce (240 - 265s)
  {from: 240.0, cx: 960, cy: 740, z: 1.3}, // Impact on Mango belly
  {from: 249.0, cx: 960, cy: 400, z: 1.05}, // Sky explosion
  {from: 256.0, cx: 960, cy: 600, z: 1.15},

  // Scene 11: Feast Celebrate (265 - 290s)
  {from: 265.0, cx: 960, cy: 560, z: 1.0, push: 0.05},
  {from: 276.0, cx: 880, cy: 600, z: 1.15},

  // Scene 12: Outro Button Joke (290 - 300s)
  {from: 290.0, cx: 960, cy: 620, z: 1.28},
  {from: 295.0, cx: 960, cy: 720, z: 1.4},
];

export const Feast: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  const boil = useBoil();
  const cam = shotAt(SHOTS, t);

  // Screen shakes on key comedic impacts:
  // 68.5s: Turtel shock zoom
  // 219.8s: Ellie tree trunk ram
  // 241.5s: Melon impact on Mango belly
  const shockHit = t >= 68.5 && t <= 69.2;
  const treeSlam = t >= 219.8 && t <= 220.6;
  const melonImpact = t >= 241.2 && t <= 242.0;
  const shake = shockHit
    ? Math.sin(t * 110) * 12
    : treeSlam
    ? Math.sin(t * 80) * 16
    : melonImpact
    ? Math.sin(t * 90) * 18
    : 0;

  // Mouth visemes from word timestamps
  const vTurtel = mouthOf('turtel', t, pf);
  const vZip = mouthOf('zip', t, pf);
  const vEllie = talking('ellie', t);
  const vSnooze = mouthOf('snooze', t, pf);
  const vMango = mouthOf('mango', t, pf);

  // Table Platter States:
  // Covered: 0 to 60s
  // Empty: 60 to 250s
  // With Melon Slices: 250 to 300s
  const platesCovered = t < 60;
  const platesEmpty = t >= 60 && t < 250;
  const platesWithMelon = t >= 250;

  // Falling Melon Physics in Scene 9 & 10 (220 - 241.5s)
  const melonFalling = t >= 220 && t < 241.5;
  const melonY = iv(t, [220, 241.4], [100, 780], Easing.in(Easing.quad));

  // Melon Trampoline Bounce (241.5 - 250s)
  const melonBouncing = t >= 241.5 && t < 250.0;
  const bounceY = iv(t, [241.5, 245.0, 249.5], [780, 160, 680], Easing.out(Easing.quad));
  const bounceX = iv(t, [241.5, 249.5], [960, 960]);

  // Falling Melon Slices Fireworks in Scene 10 (249 - 258s)
  const slicesFalling = t >= 249 && t <= 258;

  // Zip speed forage animations (140 - 153s)
  const zipSprinting = t >= 141.5 && t < 153.0;
  const zipX = zipSprinting ? 960 + Math.sin(t * 22) * 550 : 720;

  // Turtel sunglasses in outro (296 - 300s)
  const glassesOn = t >= 296.5;

  return (
    <AbsoluteFill style={{background: '#FDF3E3'}}>
      <PaperDefs />

      {/* Virtual Camera */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
        {/* Brand New Golden Sunset Feast Background */}
        <SunsetFeastBackground t={t} />

        {/* --- SCENE 1: Kitchen Prep Area (0 - 20s) --- */}
        {t < 20 && (
          <div style={{position: 'absolute', left: 0, top: 0}}>
            {/* Prep Counter */}
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
              <g filter={`url(#paper${boil})`}>
                <rect x={400} y={720} width={1120} height={160} rx={18} fill="#7A4E2C" />
                <rect x={410} y={730} width={1100} height={20} rx={6} fill="#9C6B42" />
                {/* Chopping Board & Carrots */}
                <rect x={600} y={710} width={140} height={35} rx={6} fill="#C49A6C" />
                <polygon points="650,715 690,705 685,725" fill="#E05520" />
                {/* 4-Tier Pie */}
                <ellipse cx={1280} cy={715} rx={85} ry={25} fill="#D48C3A" />
                <ellipse cx={1280} cy={685} rx={65} ry={20} fill="#B85A28" />
                <ellipse cx={1280} cy={660} rx={45} ry={15} fill="#6A1B4D" />
                <circle cx={1280} cy={645} r={12} fill="#C85A32" />
              </g>
            </svg>

            {/* Turtel Head Chef */}
            <Turtel
              x={640}
              y={730}
              scale={0.9}
              mouth={vTurtel}
              t={tc}
              wave={t < 6 ? Math.sin(t * 8) * 0.4 : 0}
            />

            {/* Zip Chopping */}
            <Zip
              x={880}
              y={720}
              scale={0.75}
              mouth={vZip}
              running={t >= 14}
              t={tc}
            />

            {/* Ellie with Pie */}
            <Ellie
              x={1380}
              y={710}
              scale={0.88}
              flip={true}
              talking={vEllie}
              t={tc}
            />
          </div>
        )}

        {/* --- SCENE 2 through 12: Banquet Table Area (20 - 300s) --- */}
        {t >= 20 && (
          <div style={{position: 'absolute', left: 0, top: 0}}>
            {/* The Grand Banquet Table */}
            <BanquetTable
              x={960}
              y={740}
              scale={1.05}
              platesCovered={platesCovered}
              platesEmpty={platesEmpty}
              platesWithMelon={platesWithMelon}
            />

            {/* Turtel Host (Left of Table) */}
            <Turtel
              x={520}
              y={760}
              scale={0.92}
              mouth={vTurtel}
              surprised={t >= 68 && t < 105 ? 1 : 0}
              sad={t >= 68 && t < 105 ? 1 : 0}
              glasses={glassesOn}
              t={tc}
            />

            {/* Zip Server */}
            <Zip
              x={zipX}
              y={750}
              scale={0.78}
              mouth={vZip}
              shock={t >= 68 && t < 105 ? 1 : 0}
              running={zipSprinting}
              t={tc}
            />

            {/* Ellie (Right of Table) */}
            <Ellie
              x={1480}
              y={740}
              scale={0.85}
              flip={true}
              talking={vEllie}
              t={tc}
            />

            {/* Snooze (Far Left on Chair) */}
            <Snooze
              x={320}
              y={760}
              scale={0.8}
              mouth={vSnooze}
              reach={t >= 187 && t < 194 ? iv(t, [187, 192], [0, 1]) : 0}
              t={tc}
            />

            {/* Chonky Mango (Lying under table, revealed at 90s+) */}
            {t >= 90 && (
              <ChonkyMango
                x={960}
                y={840}
                scale={0.92}
                burp={t >= 102 && t <= 106 || t >= 132 && t <= 136 || t >= 295}
                t={tc}
              />
            )}

            {/* Falling 100-Pound King Melon in Scene 9 & 10 */}
            {melonFalling && (
              <KingMelon x={960} y={melonY} scale={1.1} rot={t * 220} />
            )}

            {/* Trampoline Bouncing Melon */}
            {melonBouncing && (
              <KingMelon x={bounceX} y={bounceY} scale={1.15} rot={t * 440} />
            )}

            {/* Melon Fireworks Slices Falling */}
            {slicesFalling && (
              <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
                <g filter={`url(#paper${boil})`}>
                  {Array.from({length: 16}).map((_, i) => {
                    const sx = 400 + i * 75;
                    const sy = iv(t, [249, 256], [180 - (i % 4) * 40, 760]);
                    return (
                      <g key={i} transform={`translate(${sx} ${sy}) rotate(${i * 45 + t * 90})`}>
                        <path d="M -22 0 Q 0 -22 22 0 Z" fill="#F4A261" stroke="#4F8A38" strokeWidth={3} />
                      </g>
                    );
                  })}
                </g>
              </svg>
            )}

            {/* Zip's Forage Basket with Pinecones and Boot (Scene 7: 153 - 170s) */}
            {t >= 153 && t < 170 && (
              <svg style={{position: 'absolute', left: 820, top: 720, overflow: 'visible'}} width={1} height={1}>
                <g filter={`url(#paper${boil})`}>
                  {/* Woven Basket */}
                  <rect x={-40} y={-30} width={80} height={55} rx={8} fill="#B8925A" />
                  {/* Pinecones */}
                  <circle cx={-15} cy={-40} r={14} fill="#6A4E32" />
                  <circle cx={15} cy={-42} r={14} fill="#6A4E32" />
                  {/* Old boot */}
                  <polygon points="-25,-55 -5,-55 -5,-35 -35,-35" fill="#3D405B" />
                  {/* Cactus */}
                  <rect x={-5} y={-65} width={15} height={35} rx={6} fill="#5E8348" />
                </g>
              </svg>
            )}

            {/* Snooze's Emergency Fig (Scene 8: 187 - 194s) */}
            {t >= 187 && t < 194 && (
              <svg style={{position: 'absolute', left: 450, top: 730, overflow: 'visible'}} width={1} height={1}>
                <g filter={`url(#paper${boil})`}>
                  <circle cx={0} cy={0} r={16} fill="#F5B82E" />
                  <circle cx={0} cy={0} r={28} fill="rgba(255,214,90,0.4)" />
                  <text x={-6} y={6} fill="#FFFFFF" fontSize={18} fontWeight={800}>✦</text>
                </g>
              </svg>
            )}

            {/* Sweat drops on Turtel when shocked (68 - 80s) */}
            {t >= 68 && t < 80 && (
              <Sweat x={580} y={640} t={t} s={1.6} />
            )}
          </div>
        )}
      </Camera>

      {/* Word-level subtitles on torn paper */}
      <Captions t={t} font={F} words={words} top={915} size={58} />

      {/* Complete Audio Mix (Voices + SFX + Procedural Soundtrack) */}
      <Audio src={staticFile('feast/mix.wav')} />

      {/* Handcrafted Paper texture & finish layers */}
      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};
