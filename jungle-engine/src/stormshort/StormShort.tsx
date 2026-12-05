// Tue 8 Dec Short (1080x1920, 38 s): "Snooze Sleeps Through the Whole Storm". Related main video: The Storm Night.
// Vertical: Snooze stays asleep on his branch while the storm gets worse and worse. Loops: ends on Snooze asleep again.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Mango} from '../props';
import {Pip} from '../props2';
import {Coco} from '../cast/Coco';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat} from '../upgrade';
import {Rot} from '../sneak/SneakEpisode';
import {Bang, Svg, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Night, RainFX, setBoil} from '../storm/StormEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
const gest = (on: boolean, g: any) => (on ? g : undefined);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: SN.x + 40, cy: 620, z: 2.4, push: 0.04}, {from: 2.6, cx: SN.x + 20, cy: 600, z: 3.2, push: 0.05}, {from: 5.2, cx: SN.x, cy: 700, z: 1.6}, {from: 6.0, cx: SN.x - 60, cy: 820, z: 2.4},
    {from: 8.4, cx: SN.x + 20, cy: 620, z: 2.6}, {from: 10.4, cx: SN.x + 20, cy: 600, z: 3.4, push: 0.05}, {from: 12.0, cx: SN.x, cy: 700, z: 1.8}, {from: 14.6, cx: SN.x + 20, cy: 650, z: 2.8, push: 0.04},
    {from: 17.0, cx: SN.x - 40, cy: 720, z: 2.2}, {from: 19.0, cx: SN.x - 60, cy: 700, z: 2.8, push: 0.04}, {from: 21.6, cx: SN.x + 20, cy: 620, z: 3.2}, {from: 23.4, cx: SN.x + 120, cy: 560, z: 2.8, push: 0.05},
    {from: 26.6, cx: SN.x, cy: 700, z: 1.5}, {from: 29.0, cx: SN.x, cy: 740, z: 2.2, push: 0.05}, {from: 32.4, cx: SN.x, cy: 760, z: 1.8}, {from: 35.0, cx: SN.x, cy: 740, z: 2.2, push: 0.04},
  ], lt);
  const storm = lt < 26.6;
  const spin = at(lt, 8.4, 10.4) ? Math.sin((lt - 8.4) * 7) * 18 * (1 - (lt - 8.4) / 2.0) : 0;
  const water = storm ? GG - iv(lt, [11.0, 16.0], [0, 330]) : GG + 40;
  const awake = at(lt, 28.6, 33.4) ? 0.6 : 0;
  const dropped = lt > 32.4;
  return (
    <Garden t={t} cam={cam} vw={W} vh={H} shake={at(lt, 5.2, 5.8) || at(lt, 21.6, 22.2) ? Math.sin(t * 90) * 10 : 0}>
      {storm && <Night />}
      {!storm && <Svg>{[C.brick, '#E8862F', C.mustard, '#9BC48A', '#9CC3D5'].map((c, i) => <path key={i} d={`M ${SN.x - 700 + i * 22} ${GG} A ${700 - i * 22} ${640 - i * 22} 0 0 1 ${SN.x + 700 - i * 22} ${GG}`} stroke={c} strokeWidth={22} fill="none" opacity={0.55} />)}</Svg>}
      <Rot x={SN.x} y={SN.y + 10} deg={spin}>
        <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun={storm} mouth={mouthOf('snooze', t, pf)} awake={awake} />
      </Rot>
      {(storm || lt > 33.4) && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={SN.x + 70 + k * 60} y={SN.y - 40 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
      {/* the flood */}
      {storm && lt > 11 && <Svg><rect x={-2000} y={water} width={6000} height={2000} fill="#4A7FA8" opacity={0.92} />{Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${SN.x - 500 + ((i * 130 + t * 60) % 1000)} ${water + 20 + (i % 3) * 30} q 20 -8 40 0`} stroke="#9CC3D5" strokeWidth={4} fill="none" />)}</Svg>}
      {/* Pip yelling */}
      {lt < 6 && <Pip x={SN.x + 220} y={SN.y - 60 + Math.sin(t * 4) * 10} scale={0.46} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="angry" gesture={gest(at(lt, 0.4, 3), 'point')} autoBlink />}
      {/* Zip: lightning */}
      {at(lt, 5.2, 12) && <><Zip x={SN.x - 120} y={GG} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" shock={1} gesture={gest(at(lt, 6.0, 8.2), 'point')} earLag={20} autoBlink /><Stars x={SN.x - 110} y={GG - 250} t={t} r={40} /></>}
      {at(lt, 5.2, 5.7) && <Svg><path d={`M ${SN.x + 200} 200 l -40 140 l 50 -10 l -60 170 l 120 -200 l -55 10 l 45 -110 Z`} fill="#FFF3A0" stroke="#F2B93B" strokeWidth={4} /></Svg>}
      {/* Mango on a vine above the water */}
      {at(lt, 12, 17) && <><Svg><path d={`M ${SN.x - 160} -200 L ${SN.x - 160} ${SN.y - 20}`} stroke="#3F7D5A" strokeWidth={10} /></Svg><Mango x={SN.x - 160} y={SN.y + 120} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="worried" shock={1} gesture={gest(at(lt, 12.6, 15), 'point')} autoBlink /></>}
      {/* Coco floats by */}
      {at(lt, 17, 26.6) && <Coco x={lerp(SN.x - 650, SN.x + 300, (lt - 17) / 9)} y={water + 70} scale={0.6} t={tc} swim={0.7} mood="shy" mouth={mouthOf('coco', t, pf) * 0.6} look={0.5} lookY={-0.6} autoBlink />}
      {/* everyone, exhausted */}
      {at(lt, 23.4, 26.6) && <><Pip x={SN.x + 220} y={SN.y - 40} scale={0.46} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="sad" gesture={gest(at(lt, 23.6, 25.6), 'facepalm')} autoBlink /><Sweat x={SN.x + 260} y={SN.y - 160} t={t} /></>}
      {!storm && <>
        <Rot x={SN.x - 260} y={GG} deg={dropped ? -80 : 0}><Zip x={SN.x - 260} y={GG} scale={0.6} t={tc} brow="sad" blink={dropped ? true : undefined} autoBlink /></Rot>
        <Rot x={SN.x + 160} y={GG} deg={dropped ? 80 : 0}><Mango x={SN.x + 160} y={GG} scale={0.62} flip t={tc} brow="up" blink={dropped ? true : undefined} autoBlink /></Rot>
        <Pip x={SN.x + 330} y={GG} scale={0.46} flip t={t} brow="up" blink={dropped ? true : undefined} autoBlink />
        {lt > 32.4 && lt < 33.6 && <Bang x={SN.x} y={GG - 300} k={(lt - 32.4) / 1.2} text="THUD." />}
      </>}
    </Garden>
  );
};

export const StormShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  const light = [0, 5.2, 21.6].reduce((a, s) => (t >= s && t < s + 0.35 ? Math.max(a, (Math.floor((t - s) / 0.07) % 2 ? 0.25 : 0.6) * (1 - (t - s) / 0.35)) : a), 0);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 26.6 && <RainFX t={t} w={W} h={H} />}
      {light > 0 && <AbsoluteFill style={{background: 'rgba(244,248,255,1)', opacity: light}} />}
      {t < 3.2 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 200, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 66, lineHeight: 1.15, color: C.charcoal}}>Can ANYTHING wake a sloth? 🦥⛈️</span>
        </div>
      )}
      {t > 26.6 && t < 28.6 && <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.cream, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: 70, color: C.charcoal, transform: `scale(${pop(t, 26.6, 0.35)}) rotate(-3deg)`}}>NEXT MORNING ☀️</span></div>}
      {t > 35.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 220, textAlign: 'center', transform: `scale(${pop(t, 35.4, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Tag your Snooze friend 😴</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Snooze asleep, lightning + flood under him. Face + text in the middle band.
export const StormShortThumb: React.FC = () => {
  setBoil(0);
  const t = 14;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: SN.x + 20, cy: 720, z: 3.0}} vw={W} vh={H}>
        <Night />
        <SnoozeTree x={TRX} t={t} tc={t} dens={0.45} noSun />
        <Svg><rect x={-2000} y={SN.y + 120} width={6000} height={2000} fill="#4A7FA8" /><path d={`M ${SN.x + 160} 380 l -30 100 l 36 -8 l -44 120 l 88 -144 l -40 8 l 32 -80 Z`} fill="#FFF3A0" stroke="#F2B93B" strokeWidth={4} /></Svg>
      </Garden>
      <RainFX t={t} w={W} h={H} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 120, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>STILL<br />ASLEEP?!</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
