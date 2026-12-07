// Sun 20 Dec Main Episode (5:00, 1920x1080): "Decorating the Jungle Christmas Tree".
// Uses FULL Engine Upgrade Stack: Kokoro voices, Rhubarb lip-sync (mouths), CC0 music, ambience beds + footsteps, masterWav (-14 LUFS),
// PlaceStage (treehouse, christmas, snowy, night), Grade, Weather (snow/wind/fireflies), PaperTearWipe/PageFlip transitions, FrontCast, Comedy Holds (T1), Listener Acting (T2).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Fifi} from '../cast/Fifi';
import {Coco, CocoFront} from '../cast/Coco';
import {Jaya, JayaFront} from '../cast/Jaya';
import {Hugo, HugoFront} from '../cast/Hugo';
import {ZipFront, MangoFront, PipFront, EllieFront, SnoozeFront, LeoFront} from '../cast/FrontCast';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt, handheld} from '../upgrade';
import {PlaceStage, PLACE_GG} from '../places';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {PaperTearWipe, PageFlip} from '../kit/Transitions';
import {Squash, jump, hops, wobble, earLagFrom, Trail} from '../kit/motion';
import {Puff, Bang, lerp, at, setBoil as setSneakBoil} from '../sneak/SneakEpisode';
import {XmasTree, OrnamentBox, GoldenStarProp, CocoaMug, Svg, setXmasBoil} from './XmasProps';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const mouths = (tl as any).mouths as any[];
const {talking, mouthOf} = makeTalk(words, mouths);

const setBoil = (b: number) => {
  setXmasBoil(b);
  setSneakBoil(b);
};
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// Helper visual props specific to the chaos gags
const GlowWrap: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg>
    <g transform={`translate(${x} ${y})`} filter="url(#paper0)">
      {[-96, -70, -44].map((oy, i) => (
        <path key={i} d={`M -44 ${oy} Q 0 ${oy + 16} 44 ${oy}`} stroke={C.mustard} strokeWidth={8} fill="none" strokeLinecap="round" />
      ))}
      {[-30, 0, 30].map((ox, i) => (
        <circle
          key={i}
          cx={ox}
          cy={-82 + (i % 2) * 22}
          r={11}
          fill={[C.brick, C.mustard, '#72C3F0'][i]}
          opacity={0.55 + 0.45 * Math.sin(t * 9 + i)}
        />
      ))}
    </g>
  </Svg>
);

// ======================= SCENES =======================

// 1. COLD OPEN (0..10s): 0-2s speed blur -> chaos tree + watermelon gag
const ColdSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const fast = lt < 1.8;
  const zx = fast ? 980 + Math.sin(lt * 26) * 240 : 620;
  const zh = hops(lt, {speed: 5.2, h: 60});
  const cam = shotAt([
    {from: 0, cx: 920, cy: PLACE_GG - 260, z: 1.35, push: 0.05},
    {from: 1.9, cx: 620, cy: PLACE_GG - 140, z: 2.8, push: 0.05},
    {from: 4.4, cx: 980, cy: PLACE_GG - 410, z: 2.3},
    {from: 5.8, cx: 340, cy: PLACE_GG - 150, z: 2.85, push: 0.04},
    {from: 8.6, cx: 820, cy: PLACE_GG - 240, z: 1.45},
  ], lt);
  return (
    <PlaceStage place="christmas" t={t} weather="snow" cam={cam} shake={at(lt, 1.7, 2.05) ? Math.sin(t * 90) * 9 : 0}>
      <XmasTree x={980} y={PLACE_GG} s={1.05} t={tc} mode={lt < 1.7 ? 'bare' : 'chaos'} lightsOn={lt >= 1.7} />
      <TurtelFront x={340} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="up" gesture={gest(lt >= 6.0, 'point')} look={1} autoBlink />
      {fast ? (
        <>
          <Trail at={[lt - 0.06, lt - 0.12]} render={(tt) => <Zip x={980 + Math.sin(tt * 26) * 240} y={PLACE_GG + hops(tt, {speed: 5.2, h: 60}).y} scale={0.58} flip={Math.cos(tt * 26) < 0} running t={tc} />} />
          <Zip x={zx} y={PLACE_GG + zh.y} scale={0.58} flip={Math.cos(lt * 26) < 0} running t={tc} earLag={earLagFrom(zh.vy)} autoBlink />
        </>
      ) : (
        <ZipFront x={620} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'zip', t, mouths)} brow="happy" gesture={gest(at(lt, 2.2, 4.4), 'thumbsUp')} look={lt > 5.8 ? -1 : 0} autoBlink />
      )}
    </PlaceStage>
  );
};

// 2. PLAN (12.2..42.2, 30s) in cozy Treehouse interior
const PlanSc: React.FC<P> = ({t, lt, tc}) => {
  const drift = handheld(t, 0.5);
  const zh = at(lt, 10.4, 13.0) ? hops(lt, {speed: 4.5, h: 48}) : {y: 0, squash: 0};
  const cam = shotAt([
    {from: 0, cx: 960 + drift.dx, cy: PLACE_GG - 200 + drift.dy, z: 1.25},
    {from: 1.0, cx: 360, cy: PLACE_GG - 140, z: 2.75, push: 0.04},
    {from: 4.5, cx: 660, cy: PLACE_GG - 140, z: 2.6},
    {from: 5.6, cx: 1580, cy: PLACE_GG - 190, z: 2.45, push: 0.04},
    {from: 9.0, cx: 360, cy: PLACE_GG - 140, z: 2.7},
    {from: 10.4, cx: 640, cy: PLACE_GG - 140, z: 2.85, push: 0.05},
    {from: 14.8, cx: 960, cy: PLACE_GG - 130, z: 2.85, push: 0.05},
    {from: 17.5, cx: 360, cy: PLACE_GG - 140, z: 2.8},
    {from: 19.0, cx: 1260, cy: PLACE_GG - 190, z: 2.8, push: 0.04},
    {from: 24.2, cx: 360, cy: PLACE_GG - 140, z: 2.75, push: 0.04},
    {from: 27.6, cx: 960, cy: PLACE_GG - 190, z: 1.3},
  ], lt);
  return (
    <PlaceStage place="treehouse" t={t} cam={cam}>
      <OrnamentBox x={500} y={PLACE_GG} s={1.0} />
      <GoldenStarProp x={500} y={PLACE_GG - 84} s={0.7} glow />
      <TurtelFront x={360} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow={at(lt, 15, 19) ? 'worried' : 'happy'} gesture={gest(at(lt, 1.0, 4.4), 'point') ?? gest(at(lt, 24.4, 27.4), 'thumbsUp')} look={1} autoBlink />
      <Squash x={660} y={PLACE_GG + zh.y} amount={zh.squash}>
        <ZipFront x={660} y={PLACE_GG + zh.y} scale={0.62} t={tc} viseme={visemeAt(words, 'zip', t, mouths)} brow="happy" gesture={gest(at(lt, 10.6, 13.0), 'thumbsUp')} look={lt > 18 ? 1 : -1} autoBlink />
      </Squash>
      <MangoFront x={960} y={PLACE_GG} scale={0.64} t={tc} viseme={visemeAt(words, 'mango', t, mouths)} brow={lt > 19 ? 'worried' : 'up'} gesture={gest(at(lt, 15.0, 17.0), 'shrug')} look={lt > 18 ? 1 : -1} autoBlink />
      <Fifi x={1260} y={PLACE_GG} scale={0.68} front t={tc} viseme={visemeAt(words, 'fifi', t, mouths)} mood={at(lt, 19.0, 23.0) ? 'drama' : 'proud'} gesture={gest(at(lt, 19.2, 22.0), 'wave')} autoBlink />
      <EllieFront x={1600} y={PLACE_GG} scale={0.52} t={tc} viseme={visemeAt(words, 'ellie', t, mouths)} brow="happy" gesture={gest(at(lt, 5.8, 8.6), 'thumbsUp')} look={-1} autoBlink />
    </PlaceStage>
  );
};

// 3. BAUBLES (42.2..74.2, 32s): Attempt 1 -> Hugo mistakes baubles for berries -> baubles drop onto Snooze!
const BaublesSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const lean = at(lt, 19.6, 22.5) ? wobble(t, 19.6, 11, 2.2) : 0;
  const hx = lt < 8.5 ? 2100 : lt < 11.4 ? lerp(2100, 1280, (lt - 8.5) / 2.9) : 1280;
  const hw = at(lt, 8.5, 11.4);
  const dropped = lt >= 20.4;
  const cam = shotAt([
    {from: 0, cx: 880, cy: PLACE_GG - 230, z: 1.3},
    {from: 1.0, cx: 480, cy: PLACE_GG - 180, z: 2.35, push: 0.04},
    {from: 5.6, cx: 700, cy: PLACE_GG - 130, z: 2.85, push: 0.05},
    {from: 10.2, cx: 1280, cy: PLACE_GG - 160, z: 2.55, push: 0.04},
    {from: 14.6, cx: 520, cy: PLACE_GG - 170, z: 2.75, push: 0.05},
    {from: 19.2, cx: 980, cy: PLACE_GG - 260, z: 1.75, push: 0.07},
    {from: 20.4, cx: 1580, cy: PLACE_GG - 230, z: 2.85},
    {from: 22.8, cx: 1620, cy: PLACE_GG - 120, z: 2.9}, // T1 HOLD on baubles hitting Snooze!
    {from: 26.0, cx: 1620, cy: PLACE_GG - 110, z: 3.0, push: 0.04},
    {from: 29.8, cx: 960, cy: PLACE_GG - 220, z: 1.35},
  ], lt);
  return (
    <PlaceStage place="christmas" t={t} weather="snow" cam={cam} shake={at(lt, 19.8, 20.4) ? Math.sin(t * 85) * 8 : 0}>
      <XmasTree x={980} y={PLACE_GG} s={1.05} lean={lean} t={tc} mode={dropped ? 'bare' : 'baubles'} />
      <Ellie x={340} y={PLACE_GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow={lt > 19.8 ? 'up' : 'happy'} autoBlink />
      <TurtelFront x={520} y={PLACE_GG} scale={0.56} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow={lt > 14.5 ? 'worried' : 'happy'} shock={at(lt, 19.8, 22.5) ? 0.9 : 0} gesture={gest(at(lt, 14.8, 17.5), 'point')} look={1} autoBlink />
      <MangoFront x={730} y={PLACE_GG} scale={0.58} t={tc} viseme={visemeAt(words, 'mango', t, mouths)} brow={lt > 20 ? 'up' : 'happy'} gesture={gest(at(lt, 5.8, 8.2), 'thumbsUp')} look={1} autoBlink />
      <Hugo x={hx} y={PLACE_GG} scale={0.78} flip walking={hw} t={tc} mood={lt > 20 ? 'shy' : 'happy'} mouth={mouthOf('hugo', t, pf)} look={-1} autoBlink />
      <PipFront x={1560} y={PLACE_GG - 250 + Math.sin(t * 4) * 6} scale={0.44} t={tc} viseme={visemeAt(words, 'pip', t, mouths)} flap={at(lt, 20.4, 22.5) ? 1 : 0} brow={at(lt, 20.4, 23.0) ? 'worried' : 'up'} autoBlink />
      <SnoozeFront x={1620} y={PLACE_GG} scale={0.6} t={tc} awake={lt >= 25.8 ? 1 : 0} viseme={visemeAt(words, 'snooze', t, mouths)} brow="happy" gesture={gest(lt >= 26.2, 'shrug')} autoBlink />
      {dropped && (
        <Svg>
          <circle cx={1595} cy={PLACE_GG - 190} r={14} fill={C.brick} stroke={C.charcoal} strokeWidth={2.5} />
          <circle cx={1642} cy={PLACE_GG - 192} r={14} fill={C.mustard} stroke={C.charcoal} strokeWidth={2.5} />
        </Svg>
      )}
    </PlaceStage>
  );
};

// 4. LIGHTS (74.2..108.2, 34s): Attempt 2 -> Zip spins himself into glowing Christmas mummy ("Gerald!")
const LightsSc: React.FC<P> = ({t, lt, tc}) => {
  const spin = at(lt, 12.6, 15.8);
  const tangled = lt >= 15.6;
  const cam = shotAt([
    {from: 0, cx: 880, cy: PLACE_GG - 220, z: 1.3},
    {from: 0.9, cx: 660, cy: PLACE_GG - 140, z: 2.8, push: 0.05},
    {from: 6.0, cx: 360, cy: PLACE_GG - 140, z: 2.8, push: 0.04},
    {from: 11.2, cx: 660, cy: PLACE_GG - 140, z: 3.1, push: 0.05},
    {from: 13.0, cx: 660, cy: PLACE_GG - 160, z: 2.6}, // silent spin + snap!
    {from: 16.2, cx: 1280, cy: PLACE_GG - 160, z: 2.8, push: 0.05},
    {from: 21.6, cx: 660, cy: PLACE_GG - 140, z: 3.0, push: 0.06},
    {from: 24.4, cx: 660, cy: PLACE_GG - 140, z: 3.1}, // T1 comedy hold!
    {from: 27.2, cx: 1580, cy: PLACE_GG - 230, z: 2.9, push: 0.04},
    {from: 30.8, cx: 920, cy: PLACE_GG - 220, z: 1.35},
  ], lt);
  return (
    <PlaceStage place="christmas" mood={tangled ? 'night' : 'party'} t={t} weather="snow" cam={cam} shake={at(lt, 15.2, 15.8) ? Math.sin(t * 90) * 7 : 0}>
      <XmasTree x={980} y={PLACE_GG} s={1.04} t={tc} mode="baubles" />
      <TurtelFront x={360} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow={lt > 15 ? 'up' : 'angry'} gesture={gest(at(lt, 6.2, 9.4), 'point') ?? gest(at(lt, 24.4, 27.0), 'facepalm')} look={1} autoBlink />
      <ZipFront x={660} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'zip', t, mouths)} running={spin} tilt={spin ? Math.sin(t * 36) * 14 : 0} shock={tangled ? 1 : 0} brow={tangled ? 'worried' : lt > 11 && lt < 14 ? 'angry' : 'happy'} gesture={gest(at(lt, 1.0, 4.0), 'thumbsUp')} autoBlink />
      {tangled && <GlowWrap x={660} y={PLACE_GG} t={t} />}
      <JayaFront x={1280} y={PLACE_GG} scale={0.64} t={tc} viseme={visemeAt(words, 'jaya', t, mouths)} mood={lt > 20 ? 'smug' : 'cool'} gesture={gest(at(lt, 16.4, 19.2), 'point')} look={-1} autoBlink />
      <PipFront x={1580} y={PLACE_GG - 240 + Math.sin(t * 4) * 6} scale={0.44} t={tc} viseme={visemeAt(words, 'pip', t, mouths)} brow="happy" gesture={gest(at(lt, 27.4, 30.0), 'wave')} look={-1} autoBlink />
    </PlaceStage>
  );
};

// 5. STAR (108.2..142.2, 34s): Attempt 3 on Snowy Slope -> Leo sneezes star onto Coco's nose!
const StarSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const leoJump = lt >= 7.2 && lt < 8.4 ? jump(lt, {t0: 7.2, dur: 1.0, from: [540, PLACE_GG], to: [900, PLACE_GG - 165], h: 170}) : null;
  const lx = lt < 7.2 ? 540 : leoJump ? leoJump.x : lt < 16.5 ? 900 : 900;
  const ly = lt < 7.2 ? PLACE_GG : leoJump ? leoJump.y : PLACE_GG - 165;
  const starK = iv(lt, [16.4, 17.8], [0, 1]);
  const starX = lt < 16.4 ? lx + 30 : lerp(lx + 30, 1338, starK);
  const starY = lt < 16.4 ? ly - 245 : lerp(ly - 245, PLACE_GG - 92, starK) - Math.sin(starK * Math.PI) * 260;

  const cam = shotAt([
    {from: 0, cx: 880, cy: PLACE_GG - 220, z: 1.3},
    {from: 1.0, cx: 540, cy: PLACE_GG - 150, z: 2.75, push: 0.04},
    {from: 6.0, cx: 900, cy: PLACE_GG - 160, z: 2.4, push: 0.04},
    {from: 10.4, cx: 900, cy: PLACE_GG - 300, z: 2.7, push: 0.06},
    {from: 16.0, cx: 1180, cy: PLACE_GG - 240, z: 1.65, push: 0.06},
    {from: 18.6, cx: 1520, cy: PLACE_GG - 140, z: 2.8, push: 0.05},
    {from: 24.2, cx: 1740, cy: PLACE_GG - 200, z: 2.7, push: 0.04},
    {from: 28.8, cx: 1520, cy: PLACE_GG - 140, z: 2.8, push: 0.04},
    {from: 32.0, cx: 1050, cy: PLACE_GG - 220, z: 1.3},
  ], lt);
  return (
    <PlaceStage place="snowy" t={t} weather="snow" cam={cam} shake={at(lt, 16.0, 16.5) || at(lt, 17.6, 18.0) ? Math.sin(t * 95) * 9 : 0}>
      <XmasTree x={1180} y={PLACE_GG} s={1.04} t={tc} mode="lit" />
      <Hugo x={900} y={PLACE_GG} scale={0.82} t={tc} mood={lt > 16 ? 'shock' : 'happy'} mouth={mouthOf('hugo', t, pf)} autoBlink />
      <Squash x={lx} y={ly} amount={leoJump ? leoJump.squash : 0}>
        <LeoFront x={lx} y={ly} scale={0.62} t={tc} viseme={visemeAt(words, 'leo', t, mouths)} shock={at(lt, 16.0, 18.0) ? 1 : 0} brow={lt >= 16 ? 'worried' : 'happy'} gesture={gest(at(lt, 1.2, 4.6) || at(lt, 10.6, 13.4), 'thumbsUp')} autoBlink />
      </Squash>
      <Coco x={1520} y={PLACE_GG} scale={0.56} flip t={tc} mood={lt >= 17.8 ? 'shy' : 'happy'} mouth={mouthOf('coco', t, pf)} look={-1} autoBlink />
      <GoldenStarProp x={starX} y={starY} s={0.85} rot={starK * 360} glow />
      {at(lt, 17.6, 20.5) && <Stars x={1338} y={PLACE_GG - 130} t={t} />}
      <Fifi x={1760} y={PLACE_GG} scale={0.66} flip front t={tc} viseme={visemeAt(words, 'fifi', t, mouths)} mood="drama" gesture={gest(at(lt, 24.4, 27.6), 'shrug')} autoBlink />
    </PlaceStage>
  );
};

// 6. DISASTER & LOW POINT (142.2..172.2, 30s): Winter gale + Zip shake knocks decorations off -> lights out
const DisasterSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const lean = at(lt, 4.0, 11.5) ? wobble(t, 4.0, 16, 4.0) - iv(lt, [9.5, 11.2], [0, 18]) : -18 * iv(lt, [9.5, 11.2], [0, 1]) + wobble(t, 11.2, 8, 2.0);
  const dark = lt >= 11.0;
  const cam = shotAt([
    {from: 0, cx: 920, cy: PLACE_GG - 240, z: 1.3},
    {from: 1.2, cx: 1520, cy: PLACE_GG - 250, z: 2.9, push: 0.05},
    {from: 4.4, cx: 980, cy: PLACE_GG - 280, z: 1.8},
    {from: 6.6, cx: 580, cy: PLACE_GG - 140, z: 2.9, push: 0.05},
    {from: 10.2, cx: 980, cy: PLACE_GG - 260, z: 1.6, push: 0.07},
    {from: 12.4, cx: 360, cy: PLACE_GG - 140, z: 2.85, push: 0.04},
    {from: 15.6, cx: 800, cy: PLACE_GG - 160, z: 2.7},
    {from: 17.4, cx: 1280, cy: PLACE_GG - 140, z: 2.85, push: 0.04},
    {from: 22.6, cx: 800, cy: PLACE_GG - 160, z: 2.55, push: 0.04},
    {from: 26.8, cx: 960, cy: PLACE_GG - 220, z: 1.35},
  ], lt);
  return (
    <PlaceStage place="christmas" mood={dark ? 'night' : 'rain'} t={t} weather={dark ? 'none' : 'wind'} cam={cam} shake={at(lt, 10.0, 11.6) ? Math.sin(t * 95) * 12 : 0}>
      <XmasTree x={980} y={PLACE_GG} s={1.04} lean={Math.max(-16, lean)} t={tc} mode={dark ? 'bare' : 'lit'} lightsOn={!dark} />
      <TurtelFront x={360} y={PLACE_GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="sad" gesture={gest(dark, 'facepalm')} autoBlink />
      <ZipFront x={580} y={PLACE_GG} scale={0.6} t={tc} viseme={visemeAt(words, 'zip', t, mouths)} brow="worried" shock={at(lt, 6.6, 12.0) ? 0.9 : 0} autoBlink />
      <HugoFront x={800} y={PLACE_GG} scale={0.78} t={tc} viseme={visemeAt(words, 'hugo', t, mouths)} mood="sad" gesture={gest(lt >= 22.8, 'shrug')} autoBlink />
      <MangoFront x={1280} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'mango', t, mouths)} brow={dark ? 'sad' : 'worried'} gesture={gest(at(lt, 17.6, 20.4), 'shrug')} autoBlink />
      <PipFront x={1520} y={PLACE_GG - 250 + Math.sin(t * 4) * 6} scale={0.44} t={tc} viseme={visemeAt(words, 'pip', t, mouths)} flap={dark ? 0 : 1} brow="worried" autoBlink />
      {at(lt, 10.5, 11.8) && <Puff x={980} y={PLACE_GG - 40} k={(lt - 10.5) / 1.3} />}
    </PlaceStage>
  );
};

// 7. TEAMWORK (172.2..208.2, 36s): Everyone contributes their real strength!
const TeamworkSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const jayaHop = lt >= 21.4 && lt < 22.8 ? jump(lt, {t0: 21.4, dur: 1.0, from: [1480, PLACE_GG], to: [1220, PLACE_GG - 260], h: 140}) : null;
  const cam = shotAt([
    {from: 0, cx: 880, cy: PLACE_GG - 220, z: 1.3},
    {from: 0.9, cx: 340, cy: PLACE_GG - 140, z: 2.8, push: 0.05},
    {from: 6.4, cx: 860, cy: PLACE_GG - 150, z: 2.6, push: 0.05},
    {from: 11.0, cx: 1200, cy: PLACE_GG - 140, z: 2.75, push: 0.04},
    {from: 16.2, cx: 560, cy: PLACE_GG - 180, z: 2.4, push: 0.05},
    {from: 21.4, cx: 1320, cy: PLACE_GG - 240, z: 2.45, push: 0.06},
    {from: 26.6, cx: 1020, cy: PLACE_GG - 480, z: 2.7, push: 0.05},
    {from: 31.4, cx: 1620, cy: PLACE_GG - 200, z: 2.75, push: 0.04},
    {from: 34.4, cx: 980, cy: PLACE_GG - 260, z: 1.35},
  ], lt);
  return (
    <PlaceStage place="christmas" mood="morning" t={t} weather="snow" cam={cam}>
      <HugoFront x={860} y={PLACE_GG} scale={0.82} t={tc} viseme={visemeAt(words, 'hugo', t, mouths)} mood="happy" gesture={gest(at(lt, 6.6, 9.6), 'thumbsUp')} autoBlink />
      <XmasTree x={1020} y={PLACE_GG} s={1.08} t={tc} mode={lt > 12 ? 'team' : 'baubles'} star={lt >= 26.8} ribbon={lt >= 31.8} />
      <TurtelFront x={340} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="happy" gesture={gest(at(lt, 1.0, 4.4), 'point')} look={1} autoBlink />
      <Ellie x={560} y={PLACE_GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(at(lt, 16.4, 19.6), 'thumbsUp')} autoBlink />
      <CocoFront x={1220} y={PLACE_GG} scale={0.56} t={tc} viseme={visemeAt(words, 'coco', t, mouths)} mood="happy" gesture={gest(at(lt, 11.2, 14.4), 'wave')} autoBlink />
      {jayaHop ? (
        <Squash x={jayaHop.x} y={jayaHop.y} amount={jayaHop.squash}>
          <Jaya x={jayaHop.x} y={jayaHop.y} scale={0.58} flip t={tc} mood="happy" mouth={mouthOf('jaya', t, pf)} autoBlink />
        </Squash>
      ) : (
        <JayaFront x={1480} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'jaya', t, mouths)} mood="happy" gesture={gest(at(lt, 22.8, 25.0), 'thumbsUp')} look={-1} autoBlink />
      )}
      <PipFront x={1020} y={PLACE_GG - 560 + Math.sin(t * 4) * 6} scale={0.44} t={tc} viseme={visemeAt(words, 'pip', t, mouths)} flap={1} brow="happy" autoBlink />
      <Fifi x={1650} y={PLACE_GG} scale={0.68} flip front t={tc} viseme={visemeAt(words, 'fifi', t, mouths)} mood="proud" gesture={gest(at(lt, 31.6, 34.4), 'wave')} autoBlink />
    </PlaceStage>
  );
};

// 8. REVEAL & LIGHTING (208.2..248.2, 40s): Switch on! Golden rim glow + snow + celebration
const RevealSc: React.FC<P> = ({t, lt, tc}) => {
  const on = lt >= 5.8;
  const zh = on ? hops(lt, {speed: 3.4, h: 42}) : {y: 0, squash: 0};
  const cam = shotAt([
    {from: 0, cx: 420, cy: PLACE_GG - 140, z: 2.7, push: 0.05},
    {from: 5.6, cx: 1020, cy: PLACE_GG - 290, z: 1.3, push: 0.08},
    {from: 7.4, cx: 200, cy: PLACE_GG - 180, z: 2.55, push: 0.04},
    {from: 10.8, cx: 1020, cy: PLACE_GG - 340, z: 2.1},
    {from: 12.6, cx: 620, cy: PLACE_GG - 140, z: 2.9, push: 0.05},
    {from: 16.0, cx: 420, cy: PLACE_GG - 140, z: 2.8},
    {from: 17.8, cx: 1270, cy: PLACE_GG - 140, z: 2.8, push: 0.04},
    {from: 23.4, cx: 1520, cy: PLACE_GG - 160, z: 2.75, push: 0.05},
    {from: 29.0, cx: 820, cy: PLACE_GG - 140, z: 2.8, push: 0.05},
    {from: 34.2, cx: 1760, cy: PLACE_GG - 150, z: 2.75, push: 0.04},
    {from: 37.8, cx: 1000, cy: PLACE_GG - 260, z: 1.25},
  ], lt);
  return (
    <PlaceStage place="christmas" mood={on ? 'party' : 'night'} t={t} weather="snow" cam={cam}>
      <XmasTree x={1040} y={PLACE_GG} s={1.12} t={tc} mode="lit" star ribbon lightsOn={on} />
      <EllieFront x={200} y={PLACE_GG} scale={0.5} t={tc} viseme={visemeAt(words, 'ellie', t, mouths)} brow="happy" gesture={gest(on && at(lt, 7.4, 11.0), 'wave')} autoBlink />
      <TurtelFront x={420} y={PLACE_GG} scale={0.58} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="happy" gesture={gest(at(lt, 1.0, 5.2), 'point') ?? gest(on, 'thumbsUp')} look={1} autoBlink />
      <Squash x={620} y={PLACE_GG + zh.y} amount={zh.squash}>
        <ZipFront x={620} y={PLACE_GG + zh.y} scale={0.6} t={tc} viseme={visemeAt(words, 'zip', t, mouths)} brow="happy" gesture={gest(on, 'wave')} autoBlink />
      </Squash>
      <MangoFront x={820} y={PLACE_GG} scale={0.58} t={tc} viseme={visemeAt(words, 'mango', t, mouths)} laugh={lt >= 29.2 && lt < 32.0} brow="happy" gesture={gest(at(lt, 29.2, 32.4), 'shrug')} autoBlink />
      <CocoFront x={1270} y={PLACE_GG} scale={0.56} t={tc} viseme={visemeAt(words, 'coco', t, mouths)} mood="happy" gesture={gest(at(lt, 18.0, 21.6), 'thumbsUp')} look={-1} autoBlink />
      <LeoFront x={1520} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'leo', t, mouths)} brow="happy" gesture={gest(at(lt, 23.6, 27.0), 'thumbsUp')} look={-1} autoBlink />
      <JayaFront x={1760} y={PLACE_GG} scale={0.6} t={tc} viseme={visemeAt(words, 'jaya', t, mouths)} mood="cool" gesture={gest(at(lt, 34.4, 37.5), 'point')} look={-1} autoBlink />
    </PlaceStage>
  );
};

// 9. BUTTON JOKE (248.2..285.0, 36.8s): Tree snores & Snooze wakes up inside the top branches!
const ButtonSc: React.FC<P> = ({t, lt, tc}) => {
  const treeAwake = lt >= 21.0;
  const cam = shotAt([
    {from: 0, cx: 880, cy: PLACE_GG - 230, z: 1.3},
    {from: 1.0, cx: 420, cy: PLACE_GG - 140, z: 2.8, push: 0.04},
    {from: 5.2, cx: 1000, cy: PLACE_GG - 270, z: 2.3},
    {from: 7.0, cx: 680, cy: PLACE_GG - 140, z: 2.85, push: 0.05},
    {from: 12.8, cx: 1460, cy: PLACE_GG - 240, z: 2.9, push: 0.05},
    {from: 16.6, cx: 1000, cy: PLACE_GG - 310, z: 2.8}, // T1 HOLD listening to snoring tree!
    {from: 21.6, cx: 1000, cy: PLACE_GG - 310, z: 3.1, push: 0.05},
    {from: 27.4, cx: 1320, cy: PLACE_GG - 140, z: 2.9, push: 0.05},
    {from: 30.8, cx: 1660, cy: PLACE_GG - 150, z: 2.7},
    {from: 32.2, cx: 960, cy: PLACE_GG - 240, z: 1.28},
  ], lt);
  return (
    <PlaceStage place="night" mood="night" t={t} weather="fireflies" cam={cam}>
      <XmasTree x={1000} y={PLACE_GG} s={1.12} t={tc} mode="lit" star ribbon lightsOn snoozeInside snoozeAwake={treeAwake} />
      <CocoaMug x={330} y={PLACE_GG} s={1.1} t={t} />
      <TurtelFront x={420} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="happy" gesture={gest(at(lt, 1.2, 4.6) || lt >= 32.6, 'wave')} look={1} autoBlink />
      <ZipFront x={680} y={PLACE_GG} scale={0.6} t={tc} viseme={visemeAt(words, 'zip', t, mouths)} brow="up" gesture={gest(at(lt, 7.2, 10.2), 'shrug')} look={1} autoBlink />
      <MangoFront x={1320} y={PLACE_GG} scale={0.62} t={tc} viseme={visemeAt(words, 'mango', t, mouths)} laugh={lt >= 27.6} brow="happy" gesture={gest(at(lt, 27.6, 30.8), 'point')} look={-1} autoBlink />
      <PipFront x={1460} y={PLACE_GG - 250 + Math.sin(t * 4) * 6} scale={0.44} t={tc} viseme={visemeAt(words, 'pip', t, mouths)} brow="up" gesture={gest(at(lt, 13.0, 15.8), 'coverEyes')} look={-1} autoBlink />
      <HugoFront x={1660} y={PLACE_GG} scale={0.78} t={tc} mood="happy" look={-1} autoBlink />
    </PlaceStage>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Jungle Secret Santa 🎁" />;

const SCENES: Record<string, React.FC<P>> = {
  cold: ColdSc,
  intro: IntroScene,
  plan: PlanSc,
  baubles: BaublesSc,
  lights: LightsSc,
  star: StarSc,
  disaster: DisasterSc,
  teamwork: TeamworkSc,
  reveal: RevealSc,
  button: ButtonSc,
  end: EndScene,
};

export const XmasEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 && sc.id !== 'end' && sc.id !== 'intro' ? iv(lt, [0, 0.22], [0.3, 0]) : 0;
  const wipe = sc.start > 15 && sc.id !== 'end' && lt < 0.45;
  const fade = Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));

  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Audio src={staticFile('xmas/mix.wav')} />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && lt < 2.6 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, 0.05, 0.35)}) rotate(-2deg)`}}>
          <span style={{background: C.brick, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: 58, color: '#FBF7EE'}}>
            3 SECONDS TO DECORATE?! 🎄⚡
          </span>
        </div>
      )}
      {sc.id === 'button' && lt > 27.4 && lt < 32.0 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, 27.4, 0.35)}) rotate(2deg)`}}>
          <span style={{background: C.mustard, padding: '10px 28px', fontFamily: F, fontWeight: 800, fontSize: 54, color: C.charcoal}}>
            SNOOZE WAS IN THE TREE?! 🦥
          </span>
        </div>
      )}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      {wipe && (sc.id === 'star' || sc.id === 'reveal' ? <PageFlip k={lt / 0.45} /> : <PaperTearWipe progress={lt / 0.45} />)}
      <PaperTexture opacity={0.28} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const XmasEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 2.0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <PlaceStage place="christmas" t={t} weather="snow" cam={{cx: 940, cy: PLACE_GG - 265, z: 1.4}}>
        <XmasTree x={1100} y={PLACE_GG} s={1.06} lean={7} t={t} mode="chaos" lightsOn />
        <TurtelFront x={520} y={PLACE_GG} scale={0.72} t={t} shock={1} brow="up" gesture="facepalm" look={1} />
        <ZipFront x={790} y={PLACE_GG} scale={0.72} t={t} viseme="open" brow="happy" gesture="thumbsUp" />
        <MangoFront x={1395} y={PLACE_GG} scale={0.68} t={t} shock={1} brow="up" look={-1} />
      </PlaceStage>
      <div style={{position: 'absolute', left: 55, top: 45}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 108, padding: '6px 38px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>
          3 SECONDS?! 🎄
        </span>
      </div>
      <div style={{position: 'absolute', right: 60, bottom: 35}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '6px 30px', transform: 'rotate(2deg)'}}>
          TOTAL TREE CHAOS ⚡
        </span>
      </div>
      <PaperTexture opacity={0.28} />
      <Finish />
    </AbsoluteFill>
  );
};
