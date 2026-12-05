// Sun 6 Dec Short (1080x1920, 38 s): "Slow Morning vs Fast Morning". Related main video: Two Versions of the Same Day: Turtel vs Zip.
// Vertical split screen: top = Turtel's slow morning, bottom = Zip's fast morning. Captions sit on the divider.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Pip, Breakfast} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {Blanket, FLOOR, Half, Room, setBoil} from '../twoday/TwoDay';
import tl from './tl.json';

const W = 1080, HH = 960;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
const gest = (on: boolean, g: any) => (on ? g : undefined);
const TB = {x: 400, y: 840};

const Top: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([{from: 0, cx: 420, cy: 720, z: 2.2}, {from: 2.6, cx: 400, cy: 720, z: 2.8, push: 0.05}, {from: 7.4, cx: 520, cy: 760, z: 2.4}, {from: 13.6, cx: 440, cy: 740, z: 2.4, push: 0.04},
    {from: 18.8, cx: 440, cy: 730, z: 2.8, push: 0.04}, {from: 22.0, cx: 560, cy: 640, z: 2.4}, {from: 24.8, cx: 440, cy: 730, z: 3.2, push: 0.06}, {from: 28.4, cx: 520, cy: 760, z: 2.0}, {from: 31.4, cx: 500, cy: 760, z: 2.4, push: 0.04}], lt);
  const inBed = lt < 7.0 || lt > 31.6;
  const stretch = at(lt, 13.8, 16.4) ? -0.35 * Math.sin(((lt - 13.8) / 2.6) * Math.PI) : 0;
  const zj = jump(lt, {t0: 28.6, dur: 0.5, from: [1300, FLOOR], to: [640, FLOOR], h: 140});
  const zipIn = lt > 28.6;
  const zDrop = lt > 34.0;
  return (
    <Room v="t" t={t} cam={cam} vw={W} vh={HH} ring={lt < 2.4} front={<>{inBed && <Blanket v="t" />}{zipIn && <Squash x={zDrop ? 640 : zj.x} y={FLOOR} amount={zDrop ? 0.3 : zj.squash}><Zip x={zDrop ? 640 : zj.x} y={zDrop ? FLOOR : zj.y} scale={0.55} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 31.6 ? 'sad' : 'happy'} shock={lt > 33.6 ? 1 : 0} gesture={gest(at(lt, 28.8, 30.6), 'point')} earLag={zj.air ? 30 : 0} autoBlink /></Squash>}{at(lt, 34.0, 35.0) && <Bang x={600} y={FLOOR - 330} k={(lt - 34.0) / 1.0} text="NOOO!" />}</>}>
      {inBed ? <TurtelFront x={TB.x} y={TB.y} scale={0.55} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={lt < 2.4 || lt > 32.4 ? true : undefined} wink={at(lt, 2.4, 6) ? 1 : 0} brow="happy" />
        : <>
          <Squash x={420} y={FLOOR} amount={stretch}><TurtelFront x={420} y={FLOOR} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={at(lt, 22.2, 25) ? 'up' : 'happy'} shock={at(lt, 22.4, 24.6) ? 0.8 : 0} gesture={gest(at(lt, 13.8, 16.4), 'wave')} autoBlink /></Squash>
          {at(lt, 7.0, 10.2) && <Svg><g transform={`translate(${480} ${FLOOR - 120})`}><path d="M 0 0 C -18 -8, -16 -28, 0 -28 C 16 -28, 18 -8, 0 0 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={2.5} /></g></Svg>}
          {at(lt, 19.0, 22.2) && <Svg><g transform={`translate(${470 + Math.sin(t * 30) * 8} ${FLOOR - 128}) rotate(-20)`}><rect x={-60} y={-5} width={80} height={10} rx={5} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} /><rect x={14} y={-16} width={20} height={12} rx={3} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} /></g></Svg>}
        </>}
      {lt > 21.6 && lt < 27 && <Pip x={640} y={540} scale={0.44} flip t={t} flap={lt < 22.2 ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow="up" gesture={gest(at(lt, 22.2, 24.4), 'point')} autoBlink />}
      {lt > 32.4 && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={TB.x + 60 + k * 60} y={TB.y - 220 - k * 100} fontSize={38 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
    </Room>
  );
};

const Bottom: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([{from: 0, cx: 480, cy: 780, z: 2.0}, {from: 0.4, cx: 600, cy: 860, z: 2.6, push: 0.05}, {from: 5.2, cx: 740, cy: 860, z: 2.6}, {from: 10.6, cx: 440, cy: 850, z: 2.2}, {from: 16.4, cx: 640, cy: 870, z: 2.8, push: 0.05},
    {from: 20.0, cx: 520, cy: 840, z: 2.0}, {from: 28.2, cx: 700, cy: 860, z: 2.4}, {from: 30.0, cx: 520, cy: 820, z: 1.8}], lt);
  const zj = jump(lt, {t0: 0.3, dur: 0.4, from: [TB.x, TB.y - 40], to: [600, FLOOR], h: 140});
  const bedOn = lt < 0.3 || (lt > 10.6 && lt < 13.0 ? Math.floor((lt - 10.6) / 0.48) % 2 === 0 : true);
  const bored = at(lt, 16.4, 28.2);
  const zx = lt < 0.3 ? TB.x : lt < 0.7 ? zj.x : lt < 5.0 ? 600 : lt < 10.4 ? 700 : lt < 13.0 ? 330 + (Math.floor((lt - 10.6) / 0.48) % 2) * 260 : lt < 28.4 ? 560 : lerp(560, 1500, (lt - 28.4) / 0.5);
  const zy = lt < 0.3 ? TB.y - 40 : lt < 0.7 ? zj.y : FLOOR + (at(lt, 1.0, 5.0) ? hops(lt, {speed: 3.2, h: 30}).y : 0);
  const left = Math.max(0, Math.round(lerp(5, 0, (lt - 5.2) / 0.8)));
  return (
    <Room v="z" t={t} cam={cam} vw={W} vh={HH} ring={lt < 0.4} front={lt < 0.3 ? <Blanket v="z" /> : undefined}>
      {lt >= 0.3 && bedOn && <Blanket v="z" off={-30} />}
      {at(lt, 4.8, 10.6) && <><Svg><g><rect x={784} y={FLOOR - 120} width={32} height={120} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><rect x={660} y={FLOOR - 136} width={280} height={22} rx={6} fill="#B07B48" stroke={C.charcoal} strokeWidth={3} /></g></Svg><Breakfast x={800} y={FLOOR - 136} left={left} scale={0.6} /></>}
      <Zip x={zx} y={zy} scale={0.55} flip={bored} t={tc} mouth={at(lt, 5.2, 6.0) ? Math.abs(Math.sin(t * 16)) : mouthOf('zip', t, pf)} brow={bored ? 'sad' : lt > 33.6 ? 'worried' : 'happy'} running={lt > 28.4 || at(lt, 10.6, 13)} gesture={gest(at(lt, 0.8, 3.0), 'thumbsUp') ?? gest(at(lt, 17, 19), 'shrug')} earLag={lt > 28.4 ? 30 : 0} autoBlink />
      {at(lt, 10.6, 13) && <Speed x={zx} y={FLOOR - 80} dir={(Math.floor((lt - 10.6) / 0.48) % 2) ? 1 : -1} s={0.6} />}
      {at(lt, 0.6, 1.0) && <Puff x={600} y={FLOOR} k={(lt - 0.6) / 0.4} />}
      {lt > 28.4 && lt < 29.2 && <Speed x={zx - 40} y={FLOOR - 80} dir={1} s={0.8} />}
    </Room>
  );
};

export const TwoShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  const tag = (top: number, text: string, bg: string) => <div style={{position: 'absolute', left: 30, top}}><span style={{display: 'inline-block', background: bg, padding: '6px 18px', fontFamily: F, fontWeight: 800, fontSize: 46, color: C.charcoal}}>{text}</span></div>;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Half side={0} vertical><Top t={t} tc={tc} pf={pf} /></Half>
      <Half side={1} vertical><Bottom t={t} tc={tc} pf={pf} /></Half>
      <div style={{position: 'absolute', left: 0, top: 944, width: 1080, height: 32, background: C.cream, boxShadow: '0 4px 0 rgba(43,43,43,0.25)'}} />
      {t > 3.2 && tag(190, '🐢 SLOW MORNING', '#9BC48A')}
      {tag(1010, '🐰 FAST MORNING', C.mustard)}
      {t < 3.2 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 600, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 66, lineHeight: 1.15, color: C.charcoal}}>Which morning is YOURS? 🐢🐰</span>
        </div>
      )}
      {t > 35.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 300, textAlign: 'center', transform: `scale(${pop(t, 35.4, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Tag your Zip friend 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={850} size={64} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Turtel asleep (top) vs Zip flying out of bed (bottom). Face + words in the middle band.
export const TwoShortThumb: React.FC = () => {
  setBoil(0);
  const t = 1;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Half side={0} vertical><Room v="t" t={t} cam={{cx: 420, cy: 610, z: 2.6}} vw={W} vh={HH} front={<Blanket v="t" />}><TurtelFront x={TB.x} y={TB.y} scale={0.55} t={t} blink brow="happy" smug /></Room></Half>
      <Half side={1} vertical><Room v="z" t={t} cam={{cx: 560, cy: 760, z: 2.6}} vw={W} vh={HH} ring><Zip x={560} y={FLOOR - 90} scale={0.55} t={t} running shock={1} mouth={1} brow="happy" earLag={30} /><Speed x={520} y={FLOOR - 170} dir={1} s={1} /></Room></Half>
      <div style={{position: 'absolute', left: 0, top: 944, width: 1080, height: 32, background: C.cream}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center'}}><span style={{display: 'inline-block', background: '#9BC48A', color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 120, padding: '4px 36px', transform: 'rotate(-3deg)'}}>SLOW</span></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1180, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 120, padding: '4px 36px', transform: 'rotate(3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>FAST!!</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
