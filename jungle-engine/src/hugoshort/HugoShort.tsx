// Sat 19 Dec Short (1080x1920, 38 s): "This Rock Has Eyes... Again". Related video: New Friend: Hugo the Hippo.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Mango} from '../props';
import {Hugo} from '../cast/Hugo';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, TurtelFront, visemeAt, Stars} from '../upgrade';
import {Squash, jump, earLagFrom} from '../kit/motion';
import {Svg, lerp, at} from '../sneak/SneakEpisode';
import {GG} from '../ants/AntEpisode';
import {RiverPlace, setBoil as setTwoBoil} from '../twoday/TwoDay';
import {setBoil as setHugoBoil} from '../hugo/HugoEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
let BOIL = 0;
const setBoil = (b: number) => { BOIL = b; setTwoBoil(b); setHugoBoil(b); };
const pb_ = () => `url(#paperBig${BOIL})`;

const RealRock: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pb_()}>
      <ellipse cx={0} cy={6} rx={155} ry={15} fill="rgba(40,25,10,0.2)" />
      <path d="M -150 0 Q -140 -108 -15 -122 Q 118 -130 152 0 Z" fill="#828594" />
      <ellipse cx={-40} cy={-88} rx={58} ry={20} fill="#6F9A64" opacity={0.88} />
    </g>
  </Svg>
);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  // Hugo starts as left rock (x=920), then while Zip yells at Mango (16-20s) Hugo quietly shuffles right to x=1180!
  const hx = lt < 16.0 ? 920 : lt < 18.2 ? lerp(920, 1180, (lt - 16.0) / 2.2) : 1180;
  const hWalking = at(lt, 16.0, 18.2);
  const hOpen1 = at(lt, 6.2, 13.4);
  const hOpen2 = lt >= 25.0;
  // Zip jumps onto Hugo #1 at 4.6-5.35, flies back at 9.2-9.85, jumps onto Hugo #2 at 23.5-24.25, flies back at 29.2-29.85
  const j1 = jump(lt, {t0: 4.6, dur: 0.75, from: [580, GG], to: [900, GG - 156], h: 170});
  const j2 = jump(lt, {t0: 9.2, dur: 0.65, from: [900, GG - 156], to: [580, GG], h: 240});
  const j3 = jump(lt, {t0: 23.5, dur: 0.75, from: [580, GG], to: [1170, GG - 156], h: 190});
  const j4 = jump(lt, {t0: 29.2, dur: 0.65, from: [1170, GG - 156], to: [580, GG], h: 250});
  let zx = 580, zy = GG, zSq = 0, zVy = 0;
  if (lt < 5.35) { zx = j1.x; zy = j1.y; zSq = j1.squash; zVy = j1.vy; }
  else if (lt < 9.2) { zx = 900; zy = GG - 156; }
  else if (lt < 9.85) { zx = j2.x; zy = j2.y; zSq = j2.squash; zVy = j2.vy; }
  else if (lt < 23.5) { zx = 580; zy = GG; }
  else if (lt < 24.25) { zx = j3.x; zy = j3.y; zSq = j3.squash; zVy = j3.vy; }
  else if (lt < 29.2) { zx = 1170; zy = GG - 156; }
  else if (lt < 29.85) { zx = j4.x; zy = j4.y; zSq = j4.squash; zVy = j4.vy; }
  else { zx = 580; zy = GG; }

  const cam = shotAt([
    {from: 0, cx: 740, cy: GG - 120, z: 2.6, push: 0.04},
    {from: 3.4, cx: 780, cy: GG - 150, z: 2.5, push: 0.05},
    {from: 5.4, cx: 920, cy: GG - 130, z: 3.0},
    {from: 6.4, cx: 880, cy: GG - 90, z: 3.3, push: 0.06},
    {from: 9.2, cx: 780, cy: GG - 140, z: 2.4, push: 0.06},
    {from: 13.4, cx: 1460, cy: GG - 130, z: 3.6, push: 0.05},
    {from: 17.2, cx: 580, cy: GG - 120, z: 3.6},
    {from: 20.8, cx: 940, cy: GG - 140, z: 2.2, push: 0.04},
    {from: 24.2, cx: 1150, cy: GG - 120, z: 3.2},
    {from: 25.4, cx: 1130, cy: GG - 90, z: 3.4, push: 0.06},
    {from: 29.2, cx: 880, cy: GG - 140, z: 2.2, push: 0.06},
    {from: 31.6, cx: 580, cy: GG - 120, z: 3.5},
    {from: 33.6, cx: 340, cy: GG - 120, z: 3.5, push: 0.05},
    {from: 36.2, cx: 920, cy: GG - 140, z: 2.2},
  ], lt);

  return (
    <RiverPlace t={t} cam={cam} vw={W} vh={H} shake={at(lt, 9.1, 9.6) || at(lt, 29.1, 29.6) ? Math.sin(t * 95) * 9 : 0}>
      <RealRock x={920} y={GG} s={0.78} />
      <Hugo x={hx} y={GG} scale={0.86} flip rock={!hWalking} walking={hWalking} blink={!hOpen1 && !hOpen2} mood={hOpen1 || hOpen2 ? 'shock' : 'happy'} mouth={mouthOf('hugo', t, pf)} lookY={-1} autoBlink={hWalking} />
      {lt > 32.0 && <TurtelFront x={340} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="angry" gesture="facepalm" look={1} autoBlink />}
      <Squash x={zx} y={zy} amount={zSq}>
        <Zip x={zx} y={zy} scale={0.56} t={tc} earLag={earLagFrom(zVy)} mouth={mouthOf('zip', t, pf)} brow={lt > 9 && lt < 22 ? 'angry' : lt >= 29 ? 'worried' : 'happy'} shock={at(lt, 9.1, 12.2) || at(lt, 29.1, 32.2) ? 1 : 0} look={lt > 17 && lt < 20 ? 1 : 0} autoBlink />
      </Squash>
      <Mango x={1460} y={GG} scale={0.62} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={at(lt, 13.6, 16.5) ? 'point' : undefined} autoBlink />
      {(at(lt, 9.8, 12.0) || at(lt, 29.8, 32.0)) && <Stars x={580} y={GG - 210} t={t} />}
    </RiverPlace>
  );
};

export const HugoShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Audio src={staticFile('hugoshort/mix.wav')} />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 3.0 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 260, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: '#FBF7EE'}}>THIS ROCK HAS EYES… 👀</span>
        </div>
      )}
      {t > 34.4 && t < 37.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 280, textAlign: 'center', transform: `scale(${pop(t, 34.4, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 52, color: C.charcoal}}>Full episode: New Friend Hugo 🦛</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1470} size={62} />
      <PaperTexture opacity={0.3} />
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const HugoShortThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <RiverPlace t={t} cam={{cx: 870, cy: GG - 140, z: 2.55}} vw={W} vh={H}>
        <Hugo x={920} y={GG} scale={0.92} flip rock mood="shock" mouth={0.5} lookY={-1} />
        <Zip x={885} y={GG - 180} scale={0.58} t={t} brow="worried" shock={1} lookY={1} />
      </RiverPlace>
      <div style={{position: 'absolute', left: 40, right: 40, top: 195, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 88, lineHeight: 1.08, padding: '10px 32px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>THAT'S NOT<br />A ROCK! 🦛</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
