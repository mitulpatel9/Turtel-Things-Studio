// Official Channel Song Vertical Short (1080x1920, 40s): "11 Jungle Friends, ONE Beat! 🎵".
// Beat-synced 120 BPM dance cuts showcase all 11 jungle animals + iconic best-works props + Kokoro/Rhubarb lip-sync.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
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
import {PaperTearWipe} from '../kit/Transitions';
import {Squash, jump} from '../kit/motion';
import {
  Boombox,
  ConfettiPop,
  EggNest,
  EqualizerFloor,
  FeastMango,
  GoldMedal,
  MusicNotes,
  PhoneFollowers,
  StageLights,
  TinyTwig,
  danceGroove,
  setSongBoil,
} from '../song/SongProps';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const mouths = (tl as any).mouths as any[];
const at = (t: number, a: number, b: number) => t >= a && t < b;
const gest = (on: boolean, g: any) => (on ? g : undefined);

const Scene: React.FC<{t: number; tc: number; beat: number}> = ({t, tc, beat}) => {
  const act2 = t >= 15.3;
  const drift = handheld(t, 0.45);
  const rockMode = t < 24.9;
  const bFly = at(t, 12.8, 15.3);

  const cam = shotAt([
    {from: 0, cx: 470, cy: PLACE_GG - 140, z: 1.38, push: 0.05},       // 1. Wide hype trio + Zip intro
    {from: 2.3, cx: 240, cy: PLACE_GG - 110, z: 2.65, push: 0.05},     // 2. CU Turtel groove
    {from: 4.4, cx: 580, cy: PLACE_GG - 115, z: 2.65, push: 0.06},     // 3. CU Zip Gerald speed dance
    {from: 6.5, cx: 920, cy: PLACE_GG - 115, z: 2.6, push: 0.05},      // 4. CU Mango moonwalk
    {from: 8.6, cx: 1290, cy: PLACE_GG - 115, z: 2.45, push: 0.05},    // 5. CU Pip 3 followers
    {from: 10.7, cx: 1640, cy: PLACE_GG - 145, z: 2.25, push: 0.06},   // 6. CU Ellie bass drop stomp
    {from: 12.8, cx: 2040, cy: PLACE_GG - 135, z: 2.35, push: 0.05},   // 7. CU Leo + Butterfly!
    {from: 15.3, cx: 320, cy: PLACE_GG - 110, z: 2.65, push: 0.04},    // 8. CU Snooze gold medal slow-mo
    {from: 19.0, cx: 680, cy: PLACE_GG - 145, z: 2.35, push: 0.05},    // 9. CU Fifi one-leg twig
    {from: 20.9, cx: 1040, cy: PLACE_GG - 120, z: 2.45, push: 0.05},   // 10. CU Coco storm croc
    {from: 22.8, cx: 1380, cy: PLACE_GG - 120, z: 2.55, push: 0.05},   // 11. CU Jaya splash leap
    {from: 24.8, cx: 1740, cy: PLACE_GG - 130, z: 2.35, push: 0.07},   // 12. CU Hugo rock pop!
    {from: 27.6, cx: 1000, cy: PLACE_GG - 160, z: 1.4, push: 0.05},    // 13. Med trio Fifi + Coco + Jaya
    {from: 29.4, cx: 1920, cy: PLACE_GG - 160, z: 1.45, push: 0.06},   // 14. Med Hugo + Turtel + Zip drop!
    {from: 32.2, cx: 2100, cy: PLACE_GG - 115, z: 2.6, push: 0.05},    // 15. CU Turtel dance every day
    {from: 35.0, cx: 2250, cy: PLACE_GG - 155, z: 1.58, push: 0.06},   // 16. Med Turtel + Zip finale party
    {from: 37.6, cx: 320, cy: PLACE_GG - 115, z: 2.65, push: 0.05},    // 17. CU Snooze button punchline!
  ], t);

  const stompShake = at(t, 10.8, 12.7) || at(t, 24.8, 25.3) ? Math.sin(t * 95) * 9 : 0;

  if (!act2) {
    const g1 = danceGroove(beat, 0, 'bounce');
    const g2 = danceGroove(beat, 0.5, 'hyper');
    const g3 = danceGroove(beat, 1.0, 'sway');
    const g4 = danceGroove(beat, 1.5, 'bounce');
    const g5 = danceGroove(beat, 2.0, 'jump');
    const g6 = danceGroove(beat, 2.5, bFly ? 'hyper' : 'bounce');
    return (
      <PlaceStage
        place="jungle"
        mood="party"
        t={t}
        vw={W}
        vh={H}
        shake={stompShake}
        rot={drift.rot * 0.45}
        cam={{cx: cam.cx + drift.dx * 0.45, cy: cam.cy + drift.dy * 0.45, z: cam.z}}
      >
        <StageLights cx={1050} y={140} beat={beat} span={2200} />
        <EqualizerFloor cx={1050} y={PLACE_GG + 10} beat={beat} width={2100} bars={26} />
        <Boombox x={410} y={PLACE_GG} beat={beat} s={0.95} />
        <Squash x={240 + g1.dx} y={PLACE_GG + g1.dy} amount={g1.squash}>
          <TurtelFront x={240 + g1.dx} y={PLACE_GG + g1.dy} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="happy" gesture="wave" autoBlink />
        </Squash>
        <Squash x={580 + g2.dx} y={PLACE_GG + g2.dy} amount={g2.squash}>
          <ZipFront x={580 + g2.dx} y={PLACE_GG + g2.dy} scale={0.6} t={tc} tilt={g2.tilt} viseme={visemeAt(words, 'zip', t, mouths)} brow={at(t, 4.5, 6.4) ? 'angry' : 'happy'} gesture={gest(at(t, 4.5, 6.4), 'shrug') ?? 'thumbsUp'} autoBlink />
        </Squash>
        <FeastMango x={755} y={PLACE_GG} s={0.95} t={t} />
        <Squash x={920 + g3.dx} y={PLACE_GG + g3.dy} amount={g3.squash}>
          <MangoFront x={920 + g3.dx} y={PLACE_GG + g3.dy} scale={0.62} t={tc} tilt={g3.tilt} viseme={visemeAt(words, 'mango', t, mouths)} laugh={at(t, 6.6, 8.6)} brow="happy" gesture="shrug" autoBlink />
        </Squash>
        <Squash x={1260 + g4.dx} y={PLACE_GG + g4.dy} amount={g4.squash}>
          <PipFront x={1260 + g4.dx} y={PLACE_GG + g4.dy} scale={0.56} t={tc} flap={0.9} tilt={g4.tilt} viseme={visemeAt(words, 'pip', t, mouths)} brow="happy" gesture="point" autoBlink />
        </Squash>
        <PhoneFollowers x={1415} y={PLACE_GG} count={3} s={0.95} t={t} />
        <Squash x={1640 + g5.dx} y={PLACE_GG + g5.dy} amount={g5.squash}>
          <EllieFront x={1640 + g5.dx} y={PLACE_GG + g5.dy} scale={0.52} t={tc} earFlap={0.65} tilt={g5.tilt * 0.4} viseme={visemeAt(words, 'ellie', t, mouths)} brow="happy" gesture="thumbsUp" autoBlink />
        </Squash>
        <Squash x={2020 + g6.dx} y={PLACE_GG + g6.dy} amount={g6.squash}>
          <LeoFront x={2020 + g6.dx} y={PLACE_GG + g6.dy} scale={0.6} t={tc} tilt={g6.tilt} viseme={visemeAt(words, 'leo', t, mouths)} shock={bFly ? 1 : 0} brow={bFly ? 'worried' : 'happy'} gesture={bFly ? 'coverEyes' : 'wave'} autoBlink />
        </Squash>
        <Butterfly x={2130 + Math.sin(t * 4) * 35} y={PLACE_GG - 265 + Math.cos(t * 5) * 28} scale={0.9} flap={0.5 + 0.5 * Math.sin(t * 14)} />
        <MusicNotes x={580} y={PLACE_GG - 290} t={t} />
      </PlaceStage>
    );
  }

  const punch = t >= 37.6;
  const gS = danceGroove(beat, 0, 'slow');
  const gF = danceGroove(beat, 0.3, 'bounce');
  const gC = danceGroove(beat, 0.7, 'sway');
  const gJ = danceGroove(beat, 1.1, 'hyper');
  const gH = danceGroove(beat, 1.5, 'jump');
  const gT = danceGroove(beat, 0, 'jump');
  const gZ = danceGroove(beat, 0.5, 'hyper');
  const popH = !rockMode && t < 25.7 ? jump(t, {t0: 24.9, dur: 0.75, from: [1740, PLACE_GG], to: [1740, PLACE_GG], h: 160}) : null;

  return (
    <PlaceStage
      place="christmas"
      mood="party"
      t={t}
      weather="fireflies"
      vw={W}
      vh={H}
      shake={stompShake}
      rot={drift.rot * 0.45}
      cam={{cx: cam.cx + drift.dx * 0.45, cy: cam.cy + drift.dy * 0.45, z: cam.z}}
    >
      <StageLights cx={1250} y={140} beat={beat} span={2400} />
      <EqualizerFloor cx={1250} y={PLACE_GG + 10} beat={beat} width={2300} bars={28} />
      <Squash x={320 + gS.dx} y={PLACE_GG + gS.dy} amount={gS.squash}>
        <SnoozeFront
          x={320 + gS.dx}
          y={PLACE_GG + gS.dy}
          scale={0.62}
          t={tc}
          tilt={gS.tilt}
          viseme={visemeAt(words, 'snooze', t, mouths)}
          awake={punch ? 1 : 0}
          brow={punch ? 'up' : 'happy'}
          gesture={punch ? 'shrug' : 'wave'}
          autoBlink
        />
      </Squash>
      <GoldMedal x={320 + gS.dx} y={PLACE_GG + gS.dy - 65} s={0.85} t={t} />
      <Squash x={660 + gF.dx} y={PLACE_GG + gF.dy} amount={gF.squash}>
        <Fifi x={660 + gF.dx} y={PLACE_GG + gF.dy} scale={0.66} front t={tc} viseme={visemeAt(words, 'fifi', t, mouths)} mood="proud" oneLeg gesture="wave" autoBlink />
      </Squash>
      <TinyTwig x={735} y={PLACE_GG} s={0.95} />
      <Squash x={1000 + gC.dx} y={PLACE_GG + gC.dy} amount={gC.squash}>
        <CocoFront x={1000 + gC.dx} y={PLACE_GG + gC.dy} scale={0.58} t={tc} viseme={visemeAt(words, 'coco', t, mouths)} mood="happy" gesture="thumbsUp" autoBlink />
      </Squash>
      <EggNest x={1150} y={PLACE_GG} s={0.9} />
      <Squash x={1380 + gJ.dx} y={PLACE_GG + gJ.dy} amount={gJ.squash}>
        <JayaFront x={1380 + gJ.dx} y={PLACE_GG + gJ.dy} scale={0.6} t={tc} viseme={visemeAt(words, 'jaya', t, mouths)} mood="cool" gesture="point" autoBlink />
      </Squash>
      {rockMode ? (
        <Hugo x={1740} y={PLACE_GG} scale={0.72} rock moss t={tc} mood="shock" autoBlink />
      ) : (
        <Squash x={1740 + gH.dx} y={popH ? popH.y : PLACE_GG + gH.dy} amount={popH ? popH.squash : gH.squash}>
          <HugoFront x={1740 + gH.dx} y={popH ? popH.y : PLACE_GG + gH.dy} scale={0.7} t={tc} viseme={visemeAt(words, 'hugo', t, mouths)} mood="happy" gesture="thumbsUp" autoBlink />
        </Squash>
      )}
      <Squash x={2100 + gT.dx} y={PLACE_GG + gT.dy} amount={gT.squash}>
        <TurtelFront x={2100 + gT.dx} y={PLACE_GG + gT.dy} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t, mouths)} brow="happy" gesture="wave" autoBlink />
      </Squash>
      <Squash x={2420 + gZ.dx} y={PLACE_GG + gZ.dy} amount={gZ.squash}>
        <ZipFront x={2420 + gZ.dx} y={PLACE_GG + gZ.dy} scale={0.6} t={tc} tilt={gZ.tilt} brow="happy" gesture="thumbsUp" look={-1} autoBlink />
      </Squash>
      {t >= 27.6 && <ConfettiPop t={t} w={W} h={H} count={32} />}
      <MusicNotes x={2100} y={PLACE_GG - 280} t={t} />
    </PlaceStage>
  );
};

export const SongShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setSongBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const beat = tc * 2;
  const wipe = t >= 15.3 && t < 15.72;
  const fade = Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [tl.duration - 0.5, tl.duration], [0, 1]));

  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Audio src={staticFile('songshort/mix.wav')} />
      <Scene t={t} tc={tc} beat={beat} />
      {t < 2.6 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 120, textAlign: 'center', transform: `scale(${pop(t, 0.05, 0.3)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 54, padding: '10px 26px'}}>
            ALL 11 FRIENDS, 1 SONG! 🎵
          </span>
        </div>
      )}
      {t >= 37.6 && t < 40.6 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 120, textAlign: 'center', transform: `scale(${pop(t, 37.6, 0.3)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 50, padding: '10px 24px'}}>
            WAIT… DID WE START?! 🦥
          </span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1480} />
      {wipe && <PaperTearWipe progress={(t - 15.3) / 0.42} />}
      <PaperTexture opacity={0.28} />
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const SongShortThumb: React.FC = () => {
  setSongBoil(0);
  const t = 2.0;
  const beat = 4.0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <PlaceStage place="jungle" mood="party" t={t} vw={W} vh={H} weather="fireflies" cam={{cx: 530, cy: PLACE_GG - 260, z: 1.42}}>
        <StageLights cx={540} y={140} beat={beat} span={1200} />
        <Boombox x={275} y={PLACE_GG} beat={beat} s={0.92} />
        <TurtelFront x={460} y={PLACE_GG} scale={0.72} t={t} viseme="open" brow="happy" gesture="wave" look={1} />
        <ZipFront x={745} y={PLACE_GG - 25} scale={0.72} t={t} tilt={-6} viseme="open" brow="happy" gesture="thumbsUp" look={-1} />
        <MusicNotes x={560} y={PLACE_GG - 340} t={t} s={1.25} />
        <ConfettiPop t={t} w={W} h={H} count={28} />
      </PlaceStage>
      <div style={{position: 'absolute', left: 60, right: 120, top: 340, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 92, padding: '10px 30px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>
          11 FRIENDS 🎵
        </span>
      </div>
      <div style={{position: 'absolute', left: 80, right: 120, top: 490, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '8px 26px', transform: 'rotate(2deg)'}}>
          ONE BEAT! ⚡
        </span>
      </div>
      <PaperTexture opacity={0.28} />
      <Finish />
    </AbsoluteFill>
  );
};
