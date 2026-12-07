// Fri 18 Dec Short (1080x1920, 38 s): "POV: Your Friend Talks During the Movie". Related main video: Superhero Movie Night in the Jungle.
// Zip and Pip on a log in the dark cinema. Pip asks questions, crunches popcorn, spoils the film. Zip puts the bucket on her head.
// Then Zip starts asking questions himself... and Pip says SHHH. Ends on "Wait... who's that?", which loops back to the start.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {MangoJ} from '../training/TrainingEpisode';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt} from '../upgrade';
import {Svg, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden} from '../ants/AntEpisode';
import {Bucket, setBoil} from '../movie/MovieEpisode';
import tl from './tl.json';

const W = 1080, H = 1920, ZX = 905, PX = 1105;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);

// the dark cinema, lit from the left by the screen (colour flickers with the film)
const Glow: React.FC<{t: number}> = ({t}) => {
  const c = Math.floor(t * 1.3) % 3;
  const tint = ['255,236,170', '200,225,255', '255,205,190'][c];
  return <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: `radial-gradient(ellipse 900px 700px at ${ZX - 380 + 2500}px ${GG - 260 + 2000}px, rgba(${tint},0.10) 0%, rgba(14,20,58,0.36) 45%, rgba(14,20,58,0.7) 100%)`}} />;
};

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  // Zip faces the screen (left = flip) except when he turns to shush Pip
  const turned = at(lt, 1.6, 2.6) || at(lt, 4.6, 5.6) || at(lt, 7.4, 12.0) || at(lt, 15.4, 17.6) || at(lt, 20.8, 23.6);
  const onHead = lt >= 23.2 && lt < 31.4;
  const toHead = iv(lt, [22.8, 23.2], [0, 1]), off = iv(lt, [31.4, 31.9], [0, 1]);
  const bx = onHead || toHead > 0 ? lerp(PX + 80, PX + 18, toHead) : PX + 80;
  const by = lt < 22.8 ? GG - 55 : lt < 31.4 ? lerp(GG - 55, GG - 150, toHead) : lerp(GG - 150, GG - 520, off);
  const brot = lt < 22.8 ? 0 : lt < 31.4 ? lerp(0, 180, toHead) + Math.sin(t * 12) * 3 : lerp(180, 260, off);
  const showBucket = lt < 31.9;
  const zipAngry = at(lt, 15.4, 17.6) || at(lt, 20.8, 23.6);
  const two = {cx: 1020, cy: GG - 110, z: 3.0};
  const zc = (z = 4.4) => ({cx: ZX + 20, cy: GG - 70, z});
  const pc = (z = 4.4) => ({cx: PX + 20, cy: GG - 110, z});
  const cam = shotAt([
    {from: 0, ...pc(4.0), push: 0.05}, {from: 1.6, ...zc(), push: 0.05}, {from: 2.8, ...pc()}, {from: 4.6, ...zc(4.6), push: 0.06}, {from: 6.0, ...two}, {from: 7.4, ...zc(4.8), push: 0.07},
    {from: 8.4, ...pc()}, {from: 9.8, ...zc()}, {from: 11.6, ...pc(4.2), push: 0.05}, {from: 15.4, ...zc(5.0)}, {from: 17.6, ...two}, {from: 18.8, ...pc(4.4), push: 0.06},
    {from: 20.8, ...zc(5.2), push: 0.06}, {from: 22.6, ...two}, {from: 25.0, ...zc(4.2), push: 0.05}, {from: 28.4, ...zc(4.6)}, {from: 30.0, ...two}, {from: 31.6, ...pc(4.6), push: 0.08}, {from: 32.8, ...two}, {from: 34.0, cx: 1005, cy: GG - 150, z: 4.0, push: 0.05}, {from: 35.9, ...pc(4.2), push: 0.05},
  ], lt);
  return (
    <Garden t={t} cam={cam} vw={W} vh={H} shake={at(lt, 15.4, 15.9) || at(lt, 20.8, 21.3) || at(lt, 31.6, 32.1) ? Math.sin(t * 90) * 8 : 0}>
      {lt > 32.6 && <MangoJ x={1005} y={lerp(GG + 160, GG - 20, iv(lt, [32.6, 33.0], [0, 1]))} s={0.62} tc={tc} mouth={mouthOf('mango', t, pf)} brow="angry" gesture={lt > 33 && lt < 35.6 ? 'point' : undefined} />}
      <Svg><g><rect x={ZX - 160} y={GG - 60} width={420} height={60} rx={26} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} /><ellipse cx={ZX + 260} cy={GG - 30} rx={16} ry={29} fill="#C9A070" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
      <Zip x={ZX} y={GG - 50} scale={0.62} flip={!turned} t={tc} mouth={mouthOf('zip', t, pf)} brow={zipAngry ? 'angry' : at(lt, 7.4, 12) ? 'worried' : lt > 24 && lt < 31.4 ? 'happy' : 'up'} shock={at(lt, 15.4, 16.4) ? 1 : 0} look={turned ? 1 : -1} autoBlink />
      <Pip x={PX} y={GG - 60} scale={0.5} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 31.4 && lt < 32.9 ? 'angry' : lt >= 32.9 && lt < 35.8 ? 'worried' : at(lt, 15.4, 18.6) ? 'worried' : 'happy'} autoBlink />
      {showBucket && <Bucket x={bx} y={by} s={lt < 22.8 ? 0.7 : 0.95} rot={brot} />}
      {at(lt, 6.0, 7.6) && <Svg><text x={PX - 150} y={GG - 250} fontFamily={F} fontWeight={800} fontSize={38} fill="#FBF7EE" transform={`rotate(-8 ${PX} ${GG - 260})`}>CRUNCH!</text></Svg>}
      {onHead && lt > 24 && lt < 28 && <Svg><text x={PX + 60} y={GG - 250} fontFamily={F} fontWeight={800} fontSize={28} fill="#FBF7EE">mmf…</text></Svg>}
      <Glow t={t} />
    </Garden>
  );
};

export const MovieShort: React.FC = () => {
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
      <Scene t={t} tc={tc} pf={pf} />
      {t < 2.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 260, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 62, lineHeight: 1.15, color: '#FBF7EE'}}>POV: your friend talks during the movie 🍿</span>
        </div>
      )}
      {t > 36.0 && t < 37.8 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 300, textAlign: 'center', transform: `scale(${pop(t, 36.0, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Tag the friend who does this 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

export const MovieShortThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 1005, cy: GG - 140, z: 3.3}} vw={W} vh={H}>
        <Svg><g><rect x={ZX - 160} y={GG - 60} width={420} height={60} rx={26} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} /></g></Svg>
        <Zip x={ZX} y={GG - 50} scale={0.62} t={t} brow="angry" shock={1} look={1} />
        <Pip x={PX} y={GG - 60} scale={0.5} flip t={t} mouth={0.9} brow="happy" />
        <Bucket x={PX + 80} y={GG - 55} s={0.7} />
        <Glow t={0} />
      </Garden>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 116, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>SHHH!! 🍿</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
