// Fri 11 Dec Short (1080x1920, 38 s): "Snooze's Gold-Medal Event". Related main video: The Jungle Olympics.
// Vertical: Snooze rolls off his branch into the swimming race... and wins. Real fact: sloths swim about 3x faster than they move on land.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Jaya} from '../cast/Jaya';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, TurtelFront, visemeAt} from '../upgrade';
import {jump} from '../kit/motion';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {GG} from '../ants/AntEpisode';
import {RiverPlace, WaterFront, RW} from '../twoday/TwoDay';
import {Medal, setBoil} from '../olympics/OlympicsEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
const gest = (on: boolean, g: any) => (on ? g : undefined);
const FIN = 1500;

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: 800, cy: 640, z: 2.6, push: 0.04}, {from: 4.0, cx: 520, cy: 800, z: 3.0}, {from: 6.0, cx: 800, cy: 760, z: 1.8}, {from: 7.0, cx: 820, cy: 900, z: 2.6},
    {from: 9.0, cx: 950, cy: 880, z: 2.2, dx: 250}, {from: 11.8, cx: 1150, cy: 860, z: 2.8}, {from: 15.8, cx: 560, cy: 800, z: 2.6, push: 0.04}, {from: 20.6, cx: 1250, cy: 880, z: 2.4, dx: 200},
    {from: 22.6, cx: 560, cy: 820, z: 3.0, push: 0.05}, {from: 24.6, cx: FIN, cy: 860, z: 2.6, push: 0.04}, {from: 26.8, cx: 400, cy: 800, z: 2.8}, {from: 29.6, cx: FIN + 40, cy: 860, z: 3.2, push: 0.06}, {from: 35.6, cx: 1380, cy: 780, z: 1.8},
  ], lt);
  const fall = jump(lt, {t0: 6.2, dur: 0.8, from: [820, 560], to: [820, RW + 20], h: -20});
  const sx = lt < 7.0 ? 820 : lerp(820, FIN + 60, (lt - 8.0) / 16);
  const jx = lt < 7 ? 900 : lerp(900, FIN - 60, (lt - 7.0) / 20);
  const won = lt > 24.2;
  return (
    <RiverPlace t={t} cam={cam} vw={W} vh={H} front={<>
      <WaterFront x0={600} x1={1640} t={t} />
      {at(lt, 7.0, 8.0) && <Puff x={820} y={RW} k={(lt - 7.0) / 1.0} color="#9CC3D5" r={40} />}
      {lt > 8 && !won && <Speed x={sx - 40} y={RW - 20} dir={1} s={0.9} />}
    </>}>
      <Svg><g><path d="M 640 560 L 960 548" stroke="#6A4A30" strokeWidth={18} /><rect x={940} y={500} width={50} height={500} fill="#6A4A30" /><circle cx={960} cy={460} r={120} fill="#4E8A60" /></g><rect x={FIN} y={RW - 120} width={10} height={140} fill={C.brick} /></Svg>
      <Jaya x={jx} y={RW + 30} scale={0.55} t={tc} swim={0.55} mood={lt > 11 ? 'shock' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      {lt < 6.2 && <Snooze x={820} y={560} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} />}
      {at(lt, 6.2, 7.0) && <Snooze x={fall.x} y={fall.y} scale={0.5} t={tc} awake={0.3} />}
      {lt >= 7.0 && <Snooze x={sx} y={RW + 16} scale={0.55} t={tc} mouth={mouthOf('snooze', t, pf)} awake={lt > 29 ? 0.5 : 0} />}
      {lt < 8 && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={900 + k * 60} y={500 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
      <Zip x={520} y={GG} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 20 ? 'up' : 'happy'} shock={at(lt, 22.4, 24.6) ? 1 : 0} gesture={gest(at(lt, 4.2, 6), 'point') ?? gest(at(lt, 22.8, 24.6), 'point')} autoBlink />
      <Pip x={600} y={GG - 250 + Math.sin(t * 4) * 8} scale={0.46} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 16, 19.6), 'point')} autoBlink />
      <TurtelFront x={360} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" autoBlink />
      {at(lt, 24.2, 25.4) && <Bang x={FIN} y={RW - 300} k={(lt - 24.2) / 1.2} text="GOLD!" />}
      {won && <Medal x={FIN + 110} y={RW - 40} s={1} />}
    </RiverPlace>
  );
};

export const OlyShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  const stamp = iv(t, [16.4, 20.4], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 3.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 200, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: C.charcoal}}>The sloth swimming race 🦥🏅</span>
        </div>
      )}
      {stamp > 0 && stamp < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', transform: `rotate(-6deg) scale(${0.7 + 0.3 * Math.min(1, stamp * 6)})`}}><span style={{display: 'inline-block', border: '6px solid #3F7D5A', color: '#3F7D5A', background: 'rgba(251,247,238,0.92)', borderRadius: 14, padding: '6px 20px', fontFamily: F, fontWeight: 800, fontSize: 56}}>✔ TRUE FACT</span></div>}
      {t > 35.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 220, textAlign: 'center', transform: `scale(${pop(t, 35.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Tag your sleepy champion 😴🏅</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Snooze swimming with a gold medal, words in the middle band.
export const OlyShortThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <RiverPlace t={t} cam={{cx: 1000, cy: 820, z: 3.2}} vw={W} vh={H} front={<><WaterFront x0={600} x1={1640} t={t} /><Speed x={960} y={RW - 20} dir={1} s={1} /></>}>
        <Snooze x={1000} y={RW + 16} scale={0.6} t={t} />
        <Medal x={950} y={RW + 10} s={1.3} />
      </RiverPlace>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 116, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>SLOTH WINS<br />GOLD?!</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
