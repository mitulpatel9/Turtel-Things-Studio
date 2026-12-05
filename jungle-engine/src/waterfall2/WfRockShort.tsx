// Short cut from the Lost Waterfall episode: "This rock has eyes" (vertical 1080x1920).
// The 16:9 episode clip sits big in the middle over a blurred copy of itself, with paper tags above and below.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {C, Finish, PaperTexture} from '../paper';
import {F, iv, pop} from '../ui';

export const WF_ROCK_FRAMES = 27 * 30;
const VW = 1600, VH = 900, TOP = 520;
const Tag: React.FC<{t: number; t0: number; top: number; bg: string; size: number; rot?: number; children: React.ReactNode}> = ({t, t0, top, bg, size, rot = -2, children}) => (
  <div style={{position: 'absolute', left: 40, right: 40, top, textAlign: 'center', transform: `scale(${pop(t, t0, 0.4)}) rotate(${rot}deg)`}}>
    <span style={{background: bg, padding: '12px 26px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal, lineHeight: 1.3, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
  </div>
);

export const WfRockShort: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const src = staticFile('waterfall2/short-rock.mp4');
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <OffthreadVideo src={src} muted style={{position: 'absolute', left: -1166, top: 0, width: 3413, height: 1920, filter: 'blur(28px) brightness(0.8)'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: (1080 - VW) / 2, top: TOP, width: VW, height: VH, overflow: 'hidden', boxShadow: '0 12px 0 rgba(43,43,43,0.35)'}}>
        <OffthreadVideo src={src} style={{width: VW, height: VH}} />
      </div>
      <Tag t={t} t0={0.1} top={190} bg="#FBF7EE" size={66}>Zip ignored ONE rule 😳</Tag>
      {t > 8.3 && <Tag t={t} t0={8.3} top={330} bg={C.mustard} size={64} rot={2}>that's not a rock 🦛</Tag>}
      <Tag t={t} t0={0.6} top={1530} bg={C.mustard} size={56} rot={1.5}>Full episode on the channel 🌊</Tag>
      <PaperTexture opacity={0.25} />
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [26.6, 27], [0, 1]))}} />
    </AbsoluteFill>
  );
};
