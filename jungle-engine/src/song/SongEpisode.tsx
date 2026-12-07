// Official Channel Song Main Episode (5:00, 1920x1080): "Turtel Things Studio Song (All 11 Friends!)".
// 120 BPM beat-synced music, choreography, best-works flashbacks, Kokoro + Rhubarb lip-sync, 11 speakers, 98 shots, 11 scenes.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Fifi} from '../cast/Fifi';
import {CocoFront} from '../cast/Coco';
import {JayaFront} from '../cast/Jaya';
import {Hugo, HugoFront} from '../cast/Hugo';
import {Butterfly} from '../cast/Butterfly';
import {ZipFront, MangoFront, PipFront, EllieFront, SnoozeFront, LeoFront} from '../cast/FrontCast';
import {Captions} from '../Captions';
import {F, iv, pop} from '../ui';
import {shotAt, TurtelFront, visemeAt, handheld} from '../upgrade';
import {PlaceStage, PLACE_GG} from '../places';
import {RimGlow} from '../kit/Grade';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {PaperTearWipe, PageFlip} from '../kit/Transitions';
import {Squash, hops, jump, earLagFrom, Trail} from '../kit/motion';
import {
  Boombox,
  ConfettiPop,
  EggNest,
  EqualizerFloor,
  FeastMango,
  GoldMedal,
  MusicNotes,
  PhoneFollowers,
  ShortcutSign,
  StageLights,
  TinyTwig,
  danceGroove,
  setSongBoil,
} from './SongProps';
import tl from './tl.json';

const words = tl.words as any[];
const mouths = (tl as any).mouths as any[];

const at = (t: number, a: number, b: number) => t >= a && t < b;
const gest = (on: boolean, g: any) => (on ? g : undefined);
const setBoil = (b: number) => setSongBoil(b);

type P = {t: number; lt: number; tc: number; pf: number; beat: number};

// 1. COLD OPEN (0..10s): Beat count-in + Zip blurs onto the stage with a Boombox
const ColdSc: React.FC<P> = ({t, lt, tc, beat}) => {
  const fast = lt < 1.8;
  const gT = danceGroove(beat, 0, 'bounce');
  const gZ = danceGroove(beat, 0.5, 'hyper');
  const zh = hops(lt, {speed: 5.5, h: 65});
  const zxFast = 1140 + Math.sin(lt * 24) * 210;
  const cam = shotAt([
    {from: 0, cx: 920, cy: PLACE_GG - 230, z: 1.25, push: 0.05},
    {from: 2.0, cx: 1200, cy: PLACE_GG - 140, z: 2.65, push: 0.05},
    {from: 5.2, cx: 480, cy: PLACE_GG - 150, z: 2.7, push: 0.04},
    {from: 8.2, cx: 880, cy: PLACE_GG - 220, z: 1.45, push: 0.08},
  ], lt);
  return (
    <PlaceStage place="jungle" mood="sunset" t={t} weather="fireflies" cam={cam}>
      <StageLights cx={900} y={240} beat={beat} span={1500} />
      <EqualizerFloor cx={900} y={PLACE_GG + 10} beat={beat} width={1300} />
      <Boombox x={830} y={PLACE_GG} beat={beat} s={1.15} />
      <Squash x={480 + gT.dx} y={PLACE_GG + gT.dy} amount={gT.squash}>
        <TurtelFront
          x={480 + gT.dx}
          y={PLACE_GG + gT.dy}
          scale={0.62}
          t={tc}
          viseme={visemeAt(words, 'turtel', t, mouths)}
          brow="happy"
          gesture={gest(lt >= 5.2, 'thumbsUp') ?? 'wave'}
          look={1}
          autoBlink
        />
      </Squash>
      {fast ? (
        <>
          <Trail
            at={[lt - 0.05, lt - 0.1]}
            render={(tt) => (
              <Zip
                x={1140 + Math.sin(tt * 24) * 210}
                y={PLACE_GG + hops(tt, {speed: 5.5, h: 65}).y}
                scale={0.58}
                flip={Math.cos(tt * 24) < 0}
                running
                t={tc}
              />
            )}
          />
          <Zip
            x={zxFast}
            y={PLACE_GG + zh.y}
            scale={0.58}
            flip={Math.cos(lt * 24) < 0}
            running
            t={tc}
            earLag={earLagFrom(zh.vy)}
            autoBlink
          />
        </>
      ) : (
        <Squash x={1200 + gZ.dx} y={PLACE_GG + gZ.dy} amount={gZ.squash}>
          <ZipFront
            x={1200 + gZ.dx}
            y={PLACE_GG + gZ.dy}
            scale={0.62}
            t={tc}
            tilt={gZ.tilt}
            viseme={visemeAt(words, 'zip', t, mouths)}
            brow="happy"
            gesture={gest(at(lt, 2.0, 4.9), 'point') ?? 'wave'}
            look={-1}
            autoBlink
          />
        </Squash>
      )}
      <MusicNotes x={830} y={PLACE_GG - 140} t={t} />
    </PlaceStage>
  );
};

// 2. CHORUS 1 (12..44s): Official Channel Roll-Call & Groove on Jungle Party Stage
const Chorus1Sc: React.FC<P> = ({t, lt, tc, beat}) => {
  const g1 = danceGroove(beat, 0, 'bounce');
  const g2 = danceGroove(beat, 0.5, 'hyper');
  const g3 = danceGroove(beat, 1.0, 'sway');
  const g4 = danceGroove(beat, 1.5, 'bounce');
  const g5 = danceGroove(beat, 2.0, 'jump');
  const g6 = danceGroove(beat, 2.5, 'bounce');
  const dBreak = at(lt, 14.5, 22.0);
  const drift = handheld(t, 0.5);
  const cam = shotAt([
    {from: 0, cx: 920 + drift.dx, cy: PLACE_GG - 230 + drift.dy, z: 1.18, push: 0.04},
    {from: 0.4, cx: 240, cy: PLACE_GG - 140, z: 2.65, push: 0.05},
    {from: 3.8, cx: 510, cy: PLACE_GG - 140, z: 2.7, push: 0.05},
    {from: 7.3, cx: 780, cy: PLACE_GG - 135, z: 2.7, push: 0.05},
    {from: 10.8, cx: 1050, cy: PLACE_GG - 135, z: 2.75, push: 0.05},
    {from: 14.2, cx: 650, cy: PLACE_GG - 200, z: 1.55, push: 0.06},
    {from: 16.5, cx: 1250, cy: PLACE_GG - 200, z: 1.55, push: 0.06},
    {from: 18.5, cx: 950, cy: PLACE_GG - 230, z: 1.15, push: 0.05},
    {from: 20.5, cx: 1350, cy: PLACE_GG - 170, z: 2.2, push: 0.05},
    {from: 22.0, cx: 240, cy: PLACE_GG - 145, z: 2.7, push: 0.05},
    {from: 25.3, cx: 1350, cy: PLACE_GG - 180, z: 2.55, push: 0.05},
    {from: 29.0, cx: 950 + drift.dx, cy: PLACE_GG - 230, z: 1.15, push: 0.08},
  ], lt);
  return (
    <PlaceStage place="jungle" mood="party" t={t} cam={cam}>
      <StageLights cx={950} y={200} beat={beat} span={1900} />
      <EqualizerFloor cx={950} y={PLACE_GG + 10} beat={beat} width={1700} />
      <Squash x={240 + g1.dx} y={PLACE_GG + g1.dy} amount={g1.squash}>
        <TurtelFront
          x={240 + g1.dx}
          y={PLACE_GG + g1.dy}
          scale={0.6}
          t={tc}
          viseme={visemeAt(words, 'turtel', t, mouths)}
          brow="happy"
          gesture={gest(at(lt, 0.5, 3.6) || dBreak, 'wave') ?? gest(lt >= 22 && lt < 25.3, 'thumbsUp')}
          look={1}
          autoBlink
        />
      </Squash>
      <Squash x={510 + g2.dx} y={PLACE_GG + g2.dy} amount={g2.squash}>
        <ZipFront
          x={510 + g2.dx}
          y={PLACE_GG + g2.dy}
          scale={0.6}
          t={tc}
          tilt={g2.tilt}
          viseme={visemeAt(words, 'zip', t, mouths)}
          brow="happy"
          gesture={gest(at(lt, 4.0, 7.2), 'point') ?? gest(dBreak, 'thumbsUp')}
          autoBlink
        />
      </Squash>
      <Squash x={780 + g3.dx} y={PLACE_GG + g3.dy} amount={g3.squash}>
        <MangoFront
          x={780 + g3.dx}
          y={PLACE_GG + g3.dy}
          scale={0.62}
          t={tc}
          tilt={g3.tilt}
          viseme={visemeAt(words, 'mango', t, mouths)}
          brow="happy"
          gesture={gest(at(lt, 7.5, 10.6) || dBreak, 'wave')}
          autoBlink
        />
      </Squash>
      <Squash x={1050 + g4.dx} y={PLACE_GG + g4.dy} amount={g4.squash}>
        <PipFront
          x={1050 + g4.dx}
          y={PLACE_GG + g4.dy}
          scale={0.56}
          t={tc}
          flap={0.75}
          tilt={g4.tilt}
          viseme={visemeAt(words, 'pip', t, mouths)}
          brow="happy"
          gesture={gest(at(lt, 11.0, 14.1), 'point')}
          autoBlink
        />
      </Squash>
      <Squash x={1350 + g5.dx} y={PLACE_GG + g5.dy} amount={g5.squash}>
        <LeoFront
          x={1350 + g5.dx}
          y={PLACE_GG + g5.dy}
          scale={0.62}
          t={tc}
          tilt={g5.tilt}
          viseme={visemeAt(words, 'leo', t, mouths)}
          brow="happy"
          gesture={gest(lt >= 25.5 || dBreak, 'wave')}
          look={-1}
          autoBlink
        />
      </Squash>
      <Squash x={1690 + g6.dx} y={PLACE_GG + g6.dy} amount={g6.squash}>
        <EllieFront
          x={1690 + g6.dx}
          y={PLACE_GG + g6.dy}
          scale={0.54}
          t={tc}
          earFlap={0.5 + 0.5 * Math.sin(beat * Math.PI)}
          tilt={g6.tilt * 0.5}
          brow="happy"
          gesture={gest(dBreak, 'thumbsUp')}
          look={-1}
          autoBlink
        />
      </Squash>
      <MusicNotes x={950} y={PLACE_GG - 320} t={t} s={1.1} />
    </PlaceStage>
  );
};

// 3. VERSE 1 (44..78s): Turtel & Zip's Best Works (Lost Waterfall + Shortcut?! + Gerald + 3-Second Tree)
const Verse1Sc: React.FC<P> = ({t, lt, tc, beat}) => {
  const gT = danceGroove(beat, 0, 'sway');
  const solo = at(lt, 14.5, 20.0);
  const zh = hops(lt, {speed: solo ? 5.2 : 3.2, h: solo ? 72 : 34});
  const zx = solo ? 1280 + Math.sin(lt * 10) * 190 : 1280 + Math.sin(beat * Math.PI * 0.5) * 30;
  const gZ = danceGroove(beat, 0.5, 'hyper');
  const cam = shotAt([
    {from: 0, cx: 880, cy: PLACE_GG - 230, z: 1.25},
    {from: 0.5, cx: 430, cy: PLACE_GG - 140, z: 2.65, push: 0.04},
    {from: 3.8, cx: 1280, cy: PLACE_GG - 150, z: 2.65, push: 0.05},
    {from: 7.3, cx: 430, cy: PLACE_GG - 145, z: 2.7, push: 0.04},
    {from: 10.8, cx: 1280, cy: PLACE_GG - 150, z: 2.85, push: 0.06},
    {from: 14.3, cx: 1280, cy: PLACE_GG - 200, z: 1.75, push: 0.05},
    {from: 16.5, cx: 820, cy: PLACE_GG - 190, z: 1.55},
    {from: 18.5, cx: 1280, cy: PLACE_GG - 180, z: 2.1},
    {from: 20.0, cx: 1280, cy: PLACE_GG - 145, z: 2.75, push: 0.05},
    {from: 23.3, cx: 430, cy: PLACE_GG - 145, z: 2.75, push: 0.05},
    {from: 27.5, cx: 860, cy: PLACE_GG - 210, z: 1.35, push: 0.06},
    {from: 31.0, cx: 920, cy: PLACE_GG - 220, z: 1.25},
  ], lt);
  return (
    <PlaceStage place="river" t={t} cam={cam}>
      <StageLights cx={900} y={220} beat={beat} span={1600} />
      <EqualizerFloor cx={900} y={PLACE_GG + 10} beat={beat} width={1400} />
      <ShortcutSign x={840} y={PLACE_GG} s={1.15} />
      <Squash x={430 + gT.dx} y={PLACE_GG + gT.dy} amount={gT.squash}>
        <TurtelFront
          x={430 + gT.dx}
          y={PLACE_GG + gT.dy}
          scale={0.62}
          t={tc}
          viseme={visemeAt(words, 'turtel', t, mouths)}
          brow={at(lt, 23.5, 27.5) ? 'up' : 'happy'}
          gesture={gest(at(lt, 0.5, 3.6) || at(lt, 7.5, 10.6), 'point') ?? gest(lt >= 23.5 && lt < 27.2, 'facepalm')}
          look={1}
          autoBlink
        />
      </Squash>
      {solo ? (
        <>
          <Trail
            at={[lt - 0.05, lt - 0.1]}
            render={(tt) => (
              <Zip
                x={1280 + Math.sin(tt * 10) * 190}
                y={PLACE_GG + hops(tt, {speed: 5.2, h: 72}).y}
                scale={0.58}
                flip={Math.cos(tt * 10) < 0}
                running
                t={tc}
              />
            )}
          />
          <Zip
            x={zx}
            y={PLACE_GG + zh.y}
            scale={0.6}
            flip={Math.cos(lt * 10) < 0}
            running
            t={tc}
            earLag={earLagFrom(zh.vy)}
            autoBlink
          />
        </>
      ) : (
        <Squash x={1280 + gZ.dx} y={PLACE_GG + gZ.dy} amount={gZ.squash}>
          <ZipFront
            x={1280 + gZ.dx}
            y={PLACE_GG + gZ.dy}
            scale={0.62}
            t={tc}
            tilt={gZ.tilt}
            viseme={visemeAt(words, 'zip', t, mouths)}
            brow={at(lt, 11.0, 14.2) ? 'angry' : 'happy'}
            gesture={gest(at(lt, 11.0, 14.2), 'shrug') ?? gest(at(lt, 20.0, 23.2), 'thumbsUp')}
            look={-1}
            autoBlink
          />
        </Squash>
      )}
      <MusicNotes x={1280} y={PLACE_GG - 260} t={t} />
    </PlaceStage>
  );
};

// 4. VERSE 2 (78..112s): Mango & Pip's Best Works (Golden Mango + Not My Fault + Three Followers + Actually)
const Verse2Sc: React.FC<P> = ({t, lt, tc, beat}) => {
  const solo = at(lt, 14.5, 20.0);
  const gM = danceGroove(beat, 0, solo ? 'jump' : 'sway');
  const gP = danceGroove(beat, 0.5, solo ? 'hyper' : 'bounce');
  const mWalkX = solo ? 680 + Math.sin(lt * 3.5) * 130 : 680 + gM.dx;
  const cam = shotAt([
    {from: 0, cx: 920, cy: PLACE_GG - 220, z: 1.25},
    {from: 0.5, cx: 680, cy: PLACE_GG - 140, z: 2.7, push: 0.04},
    {from: 3.8, cx: 1200, cy: PLACE_GG - 140, z: 2.7, push: 0.05},
    {from: 7.3, cx: 680, cy: PLACE_GG - 145, z: 2.75, push: 0.05},
    {from: 10.8, cx: 1200, cy: PLACE_GG - 140, z: 2.8, push: 0.05},
    {from: 14.3, cx: 940, cy: PLACE_GG - 190, z: 1.55, push: 0.05},
    {from: 16.5, cx: 680, cy: PLACE_GG - 170, z: 2.1},
    {from: 18.5, cx: 1200, cy: PLACE_GG - 170, z: 2.1},
    {from: 20.0, cx: 680, cy: PLACE_GG - 140, z: 2.7, push: 0.05},
    {from: 23.3, cx: 1200, cy: PLACE_GG - 140, z: 2.7, push: 0.05},
    {from: 27.5, cx: 960, cy: PLACE_GG - 210, z: 1.32, push: 0.05},
    {from: 30.8, cx: 940, cy: PLACE_GG - 210, z: 1.24},
  ], lt);
  return (
    <PlaceStage place="treehouse" t={t} cam={cam}>
      <EqualizerFloor cx={960} y={PLACE_GG + 10} beat={beat} width={1400} />
      <FeastMango x={430} y={PLACE_GG} s={1.2} t={t} />
      <PhoneFollowers x={1440} y={PLACE_GG} count={3} s={1.1} t={t} />
      <Squash x={mWalkX} y={PLACE_GG + gM.dy} amount={gM.squash}>
        <MangoFront
          x={mWalkX}
          y={PLACE_GG + gM.dy}
          scale={0.64}
          t={tc}
          tilt={gM.tilt}
          viseme={visemeAt(words, 'mango', t, mouths)}
          laugh={at(lt, 20.0, 23.2)}
          brow="happy"
          gesture={gest(at(lt, 0.5, 3.8), 'shrug') ?? gest(at(lt, 7.5, 10.6) || solo, 'thumbsUp')}
          look={1}
          autoBlink
        />
      </Squash>
      <Squash x={1200 + gP.dx} y={PLACE_GG + gP.dy} amount={gP.squash}>
        <PipFront
          x={1200 + gP.dx}
          y={PLACE_GG + gP.dy}
          scale={0.58}
          t={tc}
          flap={solo || at(lt, 23.5, 27.5) ? 0.95 : 0.45}
          tilt={gP.tilt}
          viseme={visemeAt(words, 'pip', t, mouths)}
          brow={at(lt, 11.0, 14.0) ? 'up' : 'happy'}
          gesture={gest(at(lt, 4.0, 7.2) || at(lt, 11.0, 14.0), 'point')}
          look={-1}
          autoBlink
        />
      </Squash>
      <MusicNotes x={680} y={PLACE_GG - 260} t={t} />
    </PlaceStage>
  );
};

// 5. CHORUS 2 (112..144s): Beach Sunset Synchronized Line Dance + Tropical Solo Break
const Chorus2Sc: React.FC<P> = ({t, lt, tc, beat}) => {
  const kBeat = Math.floor(beat * 0.5) % 2 === 0;
  const g1 = danceGroove(beat, 0, 'bounce');
  const g2 = danceGroove(beat, 0, 'bounce');
  const g3 = danceGroove(beat, 0, 'bounce');
  const g4 = danceGroove(beat, 0, 'bounce');
  const g5 = danceGroove(beat, 0, 'bounce');
  const g6 = danceGroove(beat, 0, 'bounce');
  const cam = shotAt([
    {from: 0, cx: 950, cy: PLACE_GG - 230, z: 1.18},
    {from: 0.5, cx: 1680, cy: PLACE_GG - 190, z: 2.35, push: 0.05},
    {from: 3.8, cx: 220, cy: PLACE_GG - 140, z: 2.7, push: 0.05},
    {from: 7.3, cx: 480, cy: PLACE_GG - 140, z: 2.75, push: 0.06},
    {from: 10.8, cx: 740, cy: PLACE_GG - 140, z: 2.75, push: 0.05},
    {from: 14.3, cx: 950, cy: PLACE_GG - 230, z: 1.12, push: 0.06},
    {from: 16.5, cx: 1020, cy: PLACE_GG - 190, z: 2.3, push: 0.05},
    {from: 18.8, cx: 1320, cy: PLACE_GG - 160, z: 2.5, push: 0.05},
    {from: 21.0, cx: 480, cy: PLACE_GG - 170, z: 1.8},
    {from: 23.5, cx: 1350, cy: PLACE_GG - 170, z: 1.75},
    {from: 26.5, cx: 950, cy: PLACE_GG - 220, z: 1.16, push: 0.07},
    {from: 29.5, cx: 950, cy: PLACE_GG - 240, z: 1.35},
  ], lt);
  return (
    <PlaceStage place="beach" mood="party" t={t} weather="fireflies" cam={cam}>
      <StageLights cx={950} y={200} beat={beat} span={1900} />
      <EqualizerFloor cx={950} y={PLACE_GG + 10} beat={beat} width={1700} />
      <Squash x={220 + g1.dx} y={PLACE_GG + g1.dy} amount={g1.squash}>
        <TurtelFront x={220 + g1.dx} y={PLACE_GG + g1.dy} scale={0.58} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="happy" gesture={kBeat ? 'wave' : 'thumbsUp'} autoBlink />
      </Squash>
      <Squash x={480 + g2.dx} y={PLACE_GG + g2.dy} amount={g2.squash}>
        <ZipFront x={480 + g2.dx} y={PLACE_GG + g2.dy} scale={0.58} t={tc} tilt={g2.tilt} viseme={visemeAt(words, 'zip', t, mouths)} brow="happy" gesture={kBeat ? 'thumbsUp' : 'wave'} autoBlink />
      </Squash>
      <Squash x={740 + g3.dx} y={PLACE_GG + g3.dy} amount={g3.squash}>
        <MangoFront x={740 + g3.dx} y={PLACE_GG + g3.dy} scale={0.6} t={tc} tilt={g3.tilt} viseme={visemeAt(words, 'mango', t, mouths)} brow="happy" gesture={kBeat ? 'wave' : 'thumbsUp'} autoBlink />
      </Squash>
      <Squash x={1020 + g4.dx} y={PLACE_GG + g4.dy} amount={g4.squash}>
        <Fifi x={1020 + g4.dx} y={PLACE_GG + g4.dy} scale={0.66} front t={tc} mood="proud" oneLeg={kBeat} gesture={kBeat ? 'wave' : 'thumbsUp'} autoBlink />
      </Squash>
      <Squash x={1320 + g5.dx} y={PLACE_GG + g5.dy} amount={g5.squash}>
        <JayaFront x={1320 + g5.dx} y={PLACE_GG + g5.dy} scale={0.6} t={tc} mood="cool" gesture={kBeat ? 'thumbsUp' : 'wave'} autoBlink />
      </Squash>
      <Squash x={1680 + g6.dx} y={PLACE_GG + g6.dy} amount={g6.squash}>
        <EllieFront x={1680 + g6.dx} y={PLACE_GG + g6.dy} scale={0.54} t={tc} earFlap={0.6} viseme={visemeAt(words, 'ellie', t, mouths)} brow="happy" gesture={kBeat ? 'wave' : 'thumbsUp'} look={-1} autoBlink />
      </Squash>
      <ConfettiPop t={t} count={28} />
    </PlaceStage>
  );
};

// 6. VERSE 3 (144..180s): Night Stage — Ellie Stomp Drop, Leo & Butterfly, Snooze Half-Time Gold Medal
const Verse3Sc: React.FC<P> = ({t, lt, tc, beat}) => {
  const bFly = at(lt, 4.0, 11.4);
  const stomp = at(lt, 11.4, 14.5) && (beat - Math.floor(beat) < 0.25);
  const gE = danceGroove(beat, 0, 'bounce');
  const gL = danceGroove(beat, 0.5, bFly ? 'hyper' : 'sway');
  const gS = danceGroove(beat, 0, 'slow');
  const gC = danceGroove(beat, 1.0, 'sway');
  const bfX = 870 + Math.sin(t * 4) * 55;
  const bfY = PLACE_GG - 260 + Math.cos(t * 5.2) * 38;
  const cam = shotAt([
    {from: 0, cx: 920, cy: PLACE_GG - 220, z: 1.22},
    {from: 0.4, cx: 380, cy: PLACE_GG - 190, z: 2.35, push: 0.04},
    {from: 3.8, cx: 760, cy: PLACE_GG - 180, z: 2.45, push: 0.05},
    {from: 7.5, cx: 830, cy: PLACE_GG - 220, z: 2.5},
    {from: 11.2, cx: 380, cy: PLACE_GG - 185, z: 2.3, push: 0.06},
    {from: 14.6, cx: 1260, cy: PLACE_GG - 130, z: 2.8, push: 0.04},
    {from: 18.8, cx: 1260, cy: PLACE_GG - 130, z: 2.95},
    {from: 21.8, cx: 1260, cy: PLACE_GG - 140, z: 2.6},
    {from: 24.8, cx: 760, cy: PLACE_GG - 180, z: 2.55, push: 0.05},
    {from: 28.5, cx: 1620, cy: PLACE_GG - 150, z: 2.4},
    {from: 31.2, cx: 950, cy: PLACE_GG - 220, z: 1.25},
    {from: 34.2, cx: 950, cy: PLACE_GG - 230, z: 1.38},
  ], lt);
  return (
    <PlaceStage place="night" mood="night" t={t} weather="fireflies" cam={cam} shake={stomp ? Math.sin(t * 95) * 9 : 0}>
      <StageLights cx={950} y={200} beat={beat} span={1700} />
      <RimGlow x={760} y={PLACE_GG - 180} r={260} color="rgba(255,228,150,0.34)" />
      <RimGlow x={1260} y={PLACE_GG - 140} r={220} color="rgba(255,228,150,0.28)" />
      <EqualizerFloor cx={950} y={PLACE_GG + 10} beat={beat} width={1500} />
      <Squash x={380 + gE.dx} y={PLACE_GG + gE.dy} amount={gE.squash}>
        <EllieFront
          x={380 + gE.dx}
          y={PLACE_GG + gE.dy}
          scale={0.54}
          t={tc}
          earFlap={0.6}
          tilt={gE.tilt * 0.5}
          viseme={visemeAt(words, 'ellie', t, mouths)}
          brow={at(lt, 0.5, 3.8) ? 'angry' : 'happy'}
          gesture={gest(at(lt, 0.5, 3.8), 'point') ?? gest(at(lt, 11.5, 14.6), 'thumbsUp')}
          look={1}
          autoBlink
        />
      </Squash>
      <Squash x={760 + gL.dx} y={PLACE_GG + gL.dy} amount={gL.squash}>
        <LeoFront
          x={760 + gL.dx}
          y={PLACE_GG + gL.dy}
          scale={0.62}
          t={tc}
          tilt={gL.tilt}
          viseme={visemeAt(words, 'leo', t, mouths)}
          shock={bFly ? 1 : 0}
          brow={bFly ? 'worried' : 'happy'}
          gesture={gest(bFly, 'coverEyes') ?? gest(lt >= 25.0, 'thumbsUp')}
          look={bFly ? 1 : -1}
          autoBlink
        />
      </Squash>
      {bFly && <Butterfly x={bfX} y={bfY} scale={0.9} flap={0.5 + 0.5 * Math.sin(t * 14)} />}
      <Squash x={1260 + gS.dx} y={PLACE_GG + gS.dy} amount={gS.squash}>
        <SnoozeFront
          x={1260 + gS.dx}
          y={PLACE_GG + gS.dy}
          scale={0.64}
          t={tc}
          tilt={gS.tilt}
          viseme={visemeAt(words, 'snooze', t, mouths)}
          awake={0}
          brow="happy"
          gesture={gest(at(lt, 19.0, 24.0), 'wave')}
          autoBlink
        />
      </Squash>
      <GoldMedal x={1260 + gS.dx} y={PLACE_GG + gS.dy - 68} s={0.9} t={t} />
      <Squash x={1620 + gC.dx} y={PLACE_GG + gC.dy} amount={gC.squash}>
        <CocoFront x={1620 + gC.dx} y={PLACE_GG + gC.dy} scale={0.56} t={tc} mood="happy" look={-1} autoBlink />
      </Squash>
    </PlaceStage>
  );
};

// 7. VERSE 4A (180..202s): Fifi Hide-and-Seek One-Leg Dance + Coco Storm Eggs Hero
const Verse4aSc: React.FC<P> = ({t, lt, tc, beat}) => {
  const gF = danceGroove(beat, 0, 'bounce');
  const gC = danceGroove(beat, 0.5, 'sway');
  const cam = shotAt([
    {from: 0, cx: 940, cy: PLACE_GG - 220, z: 1.25},
    {from: 0.4, cx: 620, cy: PLACE_GG - 190, z: 2.4, push: 0.05},
    {from: 3.8, cx: 1260, cy: PLACE_GG - 140, z: 2.65, push: 0.05},
    {from: 7.5, cx: 620, cy: PLACE_GG - 200, z: 2.1, push: 0.04},
    {from: 10.0, cx: 1260, cy: PLACE_GG - 160, z: 2.2, push: 0.04},
    {from: 12.8, cx: 620, cy: PLACE_GG - 190, z: 2.45, push: 0.05},
    {from: 16.3, cx: 1260, cy: PLACE_GG - 140, z: 2.7, push: 0.05},
    {from: 19.8, cx: 940, cy: PLACE_GG - 220, z: 1.28},
  ], lt);
  return (
    <PlaceStage place="jungle" t={t} weather="fireflies" cam={cam}>
      <EqualizerFloor cx={940} y={PLACE_GG + 10} beat={beat} width={1400} />
      <Squash x={620 + gF.dx} y={PLACE_GG + gF.dy} amount={gF.squash}>
        <Fifi
          x={620 + gF.dx}
          y={PLACE_GG + gF.dy}
          scale={0.7}
          front
          t={tc}
          viseme={visemeAt(words, 'fifi', t, mouths)}
          mood={at(lt, 13.0, 16.5) ? 'drama' : 'proud'}
          oneLeg
          gesture={gest(at(lt, 0.5, 4.0) || at(lt, 13.0, 16.5), 'wave')}
          look={1}
          autoBlink
        />
      </Squash>
      <TinyTwig x={700} y={PLACE_GG} s={1.05} />
      <Squash x={1260 + gC.dx} y={PLACE_GG + gC.dy} amount={gC.squash}>
        <CocoFront
          x={1260 + gC.dx}
          y={PLACE_GG + gC.dy}
          scale={0.62}
          t={tc}
          viseme={visemeAt(words, 'coco', t, mouths)}
          mood={lt >= 16.5 ? 'shy' : 'happy'}
          gesture={gest(at(lt, 4.0, 7.5) || lt >= 16.5, 'thumbsUp')}
          look={-1}
          autoBlink
        />
      </Squash>
      <EggNest x={1485} y={PLACE_GG} s={1.1} />
    </PlaceStage>
  );
};

// 8. VERSE 4B (202..224s): Cave Echo Stage — Jaya Swim Queen & Hugo Mossy-Rock Surprise!
const Verse4bSc: React.FC<P> = ({t, lt, tc, beat}) => {
  const rockMode = lt < 7.5;
  const gJ = danceGroove(beat, 0, 'hyper');
  const gH = danceGroove(beat, 0.5, 'jump');
  const popUp = !rockMode && lt < 8.4 ? jump(lt, {t0: 7.5, dur: 0.75, from: [1280, PLACE_GG], to: [1280, PLACE_GG], h: 170}) : null;
  const cam = shotAt([
    {from: 0, cx: 950, cy: PLACE_GG - 220, z: 1.25},
    {from: 0.4, cx: 620, cy: PLACE_GG - 145, z: 2.6, push: 0.05},
    {from: 3.8, cx: 1280, cy: PLACE_GG - 135, z: 2.5, push: 0.06},
    {from: 7.5, cx: 1280, cy: PLACE_GG - 165, z: 2.35, push: 0.07},
    {from: 10.2, cx: 620, cy: PLACE_GG - 170, z: 2.1},
    {from: 12.8, cx: 620, cy: PLACE_GG - 145, z: 2.7, push: 0.05},
    {from: 16.3, cx: 1280, cy: PLACE_GG - 150, z: 2.45, push: 0.05},
    {from: 20.0, cx: 950, cy: PLACE_GG - 220, z: 1.35, push: 0.08},
  ], lt);
  return (
    <PlaceStage place="cave" t={t} cam={cam} shake={at(lt, 7.45, 7.9) ? Math.sin(t * 95) * 10 : 0}>
      <StageLights cx={950} y={210} beat={beat} span={1600} />
      <RimGlow x={620} y={PLACE_GG - 160} r={260} color="rgba(255,228,150,0.32)" />
      <RimGlow x={1280} y={PLACE_GG - 170} r={290} color="rgba(160,220,255,0.34)" />
      <EqualizerFloor cx={950} y={PLACE_GG + 10} beat={beat} width={1400} />
      <Squash x={620 + gJ.dx} y={PLACE_GG + gJ.dy} amount={gJ.squash}>
        <JayaFront
          x={620 + gJ.dx}
          y={PLACE_GG + gJ.dy}
          scale={0.64}
          t={tc}
          viseme={visemeAt(words, 'jaya', t, mouths)}
          mood="cool"
          gesture={gest(at(lt, 0.5, 4.0) || at(lt, 13.0, 16.2), 'point')}
          look={1}
          autoBlink
        />
      </Squash>
      {rockMode ? (
        <Hugo x={1280} y={PLACE_GG} scale={0.76} rock moss t={tc} mood="shock" mouth={lt >= 4.0 ? 0.5 : 0} look={-1} autoBlink />
      ) : (
        <Squash x={1280 + gH.dx} y={(popUp ? popUp.y : PLACE_GG + gH.dy)} amount={popUp ? popUp.squash : gH.squash}>
          <HugoFront
            x={1280 + gH.dx}
            y={popUp ? popUp.y : PLACE_GG + gH.dy}
            scale={0.74}
            t={tc}
            viseme={visemeAt(words, 'hugo', t, mouths)}
            mood={lt < 9.5 ? 'shock' : 'happy'}
            gesture={gest(lt >= 16.5, 'thumbsUp') ?? gest(lt >= 8.0, 'wave')}
            look={-1}
            autoBlink
          />
        </Squash>
      )}
      <MusicNotes x={1280} y={PLACE_GG - 280} t={t} />
    </PlaceStage>
  );
};

// 9. GRAND FINALE (224..285s): D-Major Key Change! All 11 Friends spaced 260-300px on wide stage!
const FinaleSc: React.FC<P> = ({t, lt, tc, beat}) => {
  const bigDance = at(lt, 16.0, 30.0) || at(lt, 44.5, 53.5);
  const punch = lt >= 53.5;
  const waveG = (i: number) => ((Math.floor(beat) + i) % 2 === 0 ? 'wave' : 'thumbsUp');
  const cam = shotAt([
    {from: 0, cx: 740, cy: PLACE_GG - 190, z: 1.65, push: 0.06},
    {from: 4.3, cx: -300, cy: PLACE_GG - 140, z: 2.65, push: 0.05},
    {from: 8.3, cx: 2160, cy: PLACE_GG - 150, z: 2.4, push: 0.06},
    {from: 12.3, cx: 1600, cy: PLACE_GG - 150, z: 2.6, push: 0.05},
    {from: 15.8, cx: 140, cy: PLACE_GG - 220, z: 1.25},
    {from: 18.5, cx: 640, cy: PLACE_GG - 220, z: 1.25},
    {from: 21.0, cx: 1220, cy: PLACE_GG - 220, z: 1.25},
    {from: 23.5, cx: 1880, cy: PLACE_GG - 220, z: 1.25},
    {from: 26.5, cx: 960, cy: PLACE_GG - 240, z: 0.92, push: 0.05},
    {from: 29.8, cx: -40, cy: PLACE_GG - 190, z: 2.35, push: 0.05},
    {from: 33.3, cx: 1860, cy: PLACE_GG - 150, z: 2.6, push: 0.05},
    {from: 36.8, cx: 1040, cy: PLACE_GG - 190, z: 2.3, push: 0.05},
    {from: 40.8, cx: 740, cy: PLACE_GG - 150, z: 2.6, push: 0.05},
    {from: 44.3, cx: 740, cy: PLACE_GG - 240, z: 1.1, push: 0.06},
    {from: 47.5, cx: 1600, cy: PLACE_GG - 230, z: 1.18, push: 0.06},
    {from: 50.5, cx: 960, cy: PLACE_GG - 250, z: 0.88, push: 0.05},
    {from: 53.3, cx: 2460, cy: PLACE_GG - 135, z: 2.85, push: 0.05},
    {from: 57.5, cx: 1080, cy: PLACE_GG - 250, z: 0.95},
  ], lt);

  const xs = [-300, -40, 220, 480, 740, 1040, 1340, 1600, 1860, 2160, 2460];
  const g = xs.map((_, i) => danceGroove(beat, i * 0.35, i === 10 && !punch ? 'slow' : bigDance ? 'jump' : 'bounce'));

  return (
    <PlaceStage place="christmas" mood="party" t={t} weather="fireflies" cam={cam}>
      <StageLights cx={1080} y={190} beat={beat} span={2900} />
      <EqualizerFloor cx={1080} y={PLACE_GG + 10} beat={beat} width={2800} bars={32} />
      <PhoneFollowers x={-480} y={PLACE_GG} count={4} s={1.15} t={t} />

      <Squash x={xs[0] + g[0].dx} y={PLACE_GG + g[0].dy} amount={g[0].squash}>
        <PipFront x={xs[0] + g[0].dx} y={PLACE_GG + g[0].dy} scale={0.56} t={tc} flap={0.9} tilt={g[0].tilt} viseme={visemeAt(words, 'pip', t, mouths)} brow="happy" gesture={gest(!punch, waveG(0))} autoBlink />
      </Squash>
      <Squash x={xs[1] + g[1].dx} y={PLACE_GG + g[1].dy} amount={g[1].squash}>
        <Fifi x={xs[1] + g[1].dx} y={PLACE_GG + g[1].dy} scale={0.68} front t={tc} viseme={visemeAt(words, 'fifi', t, mouths)} mood="proud" oneLeg={bigDance} gesture={gest(!punch, waveG(1))} autoBlink />
      </Squash>
      <Squash x={xs[2] + g[2].dx} y={PLACE_GG + g[2].dy} amount={g[2].squash}>
        <MangoFront x={xs[2] + g[2].dx} y={PLACE_GG + g[2].dy} scale={0.6} t={tc} tilt={g[2].tilt} brow="happy" gesture={gest(!punch, waveG(2))} autoBlink />
      </Squash>
      <Squash x={xs[3] + g[3].dx} y={PLACE_GG + g[3].dy} amount={g[3].squash}>
        <ZipFront x={xs[3] + g[3].dx} y={PLACE_GG + g[3].dy} scale={0.58} t={tc} tilt={g[3].tilt} brow="happy" gesture={gest(!punch, waveG(3))} autoBlink />
      </Squash>
      <Squash x={xs[4] + g[4].dx} y={PLACE_GG + g[4].dy} amount={g[4].squash}>
        <TurtelFront x={xs[4] + g[4].dx} y={PLACE_GG + g[4].dy} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="happy" gesture={gest(!punch, waveG(4))} autoBlink />
      </Squash>
      <Squash x={xs[5] + g[5].dx} y={PLACE_GG + g[5].dy} amount={g[5].squash}>
        <EllieFront x={xs[5] + g[5].dx} y={PLACE_GG + g[5].dy} scale={0.54} t={tc} earFlap={0.7} tilt={g[5].tilt * 0.4} viseme={visemeAt(words, 'ellie', t, mouths)} brow="happy" gesture={gest(!punch, waveG(5))} autoBlink />
      </Squash>
      <Squash x={xs[6] + g[6].dx} y={PLACE_GG + g[6].dy} amount={g[6].squash}>
        <LeoFront x={xs[6] + g[6].dx} y={PLACE_GG + g[6].dy} scale={0.6} t={tc} tilt={g[6].tilt} brow="happy" gesture={gest(!punch, waveG(6))} look={-1} autoBlink />
      </Squash>
      <Squash x={xs[7] + g[7].dx} y={PLACE_GG + g[7].dy} amount={g[7].squash}>
        <JayaFront x={xs[7] + g[7].dx} y={PLACE_GG + g[7].dy} scale={0.6} t={tc} viseme={visemeAt(words, 'jaya', t, mouths)} mood="cool" gesture={gest(!punch, waveG(7))} look={-1} autoBlink />
      </Squash>
      <Squash x={xs[8] + g[8].dx} y={PLACE_GG + g[8].dy} amount={g[8].squash}>
        <CocoFront x={xs[8] + g[8].dx} y={PLACE_GG + g[8].dy} scale={0.58} t={tc} viseme={visemeAt(words, 'coco', t, mouths)} mood="happy" gesture={gest(!punch, waveG(8))} look={-1} autoBlink />
      </Squash>
      <Squash x={xs[9] + g[9].dx} y={PLACE_GG + g[9].dy} amount={g[9].squash}>
        <HugoFront x={xs[9] + g[9].dx} y={PLACE_GG + g[9].dy} scale={0.72} t={tc} viseme={visemeAt(words, 'hugo', t, mouths)} mood="happy" gesture={gest(!punch, waveG(9))} look={-1} autoBlink />
      </Squash>
      <Squash x={xs[10] + g[10].dx} y={PLACE_GG + g[10].dy} amount={g[10].squash}>
        <SnoozeFront
          x={xs[10] + g[10].dx}
          y={PLACE_GG + g[10].dy}
          scale={0.62}
          t={tc}
          viseme={visemeAt(words, 'snooze', t, mouths)}
          awake={punch ? 1 : 0}
          brow={punch ? 'up' : 'happy'}
          gesture={gest(punch, 'shrug')}
          look={-1}
          autoBlink
        />
      </Squash>
      <ConfettiPop t={t} count={44} />
    </PlaceStage>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Jungle Secret Santa 🎁" />;

const SCENES: Record<string, React.FC<P>> = {
  cold: ColdSc,
  intro: IntroScene,
  chorus1: Chorus1Sc,
  verse1: Verse1Sc,
  verse2: Verse2Sc,
  chorus2: Chorus2Sc,
  verse3: Verse3Sc,
  verse4a: Verse4aSc,
  verse4b: Verse4bSc,
  finale: FinaleSc,
  end: EndScene,
};

export const SongEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const beat = tc * 2; // 120 BPM on twos
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 && sc.id !== 'end' && sc.id !== 'intro' ? iv(lt, [0, 0.2], [0.3, 0]) : 0;
  const wipe = sc.start > 15 && sc.id !== 'end' && lt < 0.42;
  const fade = Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));

  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Audio src={staticFile('song/mix.wav')} />
      <Scene t={t} lt={lt} tc={tc} pf={pf} beat={beat} />
      {sc.id === 'cold' && lt < 2.6 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, 0.05, 0.35)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: 58, color: '#FBF7EE'}}>
            ALL 11 FRIENDS, ONE SONG! 🎵
          </span>
        </div>
      )}
      {sc.id === 'finale' && lt >= 53.4 && lt < 58.2 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, 53.4, 0.35)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 28px', fontFamily: F, fontWeight: 800, fontSize: 52, color: C.charcoal}}>
            DID THE SONG START YET?! 🦥😂
          </span>
        </div>
      )}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      {wipe && (sc.id === 'verse2' || sc.id === 'verse4b' ? <PageFlip k={lt / 0.42} /> : <PaperTearWipe progress={lt / 0.42} />)}
      <PaperTexture opacity={0.28} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const SongEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 2.0;
  const beat = 4.0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <PlaceStage place="christmas" mood="party" t={t} weather="fireflies" cam={{cx: 950, cy: PLACE_GG - 245, z: 1.24}}>
        <StageLights cx={960} y={210} beat={beat} span={1800} />
        <EqualizerFloor cx={960} y={PLACE_GG + 10} beat={beat} width={1600} />
        <Boombox x={270} y={PLACE_GG} beat={beat} s={1.15} />
        <TurtelFront x={560} y={PLACE_GG} scale={0.72} t={t} viseme="open" brow="happy" gesture="wave" look={1} />
        <ZipFront x={910} y={PLACE_GG - 28} scale={0.72} t={t} tilt={-5} viseme="open" brow="happy" gesture="thumbsUp" />
        <MangoFront x={1245} y={PLACE_GG} scale={0.72} t={t} tilt={5} viseme="open" brow="happy" gesture="wave" look={-1} />
        <LeoFront x={1545} y={PLACE_GG} scale={0.68} t={t} viseme="open" brow="happy" gesture="thumbsUp" look={-1} />
        <MusicNotes x={920} y={PLACE_GG - 340} t={t} s={1.3} />
        <ConfettiPop t={t} count={36} />
      </PlaceStage>
      <div style={{position: 'absolute', left: 55, top: 40}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 104, padding: '6px 38px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>
          ALL 11 FRIENDS! 🎵
        </span>
      </div>
      <div style={{position: 'absolute', right: 60, bottom: 32}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '6px 30px', transform: 'rotate(2deg)'}}>
          JUNGLE DANCE SONG 🔥
        </span>
      </div>
      <PaperTexture opacity={0.28} />
      <Finish />
    </AbsoluteFill>
  );
};
