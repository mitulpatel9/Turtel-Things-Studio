// Teaser Short: the staring contest (main video 108-140 s), vertical, with a "full episode" ending card.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {C, PaperDefs, PaperTexture} from '../paper';
import {F, pop} from '../ui';

const FPS = 30;
const FROM = 108, TO = 140, OUTRO = 3.5;
export const snackShortFrames = Math.round((TO - FROM + OUTRO) * FPS);

export const SnackShort: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const clip = Math.round((TO - FROM) * FPS);
  const out = frame >= clip;
  const ot = (frame - clip) / FPS;
  // video window: 1080 wide x 900 tall, showing the middle 1296 px of the 1920 frame
  const VH = 900, VY = 520, sc = VH / 1080, vw = 1920 * sc;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #F3E6C8 0%, #E6D3AA 100%)'}} />
      <div style={{position: 'absolute', left: 30, right: 30, top: 170, textAlign: 'center', transform: `scale(${pop(t, 0, 0.5)}) rotate(-2deg)`}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 88, lineHeight: 1.05, padding: '12px 30px', filter: 'url(#paper0)'}}>WHO BLINKS<br />FIRST? 👀</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 44, color: C.charcoal}}>The Jungle Snack Games 🥭</div>
      <div style={{position: 'absolute', left: 0, top: VY, width: 1080, height: VH, overflow: 'hidden', borderTop: `10px solid ${C.charcoal}`, borderBottom: `10px solid ${C.charcoal}`}}>
        <div style={{position: 'absolute', left: (1080 - vw) / 2, top: 0, width: vw, height: VH}}>
          <Sequence durationInFrames={clip}>
            <OffthreadVideo src={staticFile('snack/main.mp4')} trimBefore={FROM * FPS} style={{width: '100%', height: '100%'}} />
          </Sequence>
          {out && (
            <Sequence from={clip}>
              <AbsoluteFill style={{filter: 'saturate(0.5) brightness(0.65)'}}><Img src={staticFile('snack/stare-end.png')} style={{width: '100%', height: '100%'}} /></AbsoluteFill>
            </Sequence>
          )}
        </div>
        {out && (
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <div style={{transform: `scale(${pop(ot, 0, 0.4)}) rotate(-3deg)`, background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 64, padding: '14px 36px', textAlign: 'center', lineHeight: 1.1}}>But who wins<br />the GOLDEN MANGO?</div>
          </AbsoluteFill>
        )}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', opacity: out ? 1 : 0.9}}>
        <span style={{display: 'inline-block', background: out ? C.leaf : '#FBF7EE', color: out ? '#FBF7EE' : C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 54, padding: '12px 34px', transform: `scale(${out ? pop(ot, 0.3, 0.4) : 1})`}}>Full episode on my channel 🐢</span>
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 12, width: `${(frame / snackShortFrames) * 100}%`, background: C.brick}} />
      <PaperTexture opacity={0.3} />
      <AbsoluteFill style={{background: '#000', opacity: interpolate(frame, [snackShortFrames - 12, snackShortFrames], [0, 1], {extrapolateLeft: 'clamp'})}} />
    </AbsoluteFill>
  );
};
