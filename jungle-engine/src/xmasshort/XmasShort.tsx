// Sun 20 Dec Vertical Short (1080x1920, 38 s): "Zip Decorates in 3 Seconds".
// Related Main Video: "Decorating the Jungle Christmas Tree".
// Uses Kokoro + Rhubarb lip-sync (visemeAt(..., mouths) + makeTalk(..., mouths)), FrontCast, PlaceStage('christmas'), Snow, handheld, comedy holds.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt, handheld} from '../upgrade';
import {ZipFront, PipFront, SnoozeFront} from '../cast/FrontCast';
import {PlaceStage, PLACE_GG} from '../places';
import {Squash, jump, hops, wobble, earLagFrom, Trail} from '../kit/motion';
import {XmasTree, Svg, setXmasBoil} from '../xmas/XmasProps';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const mouths = (tl as any).mouths as any[];
const {mouthOf} = makeTalk(words, mouths);

const at = (t: number, a: number, b: number) => t >= a && t < b;
const gest = (on: boolean, g: any) => (on ? g : undefined);

// Red & gold baubles stuck on Zip's ears after the tree crash
const EarBaubles: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg>
    <g transform={`translate(${x} ${y})`} filter="url(#paper0)">
      <circle cx={-34} cy={-290 + Math.sin(t * 7) * 4} r={18} fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
      <circle cx={34} cy={-292 - Math.sin(t * 7) * 4} r={18} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} />
    </g>
  </Svg>
);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  // 0..1.75 s: Zip zooms back and forth decorating at warp speed!
  const zoomFast = t < 1.75;
  const zxFast = 940 + Math.sin(t * 28) * 260;
  const zh = hops(t, {speed: 5.5, h: 65});
  const jLand = t >= 1.75 && t < 2.35 ? jump(t, {t0: 1.75, dur: 0.55, from: [zxFast, PLACE_GG], to: [690, PLACE_GG], h: 160}) : null;
  const zx = zoomFast ? zxFast : jLand ? jLand.x : 690;
  const zy = zoomFast ? PLACE_GG + zh.y : jLand ? jLand.y : PLACE_GG;
  const zSq = zoomFast ? zh.squash : jLand ? jLand.squash : 0;

  // Tree states: bare (<1.6) -> chaos (1.6..27.4) -> wobble (25.4..27.4) -> bare after crash (27.4+)
  const treeMode = t < 1.6 ? 'bare' : t < 27.4 ? 'chaos' : 'bare';
  const lean = at(t, 25.4, 27.4) ? wobble(t, 25.4, 14, 2.0) + (t - 25.4) * 5 : t >= 27.4 ? wobble(t, 27.4, 10, 1.0) : 0;
  const crashed = t >= 27.4;

  // Timer counts 00:00 -> 00:03 in the first 1.8 s
  const shake = at(t, 1.6, 1.95) || at(t, 27.2, 27.8) ? Math.sin(t * 95) * 11 : 0;
  const drift = handheld(t, 0.45);

  const cam = shotAt([
    {from: 0, cx: 950, cy: PLACE_GG - 260, z: 1.8, push: 0.06},           // wide: Zip blurring around tree
    {from: 2.0, cx: 690, cy: PLACE_GG - 140, z: 2.9, push: 0.05},         // CU Zip bragging "Already done!"
    {from: 4.5, cx: 960, cy: PLACE_GG - 340, z: 1.85},                    // Med tree chaos (toaster + watermelon!)
    {from: 6.1, cx: 450, cy: PLACE_GG - 150, z: 2.9, push: 0.04},         // CU Turtel baffled
    {from: 9.8, cx: 960, cy: PLACE_GG - 410, z: 2.4},                     // CU watermelon & toaster on tree!
    {from: 12.0, cx: 690, cy: PLACE_GG - 140, z: 3.1, push: 0.05},        // CU Zip "Speed art!"
    {from: 14.4, cx: 450, cy: PLACE_GG - 150, z: 2.9},                    // Hold on Turtel facepalm (comedy hold!)
    {from: 17.4, cx: 1280, cy: PLACE_GG - 250, z: 3.2, push: 0.05},       // CU Pip spotting loose twig
    {from: 20.6, cx: 960, cy: PLACE_GG - 220, z: 2.0},                    // Med tense wobble
    {from: 22.6, cx: 690, cy: PLACE_GG - 140, z: 3.0, push: 0.05},        // CU Zip "Nothing can stop..."
    {from: 25.0, cx: 960, cy: PLACE_GG - 260, z: 2.2},                    // Hold on creaking tree... (silence!)
    {from: 27.2, cx: 690, cy: PLACE_GG - 150, z: 2.8, push: 0.06},        // CRASH! Baubles on Zip's ears
    {from: 29.0, cx: 450, cy: PLACE_GG - 150, z: 2.9, push: 0.04},        // CU Turtel deadpan
    {from: 33.2, cx: 1520, cy: PLACE_GG - 110, z: 3.0, push: 0.05},       // CU Snooze punchline
    {from: 36.2, cx: 900, cy: PLACE_GG - 230, z: 1.65},                   // Wide ending loop
  ], t);

  return (
    <PlaceStage
      place="christmas"
      t={t}
      weather="snow"
      vw={W}
      vh={H}
      shake={shake}
      rot={drift.rot * 0.5}
      cam={{cx: cam.cx + drift.dx * 0.5, cy: cam.cy + drift.dy * 0.5, z: cam.z}}
    >
      <XmasTree x={980} y={PLACE_GG} s={1.08} lean={lean} t={tc} mode={treeMode} lightsOn={treeMode === 'chaos'} />
      {at(t, 24.8, 27.4) && <Sweat x={980} y={PLACE_GG - 460} t={t} />}

      <TurtelFront
        x={450}
        y={PLACE_GG}
        scale={0.62}
        t={tc}
        viseme={visemeAt(words, 'turtel', t, mouths)}
        brow={at(t, 6, 12) ? 'up' : t >= 14 && t < 17.5 ? 'angry' : crashed ? 'sad' : 'happy'}
        smug={crashed}
        gesture={gest(at(t, 6.2, 9.6), 'point') ?? gest(at(t, 14.0, 17.0) || at(t, 29.0, 32.5), 'facepalm')}
        look={1}
        autoBlink
      />

      {zoomFast ? (
        <>
          <Trail
            at={[t - 0.06, t - 0.12]}
            render={(tt) => (
              <Zip
                x={940 + Math.sin(tt * 28) * 260}
                y={PLACE_GG + hops(tt, {speed: 5.5, h: 65}).y}
                scale={0.6}
                flip={Math.cos(tt * 28) < 0}
                running
                t={tc}
                mouth={0}
              />
            )}
          />
          <Squash x={zx} y={zy} amount={zSq}>
            <Zip
              x={zx}
              y={zy}
              scale={0.6}
              flip={Math.cos(t * 28) < 0}
              running
              t={tc}
              earLag={earLagFrom(zh.vy)}
              mouth={mouthOf('zip', t, pf)}
              autoBlink
            />
          </Squash>
        </>
      ) : (
        <Squash x={zx} y={zy} amount={zSq}>
          <ZipFront
            x={zx}
            y={zy}
            scale={0.66}
            t={tc}
            viseme={visemeAt(words, 'zip', t, mouths)}
            shock={at(t, 27.2, 32.5) ? 1 : 0}
            brow={at(t, 27.2, 33.0) ? 'worried' : 'happy'}
            gesture={gest(at(t, 2.2, 4.4) || at(t, 22.8, 25.0), 'thumbsUp') ?? gest(at(t, 12.2, 14.4), 'shrug')}
            look={t > 28 ? -1 : 0}
            autoBlink
          />
        </Squash>
      )}

      {crashed && (
        <>
          <EarBaubles x={690} y={PLACE_GG} t={t} />
          <Stars x={690} y={PLACE_GG - 255} t={t} />
        </>
      )}

      <PipFront
        x={1280}
        y={PLACE_GG - 240 + Math.sin(t * 4) * 6}
        scale={0.48}
        t={tc}
        viseme={visemeAt(words, 'pip', t, mouths)}
        flap={at(t, 17.4, 20.4) ? 1 : 0}
        brow={at(t, 17.4, 21.0) ? 'worried' : 'up'}
        gesture={gest(at(t, 17.5, 20.2), 'point')}
        look={-1}
        autoBlink
      />

      <SnoozeFront
        x={1520}
        y={PLACE_GG}
        scale={0.58}
        t={tc}
        awake={t >= 32.5 ? 1 : 0}
        viseme={visemeAt(words, 'snooze', t, mouths)}
        brow={t >= 33 ? 'happy' : undefined}
        gesture={gest(t >= 33.4, 'shrug')}
        look={-1}
        autoBlink
      />
    </PlaceStage>
  );
};

export const XmasShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setXmasBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.25, tl.duration], [0, 1]);
  const sec = Math.min(3, Math.floor(t * 1.8) + (t > 0.2 ? 1 : 0));

  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Audio src={staticFile('xmasshort/mix.wav')} />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 3.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 210, textAlign: 'center', transform: `scale(${pop(t, 0.05, 0.35)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.12, color: '#FBF7EE'}}>
            ⏱️ 00:0{sec} TREE SPEEDRUN ⚡
          </span>
        </div>
      )}
      {t > 34.4 && t < 37.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 240, textAlign: 'center', transform: `scale(${pop(t, 34.4, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 50, color: C.charcoal}}>
            Full chaos: Jungle Christmas Tree 🎄
          </span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1470} size={62} />
      <PaperTexture opacity={0.3} />
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const XmasShortThumb: React.FC = () => {
  setXmasBoil(0);
  const t = 2.0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <PlaceStage place="christmas" t={t} weather="snow" vw={W} vh={H} cam={{cx: 790, cy: PLACE_GG - 240, z: 1.66}}>
        <XmasTree x={990} y={PLACE_GG} s={0.92} lean={5} t={t} mode="chaos" lightsOn />
        <TurtelFront x={595} y={PLACE_GG} scale={0.6} t={t} shock={1} brow="up" look={1} gesture="facepalm" />
        <ZipFront x={790} y={PLACE_GG} scale={0.62} t={t} viseme="open" brow="happy" gesture="thumbsUp" />
      </PlaceStage>
      <div style={{position: 'absolute', left: 40, right: 40, top: 190, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 82, lineHeight: 1.08, padding: '12px 32px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>
          3 SECONDS?! ⚡🎄
        </span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
