// Fri 4 Dec Short (1080x1920, 38 s): "POV: An Elephant Trying to Be Quiet". Related main video: Ellie Tries to Sneak Past Sleeping Leo.
// Reuses the night-bridge world from ../sneak/SneakEpisode. Staged for vertical: big close-ups, ~20 shots. Loops: ends on "Shhh." like it starts.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Mango} from '../props';
import {Pip} from '../props2';
import {Leo} from '../cast/Leo';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat} from '../upgrade';
import {jump} from '../kit/motion';
import {Bang, BridgeWorld, BushSuit, EllieCake, FallingLeaves, Puff, Rot, SleepLeo, Speed, at, bounceAt, deckY, lerp, setBoil, stomp, GY, DY, LX, FAR} from '../sneak/SneakEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
const ZX = 1960, MX = 2100, PX = 1520;
const STEPS = [0.6, 4.6, 7.2, 11.0, 27.5];

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: 340, cy: 730, z: 2.6}, {from: 1.3, cx: 330, cy: 700, z: 3.2, push: 0.05}, {from: 4.4, cx: 700, cy: 770, z: 1.6}, {from: 5.2, cx: ZX, cy: 770, z: 3.0},
    {from: 7.0, cx: 760, cy: 770, z: 1.6}, {from: 8.0, cx: 520, cy: 700, z: 3.0, push: 0.05}, {from: 10.6, cx: 650, cy: 850, z: 3.4}, {from: 12.0, cx: PX, cy: 710, z: 3.2},
    {from: 13.4, cx: LX - 40, cy: 780, z: 3.6, push: 0.05}, {from: 15.6, cx: 640, cy: 690, z: 2.8}, {from: 17.8, cx: LX - 40, cy: 780, z: 3.4}, {from: 20.2, cx: 640, cy: 660, z: 3.0},
    {from: 22.0, cx: LX - 40, cy: 780, z: 3.4}, {from: 23.4, cx: 1000, cy: 750, z: 1.5, dx: 400}, {from: 27.3, cx: 1700, cy: 770, z: 2.6}, {from: 28.2, cx: ZX, cy: 770, z: 3.0},
    {from: 29.2, cx: 1700, cy: 700, z: 3.0, push: 0.06}, {from: 32.6, cx: 1330, cy: 640, z: 1.25}, {from: 33.6, cx: LX, cy: 710, z: 3.0, push: 0.05}, {from: 36.0, cx: 1700, cy: 700, z: 3.2},
  ], lt);
  const b = bounceAt(lt, STEPS);
  const st = stomp(lt, STEPS);
  const ex = lt < 0.6 ? lerp(290, 330, lt / 0.6) : lt < 4.6 ? lerp(330, 420, (lt - 4.2) / 0.4) : lt < 7.2 ? lerp(420, 520, (lt - 6.8) / 0.4) : lt < 11 ? lerp(520, 620, (lt - 10.6) / 0.4) : lt < 23.4 ? 620 : lt < 27.5 ? lerp(620, 1700, (lt - 23.4) / 4.1) : 1700;
  const ey = deckY(ex + 60, b) + (at(lt, 11, 23.4) ? 26 : 0);
  const leaves = lt < 15.8 ? 0 : lt < 23.4 ? Math.min(16, (lt - 15.8) * 26) : Math.max(0, 16 - (lt - 23.4) * 5);
  const leoEye = at(lt, 13.6, 22.8);
  const awake = lt > 32.6;
  const fly = (s: number) => STEPS.reduce((a, x) => (lt > x + 0.05 && lt < x + 0.65 ? a - Math.sin(((lt - x - 0.05) / 0.6) * Math.PI) * (80 + s) : a), 0);
  const up = jump(lt, {t0: 32.7, dur: 0.9, from: [LX, deckY(LX)], to: [LX, deckY(LX)], h: 320, antic: 0.01});
  const flip = lt > 28.0;
  const sneezeTilt = at(lt, 31.0, 32.6) ? -10 * iv(lt, [31.0, 32.4], [0, 1]) : at(lt, 32.6, 33.0) ? 12 : 0;
  const frozen = at(lt, 12.2, 23.2);
  return (
    <BridgeWorld vw={W} vh={H} t={t} tc={tc} cam={cam} b={awake ? 0 : b} broken={lt > 11.1}
      shake={STEPS.some((s) => at(lt, s, s + 0.4)) || at(lt, 32.6, 33.2) ? Math.sin(t * 90) * 12 : 0}
      leo={awake ? null : <SleepLeo t={t} tc={tc} b={b} dy={fly(-20)} eye={leoEye ? 1 : 0} mouth={mouthOf('leo', t, pf)} snore={!leoEye} />}>
      {awake && <Leo x={up.x} y={up.y} scale={0.55} t={tc} mouth={mouthOf('leo', t, pf)} shock={lt < 33.8 ? 1 : 0} brow={lt < 33.8 ? 'up' : 'angry'} gesture={at(lt, 34, 35.6) ? 'point' : undefined} autoBlink />}
      {awake && lt < 33.8 && <Bang x={LX + 140} y={330} k={(lt - 32.7) / 1.0} text="WHAT?!" />}
      <Rot x={ex} y={ey - 120} deg={sneezeTilt * (flip ? -1 : 1)}>
        <EllieCake x={ex} y={ey} s={0.5} t={tc} dy={st.dy} sq={st.sq} flip={flip} talking={talking('ellie', t)} brow={frozen ? 'worried' : at(lt, 29, 31) || at(lt, 8, 10.5) ? 'happy' : at(lt, 31, 33) ? 'worried' : 'up'} blink={at(lt, 31.8, 32.9) ? true : undefined} gesture={at(lt, 36.2, 37.6) ? 'point' : undefined} look={at(lt, 13.4, 16) ? (flip ? -0.9 : 0.9) : 0} autoBlink />
        <BushSuit x={ex} y={ey} s={0.5} n={leaves} t={t} />
      </Rot>
      {at(lt, 15.8, 16.6) && <Puff x={ex} y={ey - 60} k={(lt - 15.8) / 0.8} color="#7FB07A" />}
      {at(lt, 23.4, 27.5) && <FallingLeaves x={ex} y={ey - 200} t={lt} t0={23.4} n={8} />}
      {STEPS.map((s) => at(lt, s, s + 0.9) && <Bang key={s} x={ex + 120} y={470} k={(lt - s) / 0.9} />)}
      {STEPS.map((s) => at(lt, s, s + 0.5) && <Puff key={'p' + s} x={ex + 60} y={ey} k={(lt - s) / 0.5} />)}
      {at(lt, 32.6, 33.4) && <Speed x={ex - 220} y={ey - 140} dir={-1} />}
      {at(lt, 32.6, 33.6) && <Bang x={ex - 300} y={430} k={(lt - 32.6) / 1.0} text="ACHOO!" />}
      {frozen && <Sweat x={ex + 90} y={ey - 230} t={t} />}
      <Zip x={ZX} y={GY + fly(40)} scale={0.5} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={at(lt, 4.6, 6.6) || at(lt, 32.6, 36) ? 1 : 0} brow={at(lt, 5, 6.5) ? 'angry' : lt > 28 && lt < 30 ? 'happy' : undefined} gesture={at(lt, 28.4, 29.4) ? 'thumbsUp' : undefined} earLag={fly(40) < -10 ? 30 : 0} autoBlink />
      {at(lt, 5.0, 8.4) && <Stars x={ZX + 20} y={GY - 230} t={t} r={50} />}
      <Mango x={MX} y={GY + fly(10)} scale={0.5} flip t={tc} shock={frozen ? 1 : 0} autoBlink />
      <Pip x={PX} y={DY - 160 + fly(-30)} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow={at(lt, 12, 14) ? 'worried' : undefined} gesture={at(lt, 12.2, 13.4) ? 'point' : undefined} autoBlink />
    </BridgeWorld>
  );
};

export const SneakShort: React.FC = () => {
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
      {t < 3.2 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 200, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 70, lineHeight: 1.15, color: C.charcoal}}>POV: an elephant trying to be quiet 🐘</span>
        </div>
      )}
      {t > 35.8 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 220, textAlign: 'center', transform: `scale(${pop(t, 35.8, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 60, color: C.charcoal}}>Tag your LOUDEST friend 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Ellie mid-stomp, sweating, BOOM. Face and text in the middle band (15%-70%).
export const SneakShortThumb: React.FC = () => {
  setBoil(0);
  const t = 12;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <BridgeWorld vw={W} vh={H} t={t} tc={t} cam={{cx: 610, cy: 600, z: 3.0}} b={-20} leo={<SleepLeo t={t} tc={t} b={-20} />}>
        <EllieCake x={520} y={deckY(580, -20)} s={0.5} t={t} dy={-14} brow="worried" look={0.9} />
        <Sweat x={640} y={530} t={t} s={1.2} /><Sweat x={680} y={565} t={t + 0.4} s={1} />
      </BridgeWorld>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 150, padding: '6px 44px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>SHHH!!</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 96, padding: '6px 34px', transform: 'rotate(2deg)'}}>*BOOM*</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
