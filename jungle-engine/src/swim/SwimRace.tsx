// "The Jungle Swimming Race" (Main Episode, 5:00 = 300s, 1920x1080).
// 11 scenes, 37 camera shots, 6 characters, Riverbank + Rapids + Underwater backgrounds.
// No conditional hooks: module-level BOIL set once per frame.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip, Fish} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop, outE} from '../ui';
import {Camera, Shot, shotAt, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1920, H = 1080;
const SC: any = tl.SC;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
const blink = (tc: number) => tc % 3.3 < 0.1;

const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}} width={1} height={1}>{children}</svg>
);
const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>
);

// 37 camera shots mapping smoothly to the story beats
const SHOTS: Shot[] = [
  // Scene 1: Intro (0-25s)
  {from: 0.0, cx: 960, cy: 620, z: 1.15, push: 0.03},
  {from: 6.8, cx: 520, cy: 680, z: 2.4, push: 0.05},
  {from: 13.5, cx: 660, cy: 680, z: 2.4, push: 0.05},
  {from: 20.0, cx: 1550, cy: 620, z: 2.0, push: 0.04},

  // Scene 2: Rules (25-45s)
  {from: SC.rules, cx: 780, cy: 650, z: 2.2, push: 0.04},
  {from: SC.rules + 7.5, cx: 980, cy: 650, z: 2.2, push: 0.04},
  {from: SC.rules + 13.5, cx: 290, cy: 720, z: 2.7, push: 0.05},

  // Scene 3: Start (45-70s)
  {from: SC.start, cx: 720, cy: 680, z: 1.6},
  {from: SC.start + 5.5, cx: 960, cy: 650, z: 2.2, push: 0.08},
  {from: SC.start + 8.5, cx: 520, cy: 720, z: 1.8},

  // Scene 4: Zip Panic (70-95s)
  {from: SC.zippanic, cx: 680, cy: 720, z: 2.6, push: 0.06},
  {from: SC.zippanic + 7.0, cx: 680, cy: 460, z: 2.5},
  {from: SC.zippanic + 15.5, cx: 680, cy: 720, z: 2.7, push: 0.05},

  // Scene 5: Mango Vines (95-125s)
  {from: SC.mangovines, cx: 1050, cy: 520, z: 2.2, push: 0.04},
  {from: SC.mangovines + 8.5, cx: 1050, cy: 520, z: 2.6, push: 0.05},
  {from: SC.mangovines + 17.5, cx: 1050, cy: 560, z: 2.7, push: 0.08},
  {from: SC.mangovines + 22.0, cx: 1050, cy: 740, z: 2.4, push: 0.05},

  // Scene 6: Turtel Glide (125-150s)
  {from: SC.turtelglide, cx: 960, cy: 720, z: 2.4, push: 0.04},
  {from: SC.turtelglide + 7.5, cx: 760, cy: 720, z: 2.6},
  {from: SC.turtelglide + 14.0, cx: 960, cy: 720, z: 2.5, push: 0.05},

  // Scene 7: Underwater (150-180s)
  {from: SC.underwater, cx: 960, cy: 650, z: 1.25, push: 0.03},
  {from: SC.underwater + 9.5, cx: 880, cy: 850, z: 2.5, push: 0.05},
  {from: SC.underwater + 18.5, cx: 820, cy: 800, z: 2.7, push: 0.05},

  // Scene 8: Rapids (180-210s)
  {from: SC.rapids, cx: 960, cy: 720, z: 1.6, push: 0.04},
  {from: SC.rapids + 7.5, cx: 980, cy: 740, z: 2.6, push: 0.07},
  {from: SC.rapids + 14.5, cx: 960, cy: 740, z: 2.0, push: 0.04},

  // Scene 9: Final Stretch (210-240s)
  {from: SC.finalstretch, cx: 1400, cy: 620, z: 1.8},
  {from: SC.finalstretch + 8.5, cx: 1200, cy: 720, z: 2.6, push: 0.06},
  {from: SC.finalstretch + 14.5, cx: 1140, cy: 730, z: 2.6, push: 0.06},
  {from: SC.finalstretch + 20.5, cx: 1300, cy: 720, z: 2.0},

  // Scene 10: Twist (240-270s)
  {from: SC.twist, cx: 1450, cy: 720, z: 2.4, push: 0.05},
  {from: SC.twist + 5.5, cx: 1480, cy: 690, z: 3.0, push: 0.06},
  {from: SC.twist + 13.0, cx: 1480, cy: 680, z: 2.4, push: 0.04},
  {from: SC.twist + 20.5, cx: 1380, cy: 730, z: 2.5},

  // Scene 11: Fact & Trophy (270-300s)
  {from: SC.fact, cx: 960, cy: 650, z: 2.2, push: 0.04},
  {from: SC.fact + 17.5, cx: 1250, cy: 670, z: 2.6, push: 0.05},
  {from: SC.fact + 23.5, cx: 960, cy: 640, z: 2.4, push: 0.06},
];

// Golden Coconut Trophy
const GoldenCoconutTrophy: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter={pf_()}>
        <path d="M -45 60 L 45 60 L 35 15 L -35 15 Z" fill="#7A5A3A" />
        <rect x={-55} y={60} width={110} height={20} rx={4} fill="#5A3A1A" />
      </g>
      <g filter={pf_()}>
        <circle cx={0} cy={-15} r={38} fill="#E9B44C" />
        <circle cx={-8} cy={-22} r={12} fill="#F9D776" />
        {[-1, 0, 1].map((i) => <circle key={i} cx={i * 12} cy={-8} r={5} fill="#B8860B" />)}
      </g>
      <circle cx={Math.cos(t * 3) * 32} cy={-15 + Math.sin(t * 3) * 25} r={4} fill="#FFF" />
    </g>
  </Svg>
);

// Riverbank with starting rock on left, palm dock on right
const RiverbankDock: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #FDE8C8 0%, #DCEEE5 40%, #BFE1E7 100%)'}} />
    <Svg>
      {/* Distant river bend hills */}
      <g filter={pb_()}>
        <path d="M -200 440 Q 400 340 1000 400 Q 1600 320 2200 390 L 2200 620 L -200 620 Z" fill="#88B29C" />
        <circle cx={250} cy={480} r={170} fill="#4E8A60" />
        <circle cx={880} cy={460} r={200} fill="#3F7D5A" />
        <circle cx={1520} cy={470} r={180} fill="#5E9E6E" />
      </g>

      {/* Starting grassy bank on left and middle */}
      <path d="M -200 680 Q 400 660 1100 680 L 1100 850 L -200 850 Z" fill="#6A9D5A" filter={pb_()} />

      {/* Blue River Water body */}
      <path d="M -200 740 Q 500 720 1100 750 Q 1700 770 2200 730 L 2200 1100 L -200 1100 Z" fill="#4B95BA" filter={pb_()} />

      {/* Animated River Ripples */}
      {Array.from({length: 16}).map((_, i) => {
        const k = ((t * 0.4 + i / 16) % 1);
        const rx = -100 + i * 150 + k * 80;
        const ry = 770 + Math.sin(i * 1.5) * 45 + k * 30;
        return <path key={i} d={`M ${rx} ${ry} q 35 -12 70 0`} stroke="rgba(255,255,255,0.7)" strokeWidth={5} fill="none" strokeLinecap="round" />;
      })}

      {/* Floating Water Lilypads */}
      {[280, 750, 1150, 1380].map((lx, i) => (
        <g key={i} transform={`translate(${lx} ${820 + Math.sin(t * 2 + i) * 8})`} filter={pf_()}>
          <ellipse cx={0} cy={0} rx={44} ry={22} fill="#4F8F5F" />
          <path d="M 0 0 L 28 -14 L 38 4 Z" fill="#4B95BA" />
        </g>
      ))}

      {/* Palm Dock wooden pier on right side (Finish Line) */}
      <g filter={pf_()}>
        <rect x={1480} y={670} width={260} height={32} rx={6} fill="#7A5A3A" />
        <rect x={1520} y={700} width={22} height={180} fill="#5A3A1A" />
        <rect x={1680} y={700} width={22} height={180} fill="#5A3A1A" />
        <line x1={1500} y1={670} x2={1500} y2={480} stroke="#5A3A1A" strokeWidth={8} />
        <line x1={1720} y1={670} x2={1720} y2={480} stroke="#5A3A1A" strokeWidth={8} />
        <rect x={1500} y={480} width={220} height={45} fill="#C8553D" />
        <text x={1610} y={514} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill="#FFF">FINISH LINE</text>
      </g>

      {/* Big Rock Starting Pedestal on left side */}
      <ellipse cx={320} cy={760} rx={140} ry={65} fill="#7A8A7C" filter={pb_()} />
      <ellipse cx={280} cy={740} rx={95} ry={42} fill="#8D9D8F" filter={pf_()} />
    </Svg>
  </>
);

// River Rapids
const RapidsScene: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #EAE0C8 0%, #BFE0EB 50%, #3D88AA 100%)'}} />
    <Svg>
      <g filter={pb_()}>
        <path d="M -100 520 L 400 680 L -100 850 Z" fill="#6A5A4A" />
        <path d="M 2100 500 L 1600 670 L 2100 870 Z" fill="#6A5A4A" />
      </g>
      <rect x={0} y={580} width={1920} height={500} fill="#3E91B8" filter={pb_()} />
      {[450, 960, 1420].map((rx, i) => (
        <g key={i}>
          <ellipse cx={rx} cy={750 + (i % 2) * 50} rx={65} ry={35} fill="#5A6A5E" filter={pf_()} />
          <path
            d={`M ${rx - 80} ${760 + (i % 2) * 50} Q ${rx} ${720 + Math.sin(t * 15 + i) * 12} ${rx + 80} ${760 + (i % 2) * 50}`}
            stroke="rgba(255,255,255,0.9)"
            strokeWidth={14}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}
      {Array.from({length: 22}).map((_, i) => {
        const k = ((t * 1.5 + i / 22) % 1);
        const bx = 1850 - k * 1800;
        const by = 650 + ((i * 37) % 250);
        return <circle key={i} cx={bx} cy={by} r={6 + (i % 8)} fill="#FFF" opacity={0.8} />;
      })}
    </Svg>
  </>
);

// Underwater World
const UnderwaterWorld: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #3D85A8 0%, #206286 45%, #144460 100%)'}} />
    <Svg>
      {[-2, -1, 0, 1, 2, 3].map((i) => (
        <polygon
          key={i}
          points={`${600 + i * 220},0 ${750 + i * 260},0 ${950 + i * 320},1080 ${720 + i * 280},1080`}
          fill="rgba(255,255,255,0.08)"
        />
      ))}
      {[220, 520, 1340, 1680].map((sx, i) => {
        const sway = Math.sin(t * 2 + i) * 35;
        return (
          <g key={i} filter={pf_()}>
            <path
              d={`M ${sx} 950 Q ${sx + sway} 780 ${sx - sway} 640 Q ${sx + sway * 1.2} 520 ${sx} 420`}
              stroke="#2E7D4E"
              strokeWidth={26}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        );
      })}
      <path d="M -100 920 Q 960 880 2020 920 L 2020 1100 L -100 1100 Z" fill="#C9AE7A" filter={pb_()} />
      <ellipse cx={400} cy={940} rx={60} ry={25} fill="#8A7A5A" />
      <ellipse cx={1280} cy={950} rx={75} ry={30} fill="#8A7A5A" />
      <Fish x={720 + Math.sin(t * 1.5) * 80} y={540} scale={0.7} t={t} color="#F39C12" />
      <Fish x={1450 + Math.cos(t * 1.8) * 100} y={620} scale={0.6} t={t} color="#3498DB" flip />
      {Array.from({length: 15}).map((_, i) => {
        const bk = ((t * 0.35 + i / 15) % 1);
        const bx = 300 + ((i * 113) % 1300) + Math.sin(t * 3 + i) * 20;
        const by = 950 - bk * 850;
        return (
          <g key={i}>
            <circle cx={bx} cy={by} r={12 + (i % 10)} fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.8)" strokeWidth={2} />
            <circle cx={bx - 4} cy={by - 4} r={3} fill="#FFF" />
          </g>
        );
      })}
    </Svg>
  </>
);

export const SwimRace: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  const cam = shotAt(SHOTS, t);

  const isUnderwater = t >= SC.underwater && t < SC.underwater + 30;
  const isRapids = t >= SC.rapids && t < SC.rapids + 30;
  const isRaceActive = t >= SC.start + 8.5 && t < SC.twist + 5.5;

  // Swimmer positions across the river
  const swimX = isRaceActive ? iv(t, [SC.start + 8.5, SC.twist + 5.0], [520, 1420]) : 520;
  const zipKick = isRaceActive ? Math.sin(t * 22) * 10 : 0;
  const mangoStroke = isRaceActive ? Math.sin(t * 14) * 14 : 0;

  // Mango vine swinging in Scene 5
  const isMangoSwinging = t >= SC.mangovines && t < SC.mangovines + 20.0;
  const vineAngle = isMangoSwinging ? Math.sin(t * 3.5) * 45 : 0;
  const mangoX = isMangoSwinging ? 1050 + Math.sin(t * 3.5) * 220 : isRaceActive ? swimX - 80 : 660;
  const mangoY = isMangoSwinging ? 480 : 740 + mangoStroke;

  // Ellie trunk splash cannon
  const isEllieSplash = t >= SC.start + 5.8 && t < SC.start + 9.5;
  const splashSize = isEllieSplash ? iv(t, [SC.start + 6.0, SC.start + 7.0, SC.start + 9.2], [0, 180, 0]) : 0;

  // Snooze positions
  const snoozeSplashed = t >= SC.start + 7.2 && t < SC.twist + 5.0;
  const isSnoozeEmerging = t >= SC.twist + 5.0;
  const snoozeX = isUnderwater ? 880 : isSnoozeEmerging ? 1480 : 290;
  const snoozeY = isUnderwater ? 890 : isSnoozeEmerging ? 690 : 735;

  // Camera impact shakes
  const shake =
    (isEllieSplash ? Math.sin(t * 70) * 15 : 0) +
    (isRapids ? Math.sin(t * 40) * 8 : 0) +
    (t >= SC.mangovines + 20.0 && t < SC.mangovines + 21.0 ? Math.sin(t * 80) * 14 : 0);

  const isCut = SHOTS.some((s) => Math.abs(t - s.from) < 0.12 && s.from > 0);
  const flashAlpha = isCut ? 0.35 : 0;

  return (
    <AbsoluteFill style={{background: '#F3E9D2'}}>
      <PaperDefs />

      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
        {/* Backgrounds */}
        {isUnderwater ? <UnderwaterWorld t={t} /> : isRapids ? <RapidsScene t={t} /> : <RiverbankDock t={t} />}

        {/* Golden Coconut Trophy */}
        {!isUnderwater && <GoldenCoconutTrophy x={1610} y={640} s={isSnoozeEmerging ? 0.9 : 1.1} t={t} />}

        {/* ================= CHARACTERS (Direct absolute positioning) ================= */}

        {/* 1. Turtel */}
        {!isUnderwater && (
          <TurtelFront
            x={isRaceActive ? swimX + 120 : t >= SC.fact ? 960 : 780}
            y={isRaceActive ? 740 : t >= SC.fact ? 680 : 720}
            scale={0.88}
            t={tc}
            viseme={visemeAt(words, 'turtel', t)}
            glasses={true}
            glassesDown={t >= SC.fact + 23.0 ? 0.9 : 0}
            smug={t >= SC.turtelglide && t < SC.turtelglide + 25}
            tilt={isRaceActive ? -8 : 0}
            blink={blink(tc)}
          />
        )}

        {/* 2. Zip the Rabbit */}
        {!isUnderwater && (
          <>
            <Zip
              x={isRaceActive ? swimX : t >= SC.fact ? 620 : 520}
              y={(isRaceActive ? 730 : t >= SC.fact ? 680 : 720) + zipKick}
              scale={0.82}
              running={isRaceActive}
              mouth={mouthOf('zip', t, pf)}
              t={tc}
            />
            {/* Swim Goggles strapped on Zip's head */}
            <Svg>
              <g transform={`translate(${(isRaceActive ? swimX : t >= SC.fact ? 620 : 520) + 68} ${(isRaceActive ? 730 : t >= SC.fact ? 680 : 720) + zipKick - 135})`} filter={pf_()}>
                <circle cx={-14} cy={0} r={16} fill="rgba(255,255,255,0.7)" stroke="#27AE60" strokeWidth={5} />
                <circle cx={14} cy={0} r={16} fill="rgba(255,255,255,0.7)" stroke="#27AE60" strokeWidth={5} />
                <line x1={-30} y1={0} x2={30} y2={0} stroke="#27AE60" strokeWidth={4} />
              </g>
            </Svg>
          </>
        )}

        {/* 3. Mango the Monkey */}
        {!isUnderwater && (
          <>
            <Rot x={mangoX} y={mangoY - 180} deg={vineAngle}>
              <Mango
                x={mangoX}
                y={mangoY}
                scale={0.82}
                flip={!isMangoSwinging}
                mouth={mouthOf('mango', t, pf)}
                laugh={isMangoSwinging}
                t={tc}
              />
              {/* Watermelon floaties on arms */}
              {!isMangoSwinging && t < SC.rapids + 7.5 && (
                <Svg>
                  <circle cx={mangoX - 30} cy={mangoY - 65} r={18} fill="#E74C3C" stroke="#27AE60" strokeWidth={4} />
                  <circle cx={mangoX + 30} cy={mangoY - 65} r={18} fill="#E74C3C" stroke="#27AE60" strokeWidth={4} />
                </Svg>
              )}
            </Rot>
          </>
        )}

        {/* 4. Ellie */}
        {!isUnderwater && (
          <>
            <Ellie
              x={980}
              y={690}
              scale={0.92}
              flip={true}
              talking={talking('ellie', t)}
              t={tc}
            />
            {isEllieSplash && (
              <Svg>
                <circle cx={780} cy={570} r={splashSize} fill="#6FB0D0" opacity={0.65} />
                <circle cx={720} cy={540} r={splashSize * 0.7} fill="#FFF" opacity={0.8} />
              </Svg>
            )}
          </>
        )}

        {/* 5. Pip the Flying Commentator */}
        {!isUnderwater && (
          <>
            <Pip
              x={cam.cx + Math.sin(t * 2) * 50}
              y={440}
              scale={0.78}
              flip={Math.sin(t * 2) > 0}
              flap={1}
              mouth={mouthOf('pip', t, pf)}
              t={t}
            />
            <Svg>
              <g transform={`translate(${cam.cx + Math.sin(t * 2) * 50 + 18} 385)`} filter={pf_()}>
                <circle cx={0} cy={0} r={9} fill="#333" />
                <rect x={-3} y={9} width={6} height={16} fill="#666" />
              </g>
            </Svg>
          </>
        )}

        {/* 6. Snooze the Sloth */}
        {(!snoozeSplashed || isUnderwater || isSnoozeEmerging) && (
          <Snooze
            x={snoozeX}
            y={snoozeY}
            scale={0.8}
            reach={isUnderwater ? Math.sin(t * 1.5) * 0.4 : 0}
            mouth={mouthOf('snooze', t, pf)}
            t={tc}
          />
        )}

        {/* Paper Labels */}
        {t >= 1.0 && t <= 4.5 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center'}}>
            <span style={{background: '#E9B44C', color: '#2B2B2B', fontFamily: F, fontWeight: 800, fontSize: 68, padding: '10px 42px', filter: pf_(), transform: 'rotate(-2deg)', display: 'inline-block'}}>
              THE JUNGLE SWIMMING RACE 🏊‍♂️
            </span>
          </div>
        )}
        {t >= SC.underwater + 1.0 && t <= SC.underwater + 5.0 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}>
            <span style={{background: '#3498DB', color: '#FFF', fontFamily: F, fontWeight: 800, fontSize: 62, padding: '8px 36px', filter: pf_(), transform: 'rotate(1deg)', display: 'inline-block'}}>
              DEEP UNDERWATER... 🫧
            </span>
          </div>
        )}
        {t >= SC.fact + 1.0 && t <= SC.fact + 6.0 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}>
            <span style={{background: '#27AE60', color: '#FFF', fontFamily: F, fontWeight: 800, fontSize: 58, padding: '8px 36px', filter: pf_(), transform: 'rotate(-1deg)', display: 'inline-block'}}>
              REAL FACT: 40-MINUTE BREATH! 🦥
            </span>
          </div>
        )}
      </Camera>

      {/* Captions */}
      <Captions words={words} t={t} font={F} top={905} size={58} />

      {/* White Flash */}
      {flashAlpha > 0 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flashAlpha, pointerEvents: 'none'}} />}

      {/* Finish Layers */}
      <PaperTexture opacity={0.34} />
      <Finish />

      <Audio src={staticFile('swim/mix.wav')} />
    </AbsoluteFill>
  );
};

// 1920x1080 Thumbnail component
export const SwimRaceThumb: React.FC = () => {
  BOIL = 0;
  return (
    <AbsoluteFill style={{background: '#F3E9D2', overflow: 'hidden'}}>
      <PaperDefs />
      <RiverbankDock t={0} />

      {/* Characters BIG: Zip in goggles gasping in shock + Snooze holding Golden Coconut */}
      <Zip x={380} y={880} scale={1.5} flip={false} mouth={1} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <g transform="translate(485 670) scale(1.6)" filter="url(#paper0)">
          <circle cx={-14} cy={0} r={16} fill="rgba(255,255,255,0.7)" stroke="#27AE60" strokeWidth={5} />
          <circle cx={14} cy={0} r={16} fill="rgba(255,255,255,0.7)" stroke="#27AE60" strokeWidth={5} />
          <line x1={-30} y1={0} x2={30} y2={0} stroke="#27AE60" strokeWidth={4} />
        </g>
      </svg>

      <Snooze x={1150} y={860} scale={1.4} mouth={0.8} />
      <GoldenCoconutTrophy x={1240} y={820} s={1.6} t={0} />

      <div style={{position: 'absolute', left: 60, top: 100}}>
        <div
          style={{
            background: '#C8553D',
            color: '#FFF8EC',
            fontFamily: F,
            fontWeight: 800,
            fontSize: 110,
            padding: '16px 52px',
            filter: 'url(#paper0)',
            transform: 'rotate(-3deg)',
            display: 'inline-block',
            textShadow: '5px 5px 0 #1E2A3A, -5px 5px 0 #1E2A3A, 5px -5px 0 #1E2A3A, -5px -5px 0 #1E2A3A, 0 5px 0 #1E2A3A, 5px 0 0 #1E2A3A, 0 -5px 0 #1E2A3A, -5px 0 0 #1E2A3A',
          }}
        >
          SWIM RACE?! 🏊‍♂️
        </div>
      </div>

      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};
