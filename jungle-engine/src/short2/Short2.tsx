import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel} from '../characters';
import {Mango} from '../props';
import {Breakfast} from '../props2';
import {JungleMorning} from '../jungle';
import {Captions} from '../Captions';
import {Center, F, Label, iv, makeTalk, outE, pop} from '../ui';
import tl from './tl.json';

const W = tl.words as any[];
const L: any = tl.L;
const TH: number[] = (tl.cues as any).thefts;
const {mouthOf} = makeTalk(W);

const Butterfly: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const f = `url(#paper${useBoil()})`;
  const w = Math.abs(Math.sin(t * 14));
  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y})`} filter={f}>
        <ellipse cx={-16} cy={0} rx={18 * w + 3} ry={24} fill="#E58FA0" />
        <ellipse cx={16} cy={0} rx={18 * w + 3} ry={24} fill="#E58FA0" />
        <rect x={-3} y={-18} width={6} height={36} rx={3} fill={C.charcoal} />
      </g>
    </svg>
  );
};

export const Short2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  // Turtel faces right (1) or away/left (-1). Quick turn away, painfully slow turn back.
  let face = 1;
  for (const th of TH) {
    if (t >= th - 0.7 && t < th + 2) face = Math.min(face, iv(t, [th - 0.7, th - 0.5, th + 0.95, th + 1.9], [1, -1, -1, 1], Easing.inOut(Easing.quad)));
  }
  const stolen = TH.filter((th) => t > th + 0.45).length;
  const left = 6 - stolen;
  // Mango swoops down and back up for each theft
  let my = -400, mx = 820;
  for (const th of TH) if (t >= th - 0.05 && t < th + 1.1) my = t < th + 0.45 ? iv(t, [th - 0.05, th + 0.4], [-400, 1170], outE) : iv(t, [th + 0.45, th + 1.0], [1170, -400], Easing.in(Easing.cubic));
  const caught = t > L.mmhm.s - 0.6;
  const glare = t > L.mango.s - 0.1;
  const shake = glare && t < L.mango.e + 0.3 ? Math.sin(t * 70) * 6 : 0;
  const tx = 360, ty = 1250;
  const fade = iv(t, [0, 0.25], [1, 0]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 60%)'}} />
      <div style={{position: 'absolute', left: 0, top: 360, width: 1080, height: 1080}}><JungleMorning camX={-260} t={t} /></div>
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: '#6A9D5A'}} />
      {/* vine + branch Mango hides on */}
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
        <g filter={`url(#paper${useBoil()})`}>
          <path d="M 820 -10 Q 840 300 820 560" stroke="#3B6E50" strokeWidth={10} fill="none" />
          <path d="M 560 640 Q 820 610 1100 645 L 1100 664 Q 820 630 560 662 Z" fill="#7a5a3a" />
        </g>
      </svg>
      {face < 0 && <Butterfly x={120 + Math.sin(t * 2) * 30} y={1020 + Math.cos(t * 3) * 20} t={t} />}
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${tx}px ${ty}px`, transform: `translateX(${shake}px) scaleX(${face})`}}>
        <Turtel x={tx} y={ty} scale={1.15} mouth={mouthOf('turtel', t, pf)} t={tc} blink={tc % 3.3 < 0.1} surprised={iv(t, [L.sworn.s, L.sworn.s + 0.2, L.mmhm.e, L.mmhm.e + 0.2], [0, 0.8, 0.8, 0])} sad={glare ? 1 : 0} />
      </div>
      <Breakfast x={800} y={1290} left={left} scale={1.35} />
      {my > -390 && !caught && <Mango x={mx} y={my} scale={0.8} t={t} />}
      {caught && (
        <>
          <Mango x={830} y={iv(t, [L.mmhm.s - 0.6, L.mmhm.s - 0.1], [400, 645], outE)} scale={0.8} flip mouth={mouthOf('mango', t, pf)} t={tc} />
          <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
            <circle cx={790} cy={iv(t, [L.mmhm.s - 0.6, L.mmhm.s - 0.1], [400, 645], outE) - 112} r={20} fill="#E58FA0" opacity={0.85} />
            <circle cx={852} cy={iv(t, [L.mmhm.s - 0.6, L.mmhm.s - 0.1], [400, 645], outE) - 112} r={20} fill="#E58FA0" opacity={0.85} />
          </svg>
        </>
      )}
      {/* stolen strawberry flying up with Mango */}
      {TH.map((th, i) => (t > th + 0.45 && t < th + 1.0 ? (
        <svg key={i} style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
          <path transform={`translate(${mx + 50} ${my - 40})`} d="M 0 18 C -20 4, -20 -14, 0 -12 C 20 -14, 20 4, 0 18 Z" fill="#D9473A" />
        </svg>
      ) : null))}
      {t > L.share.s && (
        <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
          <path transform={`translate(740 ${560 + Math.sin(t * 4) * 4}) scale(1.6)`} d="M 0 18 C -20 4, -20 -14, 0 -12 C 20 -14, 20 4, 0 18 Z" fill="#D9473A" />
        </svg>
      )}
      <Center top={170}><div style={{maxWidth: 940}}><Label text={<span style={{whiteSpace: 'normal', display: 'block', textAlign: 'center', lineHeight: 1.05}}>When the monkey finds your <span style={{color: C.brick}}>snacks</span> 🍓🐒</span>} s={pop(t, 0.05, 0.4)} size={70} /></div></Center>
      <Center top={470}><Label text={`🍓 x ${left}`} s={pop(t, 0.6)} size={60} bg="#FBF7EE" rot={2} /></Center>
      {glare && <Center top={800}><Label text="MANGO!!" s={pop(t, L.mango.s, 0.3)} size={90} bg={C.brick} color={C.cream} rot={-5} /></Center>}
      <Captions t={t} font={F} words={W} top={1560} size={58} />
      <PaperTexture opacity={0.36} />
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('short2/mix.wav')} />
    </AbsoluteFill>
  );
};
