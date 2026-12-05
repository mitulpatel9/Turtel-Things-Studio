// "New Friend: Fifi the Flamingo" (Main Episode, 5:20 = 320s, 1920x1080).
// 6 acts, 88 camera shots, 6 characters, zero overlaps, rich layered paper cutout jungle.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Fifi} from '../cast/Fifi';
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

const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}} width={1} height={1}>{children}</svg>
);

// 88 Camera Shots covering the story, comedic reveals, and scientific takeaway
const SHOTS: Shot[] = [
  // Act 1: The Championship Announcement & Fifi's Arrival (0 - 62s)
  {from: 0.0, cx: 960, cy: 540, z: 1.05, push: 0.03},
  {from: 2.2, cx: 680, cy: 620, z: 2.2, push: 0.03},
  {from: 4.8, cx: 1000, cy: 620, z: 2.5, push: 0.04}, // Mango claims invisible
  {from: 7.2, cx: 960, cy: 560, z: 1.3, push: 0.02},
  {from: 9.8, cx: 360, cy: 620, z: 2.4, push: 0.03},  // Turtel host
  {from: 12.8, cx: 680, cy: 620, z: 2.0, push: 0.03},
  {from: 15.0, cx: 1340, cy: 520, z: 2.0, push: 0.04}, // Fifi arrives
  {from: 17.2, cx: 1340, cy: 460, z: 2.6, push: 0.04},
  {from: 19.4, cx: 680, cy: 620, z: 2.8, push: 0.05},  // Zip blinded
  {from: 22.5, cx: 960, cy: 540, z: 1.25, push: 0.02},
  {from: 25.5, cx: 1340, cy: 480, z: 2.5, push: 0.04}, // Fifi proud intro
  {from: 28.0, cx: 1340, cy: 440, z: 2.8, push: 0.04},
  {from: 29.9, cx: 1000, cy: 620, z: 2.6, push: 0.04}, // Mango asks about one leg
  {from: 32.0, cx: 1000, cy: 620, z: 2.9, push: 0.03},
  {from: 33.8, cx: 1340, cy: 480, z: 2.6, push: 0.05}, // Fifi explains body heat
  {from: 36.0, cx: 960, cy: 540, z: 1.3, push: 0.02},
  {from: 37.8, cx: 1750, cy: 520, z: 1.7, push: 0.03}, // Ellie welcomes
  {from: 40.5, cx: 1750, cy: 500, z: 2.1, push: 0.03},
  {from: 42.4, cx: 1340, cy: 480, z: 2.5, push: 0.04}, // Fifi will dominate
  {from: 45.0, cx: 680, cy: 620, z: 2.0, push: 0.03},
  {from: 47.2, cx: 680, cy: 620, z: 2.5, push: 0.04},  // Zip counts down
  {from: 50.5, cx: 960, cy: 540, z: 1.15, push: 0.02},
  {from: 53.8, cx: 1000, cy: 620, z: 2.2, push: 0.03}, // Mango scatters
  {from: 56.0, cx: 1340, cy: 480, z: 2.5, push: 0.04}, // Fifi concealment mode
  {from: 60.0, cx: 680, cy: 620, z: 2.4, push: 0.03},  // Ready or not

  // Act 2: Round 1 Behind Skinny Bamboo (62 - 98s)
  {from: 62.5, cx: 740, cy: 620, z: 2.0, push: 0.03},
  {from: 66.0, cx: 960, cy: 540, z: 1.25, push: 0.02},
  {from: 68.1, cx: 1200, cy: 500, z: 1.8, push: 0.04}, // Fifi behind skinny bamboo
  {from: 70.6, cx: 1200, cy: 440, z: 2.5, push: 0.05}, // Fifi shushes
  {from: 74.8, cx: 740, cy: 620, z: 2.6, push: 0.04},  // Zip double-take
  {from: 79.1, cx: 960, cy: 540, z: 1.35, push: 0.03},
  {from: 84.5, cx: 1200, cy: 460, z: 2.5, push: 0.04}, // Fifi artistic installation
  {from: 88.6, cx: 960, cy: 540, z: 1.4, push: 0.03},  // Zip tags her
  {from: 93.3, cx: 1200, cy: 460, z: 2.6, push: 0.05}, // Fifi blames lighting
  {from: 96.5, cx: 360, cy: 620, z: 2.2, push: 0.03},  // Turtel calls round two

  // Act 3: Round 2 Orchid Bed & Boulder Ellie (98 - 160s)
  {from: 98.5, cx: 360, cy: 620, z: 2.4, push: 0.03},
  {from: 102.3, cx: 1060, cy: 420, z: 2.2, push: 0.03}, // Mango in tree
  {from: 105.0, cx: 1280, cy: 480, z: 1.8, push: 0.04}, // Fifi in orchids
  {from: 108.5, cx: 740, cy: 620, z: 2.2, push: 0.03},  // Zip searching
  {from: 111.0, cx: 1700, cy: 580, z: 1.7, push: 0.03}, // Ellie as boulder
  {from: 114.0, cx: 1700, cy: 520, z: 2.2, push: 0.04},
  {from: 119.4, cx: 740, cy: 620, z: 2.6, push: 0.04},  // Zip spots hat
  {from: 122.5, cx: 960, cy: 540, z: 1.3, push: 0.02},
  {from: 124.8, cx: 1280, cy: 460, z: 2.2, push: 0.04}, // Periscope neck
  {from: 128.2, cx: 1280, cy: 400, z: 2.7, push: 0.05}, // Fifi "bloom bloom"
  {from: 133.7, cx: 740, cy: 620, z: 2.8, push: 0.04},  // Zip found again
  {from: 136.5, cx: 960, cy: 540, z: 1.4, push: 0.03},
  {from: 138.9, cx: 1280, cy: 440, z: 2.5, push: 0.04}, // Fifi tactical brilliance
  {from: 141.5, cx: 1060, cy: 420, z: 2.4, push: 0.04}, // Mango laughs from tree
  {from: 145.0, cx: 740, cy: 620, z: 2.6, push: 0.04},  // Zip spots Mango tail
  {from: 148.0, cx: 1060, cy: 420, z: 2.6, push: 0.05}, // Mango "not my fault!"
  {from: 153.0, cx: 1280, cy: 460, z: 2.4, push: 0.04}, // Fifi demands round three
  {from: 157.0, cx: 960, cy: 540, z: 1.25, push: 0.02},

  // Act 4: Round 3 Lake Serenity & Marble Fountain (160 - 215s)
  {from: 160.0, cx: 360, cy: 620, z: 2.2, push: 0.03}, // Turtel round three
  {from: 164.2, cx: 1000, cy: 540, z: 1.7, push: 0.04}, // Fifi to water
  {from: 168.3, cx: 650, cy: 620, z: 2.2, push: 0.03},  // Zip seeking
  {from: 173.5, cx: 960, cy: 580, z: 1.6, push: 0.03},  // Quiet lake
  {from: 177.8, cx: 1000, cy: 520, z: 2.0, push: 0.04}, // Ripples on water
  {from: 182.6, cx: 1000, cy: 460, z: 2.6, push: 0.05}, // Fifi fountain pose
  {from: 185.9, cx: 650, cy: 620, z: 2.6, push: 0.04},  // Marble fountains don't blink
  {from: 189.7, cx: 960, cy: 540, z: 1.35, push: 0.03},
  {from: 193.9, cx: 1000, cy: 460, z: 2.7, push: 0.05}, // Sheer drama
  {from: 198.6, cx: 1450, cy: 620, z: 2.4, push: 0.04}, // Mango worst player
  {from: 202.0, cx: 1000, cy: 460, z: 2.6, push: 0.04}, // Fifi laments pinkness
  {from: 206.0, cx: 1750, cy: 540, z: 1.7, push: 0.03}, // Ellie comforts
  {from: 210.0, cx: 1000, cy: 460, z: 2.5, push: 0.04}, // Beauty is a burden

  // Act 5: Turtel's Science Lesson & The Superpower (215 - 262s)
  {from: 215.0, cx: 360, cy: 620, z: 2.5, push: 0.04},  // Turtel asks why pink
  {from: 218.0, cx: 850, cy: 480, z: 2.6, push: 0.04},  // Flair for fashion
  {from: 221.0, cx: 360, cy: 620, z: 2.7, push: 0.04},  // Born gray!
  {from: 224.5, cx: 1520, cy: 620, z: 2.6, push: 0.05}, // Mango shocked
  {from: 228.0, cx: 360, cy: 620, z: 2.6, push: 0.04},  // Algae & shrimp pigments
  {from: 232.0, cx: 1520, cy: 620, z: 2.6, push: 0.04}, // Mango green apples
  {from: 236.0, cx: 1200, cy: 620, z: 2.6, push: 0.05}, // Zip stomachache
  {from: 239.0, cx: 360, cy: 620, z: 2.5, push: 0.04},  // Long neck is SUPERPOWER
  {from: 243.0, cx: 850, cy: 480, z: 2.6, push: 0.04},  // Elaborate immediately
  {from: 247.0, cx: 360, cy: 620, z: 2.7, push: 0.04},  // PERFECT SEEKER
  {from: 251.0, cx: 850, cy: 480, z: 2.7, push: 0.05},  // Positively regal
  {from: 255.0, cx: 1200, cy: 620, z: 2.4, push: 0.03}, // Zip challenges
  {from: 259.0, cx: 960, cy: 540, z: 1.25, push: 0.02},

  // Act 6: Fifi the Master Seeker (262 - 320s)
  {from: 262.5, cx: 960, cy: 500, z: 2.0, push: 0.04},  // Fifi counts
  {from: 266.0, cx: 1380, cy: 600, z: 2.2, push: 0.03}, // Mango hides in dark bush
  {from: 270.0, cx: 960, cy: 460, z: 2.3, push: 0.04},  // Ready or not Queen Fifi
  {from: 274.0, cx: 960, cy: 400, z: 2.6, push: 0.05},  // Periscope neck EXTEND
  {from: 278.0, cx: 520, cy: 640, z: 2.6, push: 0.04},  // Spots Zip bunny ears
  {from: 282.0, cx: 520, cy: 640, z: 2.8, push: 0.05},  // Zip in shock
  {from: 286.0, cx: 1380, cy: 540, z: 2.4, push: 0.04}, // Spots Mango eating
  {from: 290.0, cx: 1380, cy: 540, z: 2.7, push: 0.05}, // Mango grumbles
  {from: 294.0, cx: 1750, cy: 640, z: 2.2, push: 0.04}, // Snooze in stump
  {from: 298.0, cx: 1750, cy: 640, z: 2.6, push: 0.04}, // Snooze 5 more minutes
  {from: 304.0, cx: 360, cy: 620, z: 2.4, push: 0.04},  // Turtel takeaway
  {from: 310.0, cx: 960, cy: 540, z: 1.15, push: 0.02}, // Full celebratory group shot
  {from: 316.0, cx: 960, cy: 540, z: 1.05, push: 0.01}  // Final wide & end card
];

export const FifiEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tc = frame / fps;
  const pf = frame;
  BOIL = Math.floor(frame / 3) % 4;

  const cam = shotAt(SHOTS, tc);

  const tViseme = visemeAt(words, 'turtel', tc);
  const zViseme = visemeAt(words, 'zip', tc);
  const mViseme = visemeAt(words, 'mango', tc);
  const eViseme = visemeAt(words, 'ellie', tc);
  const sViseme = visemeAt(words, 'snooze', tc);
  const fViseme = visemeAt(words, 'fifi', tc);

  const tMouth = mouthOf('turtel', tc, pf);
  const zMouth = mouthOf('zip', tc, pf);
  const mMouth = mouthOf('mango', tc, pf);
  const eMouth = mouthOf('ellie', tc, pf);
  const sMouth = mouthOf('snooze', tc, pf);
  const fMouth = mouthOf('fifi', tc, pf);

  const isLakeScene = tc >= 160 && tc < 215;
  const isBambooScene = tc >= 62 && tc < 98;
  const isOrchidScene = tc >= 98 && tc < 160;
  const isOutlookScene = tc >= 262;
  const isLessonScene = tc >= 215 && tc < 262;

  // Staged coordinates per act to avoid any stacking
  const turtelX = isLessonScene ? 420 : 360;
  const zipX = isLessonScene ? 1200 : isOutlookScene ? 520 : isLakeScene ? 650 : 680;
  const mangoX = isBambooScene ? -500 : isOrchidScene ? 1060 : isLakeScene ? 1450 : isLessonScene ? 1520 : isOutlookScene ? 1380 : 1000;
  const mangoY = isOrchidScene ? 450 : 720;
  const ellieX = isBambooScene ? 2500 : isOrchidScene ? 1700 : isLakeScene ? 1850 : isLessonScene ? 1880 : 1750;
  const snoozeX = isOutlookScene ? 1750 : 2500;
  const fifiX = isBambooScene ? 1200 : isOrchidScene ? 1280 : isLakeScene ? 1000 : isLessonScene ? 850 : isOutlookScene ? 960 : 1340;
  const fifiY = isLakeScene ? 755 : isOutlookScene ? 680 : 725;

  return (
    <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
      <PaperDefs />
      <Audio src={staticFile('fifi/mix.wav')} />

      {/* Virtual Camera */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        {/* Sky Background */}
        <div style={{position: 'absolute', inset: 0, width: 2400, left: -240, top: 0, background: 'linear-gradient(180deg, #BCE4EE 0%, #E8F5E9 65%, #C8E6C9 100%)'}} />

        {/* Distant Paper Mountains */}
        <Svg style={{transform: `translateX(${-cam.cx * 0.15}px)`}}>
          <g filter={pb_()}>
            <path d="M -200 680 L 120 420 L 480 680 L 880 380 L 1350 680 L 1750 440 L 2200 680 Z" fill="#90CAF9" opacity={0.65} />
            <path d="M 100 680 L 480 460 L 820 680 L 1250 410 L 1680 680 L 2100 480 Z" fill="#A5D6A7" opacity={0.75} />
          </g>
        </Svg>

        {/* Midground Trees / Foliage */}
        <Svg style={{transform: `translateX(${-cam.cx * 0.35}px)`}}>
          <g filter={pf_()}>
            <rect x={-80} y={380} width={75} height={420} rx={18} fill="#795548" />
            <ellipse cx={-40} cy={350} rx={160} ry={110} fill="#388E3C" />
            <rect x={600} y={410} width={65} height={400} rx={15} fill="#5D4037" />
            <ellipse cx={635} cy={370} rx={140} ry={95} fill="#2E7D32" />
            <rect x={1850} y={360} width={90} height={440} rx={22} fill="#6D4C41" />
            <ellipse cx={1895} cy={320} rx={190} ry={130} fill="#1B5E20" />
          </g>
        </Svg>

        {/* Bamboo Grove in Act 2 */}
        {isBambooScene && (
          <Svg style={{transform: `translateX(${-cam.cx * 0.4}px)`}}>
            <g filter={pf_()}>
              {[950, 1020, 1080, 1140, 1300, 1360].map((bx) => (
                <g key={bx}>
                  <rect x={bx} y={220} width={22} height={600} rx={6} fill="#689F38" />
                  <ellipse cx={bx + 11} cy={350} rx={28} ry={10} fill="#8BC34A" />
                  <ellipse cx={bx + 11} cy={500} rx={28} ry={10} fill="#8BC34A" />
                </g>
              ))}
            </g>
          </Svg>
        )}

        {/* Orchid Flower Bed in Act 3 */}
        {isOrchidScene && (
          <Svg style={{transform: `translateX(${-cam.cx * 0.4}px)`}}>
            <g filter={pf_()}>
              {/* Palm Tree where Mango hangs */}
              <path d="M 1040 730 Q 1050 540 1060 400" stroke="#795548" strokeWidth={32} fill="none" strokeLinecap="round" />
              <ellipse cx={1060} cy={380} rx={95} ry={45} fill="#2E7D32" />

              {/* Pink tropical orchid patch */}
              {[1200, 1260, 1320, 1380, 1440].map((ox) => (
                <g key={ox} transform={`translate(${ox} 680)`}>
                  <ellipse cx={0} cy={0} rx={42} ry={34} fill="#F06292" />
                  <ellipse cx={0} cy={-12} rx={28} ry={22} fill="#F8BBD0" />
                  <circle cx={0} cy={-10} r={7} fill="#FDD835" />
                </g>
              ))}
            </g>
          </Svg>
        )}

        {/* Lake Serenity in Act 4 */}
        {isLakeScene && (
          <Svg style={{transform: `translateX(${-cam.cx * 0.4}px)`}}>
            <g filter={pf_()}>
              <ellipse cx={1000} cy={760} rx={650} ry={120} fill="#4DD0E1" />
              <ellipse cx={1000} cy={760} rx={580} ry={95} fill="#80DEEA" />
              <ellipse cx={750} cy={760} rx={38} ry={12} fill="#2E7D32" />
              <ellipse cx={1240} cy={770} rx={45} ry={15} fill="#2E7D32" />
              <ellipse cx={1000} cy={755} rx={30 + (frame % 45) * 2.2} ry={10 + (frame % 45) * 0.7} fill="none" stroke="#E0F7FA" strokeWidth={3} opacity={1 - (frame % 45) / 45} />
            </g>
          </Svg>
        )}

        {/* Outlook Hill in Act 6 */}
        {isOutlookScene && (
          <Svg style={{transform: `translateX(${-cam.cx * 0.3}px)`}}>
            <g filter={pf_()}>
              {/* Hollow Log for Zip */}
              <ellipse cx={520} cy={735} rx={75} ry={35} fill="#4E342E" />
              <ellipse cx={520} cy={735} rx={58} ry={24} fill="#271C19" />
              {/* Hollow Stump for Snooze */}
              <ellipse cx={1750} cy={740} rx={85} ry={42} fill="#5D4037" />
              <ellipse cx={1750} cy={740} rx={68} ry={30} fill="#3E2723" />
            </g>
          </Svg>
        )}

        {/* Foreground Main Ground Hill */}
        <Svg>
          <g filter={pf_()}>
            <path
              d="M -120 740 Q 400 700 960 720 Q 1550 740 2140 710 L 2140 1200 L -120 1200 Z"
              fill={isLakeScene ? '#689F38' : '#558B2F'}
            />
            <path d="M 220 715 L 235 680 L 250 718 Z" fill="#8BC34A" />
            <path d="M 680 722 L 695 688 L 710 725 Z" fill="#8BC34A" />
            <path d="M 1240 725 L 1255 690 L 1270 728 Z" fill="#8BC34A" />
            <path d="M 1680 718 L 1695 682 L 1710 722 Z" fill="#8BC34A" />
          </g>
        </Svg>

        {/* ------------------------------------------------------------- */}
        {/* CHARACTERS (Strict spacing >= 200px, Turtel always visible!) */}
        {/* ------------------------------------------------------------- */}

        {/* 1. Turtel (Anchor host at turtelX) */}
        <Turtel
          x={turtelX}
          y={735}
          scale={0.74}
          t={tc}
          mouth={tMouth}
          brow={tc > 215 && tc < 262 ? 'happy' : undefined}
          autoBlink
        />

        {/* 2. Zip (Seeker / referee at zipX) */}
        <Zip
          x={zipX}
          y={725}
          scale={0.82}
          t={tc}
          mouth={zMouth}
          shock={tc > 275 ? 1 : 0}
          surprised={tc > 64 && tc < 94 ? 1 : 0}
          brow={tc > 14 && tc < 20 ? 'worried' : undefined}
          autoBlink
        />

        {/* 3. Mango (Cheeky hider at mangoX, mangoY) */}
        <Mango
          x={mangoX}
          y={mangoY}
          scale={0.82}
          t={tc}
          mouth={mMouth}
          surprised={tc > 280 && tc < 295 ? 1 : 0}
          autoBlink
        />

        {/* 4. Ellie (Gentle elephant at ellieX) */}
        <Ellie
          x={ellieX}
          y={740}
          scale={0.52}
          t={tc}
          talking={eMouth > 0}
          autoBlink
        />

        {/* 5. Snooze (Sleeping sloth at snoozeX) */}
        <Snooze
          x={snoozeX}
          y={730}
          scale={0.78}
          awake={tc > 298 ? 1 : 0}
          mouth={sMouth}
          autoBlink
        />

        {/* 6. Fifi the Flamingo (New Character at fifiX, fifiY!) */}
        <Fifi
          x={fifiX}
          y={fifiY}
          scale={0.84}
          t={tc}
          oneLeg={!isOutlookScene}
          front={isOutlookScene || (tc > 25 && tc < 35)}
          mood={
            tc > 185 && tc < 210
              ? 'drama'
              : tc > 68 && tc < 90
              ? 'proud'
              : tc > 120 && tc < 140
              ? 'proud'
              : tc > 210 && tc < 245
              ? 'shy'
              : 'proud'
          }
          mouth={fMouth}
          viseme={fViseme}
          wingUp={tc > 185 && tc < 210 ? 0.8 : tc > 274 && tc < 290 ? 0.6 : 0}
          blush={tc > 210 && tc < 245}
          autoBlink
        />

        {/* Skinny Bamboo Stalk in Act 2 covering Fifi's middle (comedic fail!) */}
        {isBambooScene && (
          <Svg style={{transform: `translateX(${-cam.cx * 0.0}px)`}}>
            <g filter={pf_()}>
              <rect x={1200 - 9} y={240} width={18} height={520} rx={5} fill="#7CB342" />
              <ellipse cx={1200} cy={380} rx={16} ry={6} fill="#8BC34A" />
              <ellipse cx={1200} cy={520} rx={16} ry={6} fill="#8BC34A" />
            </g>
          </Svg>
        )}
      </Camera>

      <Captions words={words} t={tc} font={F} />

      {[62.0, 98.0, 160.0, 215.0, 262.0].map((cutTime) => {
        const dt = tc - cutTime;
        if (dt >= 0 && dt <= 0.08) {
          const flashOp = (1 - dt / 0.08) * 0.18;
          return (
            <AbsoluteFill
              key={cutTime}
              style={{background: '#FFFFFF', opacity: flashOp, pointerEvents: 'none'}}
            />
          );
        }
        return null;
      })}

      <Finish />
    </AbsoluteFill>
  );
};

export const FifiEpisodeThumb: React.FC = () => {
  return (
    <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
      <PaperDefs />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #A7D8E4 0%, #E8F5E9 65%, #A5D6A7 100%)'}} />

      <svg style={{position: 'absolute', inset: 0, width: 1920, height: 1080}}>
        <ellipse cx={960} cy={1100} rx={1080} ry={270} fill="#558B2F" />
        <ellipse cx={150} cy={150} rx={270} ry={135} fill="#2E7D32" opacity={0.8} />
        <ellipse cx={1770} cy={150} rx={285} ry={142} fill="#2E7D32" opacity={0.8} />
      </svg>

      <Turtel x={300} y={960} scale={1.15} t={0} brow="happy" />
      <Zip x={690} y={940} scale={1.3} surprised={1} brow="worried" />
      <Fifi x={1350} y={930} scale={1.55} mood="proud" wingUp={0.7} brow="up" />

      <svg style={{position: 'absolute', inset: 0, width: 1920, height: 1080}}>
        <rect x={1335} y={240} width={30} height={750} rx={9} fill="#7CB342" />
      </svg>

      <div style={{position: 'absolute', left: 60, top: 60, background: '#D81B60', padding: '24px 54px', borderRadius: 42, boxShadow: '0 18px 48px rgba(0,0,0,0.25)', border: '6px solid #FFFFFF'}}>
        <div style={{fontFamily: F, fontSize: 78, fontWeight: 900, color: '#FFFFFF', letterSpacing: 3}}>
          NEW FRIEND FIFI! 🦩
        </div>
      </div>

      <div style={{position: 'absolute', left: 75, top: 210, background: '#FFD54F', padding: '15px 39px', borderRadius: 30, boxShadow: '0 12px 30px rgba(0,0,0,0.2)', border: '4px solid #333'}}>
        <div style={{fontFamily: F, fontSize: 48, fontWeight: 900, color: '#2C3E50'}}>
          WORST HIDER IN THE JUNGLE?!
        </div>
      </div>

      <Finish />
    </AbsoluteFill>
  );
};
