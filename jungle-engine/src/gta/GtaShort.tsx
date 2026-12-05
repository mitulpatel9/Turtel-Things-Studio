// Two vertical Shorts cut from the finished 5:00 special (Part 1 + Part 2).
// The main video is shown in a 4:3 centre crop inside a neon frame with a big title, a part badge,
// a progress bar and (Part 1) a "to be continued: check my profile" ending.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {F, iv, pop} from '../ui';
import {N} from './neon';
import vo from './shortvo.json';

type Seg = [number, number]; // main-video seconds [from, to]
export const PART1: Seg[] = [[0, 11.5], [14.4, 20.5], [50, 55], [59.5, 66], [83, 93], [98, 111], [120, 129]];
export const PART2: Seg[] = [[139.3, 147.5], [153, 157], [162, 166], [173.5, 175.5], [193.5, 197], [198.5, 202], [207.5, 211], [228.4, 234], [258, 264.5], [266.2, 276], [287, 296]];
const FPS = 30;
const INTRO2 = 3.8; // Part 2 opening card (seconds)
const OUTRO1 = 4.6; // Part 1 ending card (seconds)
export const shortFrames = (part: 1 | 2) => {
  const segs = part === 1 ? PART1 : PART2;
  const clip = segs.reduce((a, [s, e]) => a + Math.round((e - s) * FPS), 0);
  return clip + Math.round((part === 1 ? OUTRO1 : INTRO2) * FPS);
};

const Clip: React.FC<{from: number}> = ({from}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile('gta/main.mp4')} trimBefore={Math.round(from * FPS)} volume={(fr) => interpolate(fr, [0, 3], [0, 1], {extrapolateRight: 'clamp'})} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [0, 4], [0.35, 0], {extrapolateRight: 'clamp'})}} />
    </AbsoluteFill>
  );
};

const Outline = (c: string, w = 5) => `${w}px ${w}px 0 ${c}, -${w}px ${w}px 0 ${c}, ${w}px -${w}px 0 ${c}, -${w}px -${w}px 0 ${c}`;

export const GtaShort: React.FC<{part: 1 | 2}> = ({part}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = frame / FPS;
  const segs = part === 1 ? PART1 : PART2;
  const lead = part === 2 ? Math.round(INTRO2 * FPS) : 0;
  let acc = lead;
  const seqs = segs.map(([s, e], i) => {
    const d = Math.round((e - s) * FPS);
    const el = (
      <Sequence key={i} from={acc} durationInFrames={d}>
        <Clip from={s} />
      </Sequence>
    );
    acc += d;
    return el;
  });
  const clipEnd = acc;
  const inOutro = part === 1 && frame >= clipEnd;
  const lastSeg = segs[segs.length - 1];
  const prog = frame / durationInFrames;
  // video window: 4:3 centre crop of the 16:9 frame, 1080 wide
  const VW = 1080, VH = 810, VY = 560;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${N.night} 0%, ${N.purple} 55%, #5a1f5a 100%)`}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,79,163,0.18) 2px, transparent 2.4px)', backgroundSize: '18px 18px'}} />
      {/* title */}
      <div style={{position: 'absolute', left: 40, right: 40, top: 150, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 84, lineHeight: 1.0, color: N.yellow, transform: `skewX(-6deg) scale(${pop(t, 0, 0.5)})`, textShadow: `${Outline(N.line, 6)}, 0 0 30px ${N.magenta}`}}>
        TURTEL GETS SUCKED<br /><span style={{color: N.cyan}}>INTO GTA 6?!</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: part === 1 ? N.magenta : N.lime, color: N.line, fontFamily: F, fontWeight: 800, fontSize: 54, padding: '6px 34px', transform: 'rotate(-3deg)', border: `6px solid ${N.line}`}}>PART {part} / 2</div>
      </div>
      {/* video window */}
      <div style={{position: 'absolute', left: 0, top: VY, width: VW, height: VH, overflow: 'hidden', borderTop: `8px solid ${N.cyan}`, borderBottom: `8px solid ${N.magenta}`, boxShadow: `0 0 60px rgba(51,214,255,0.4)`}}>
        <div style={{position: 'absolute', left: -(1440 * 0.75 - VW) / 2 - (1920 - 1440) / 2 * 0.75, top: 0, width: 1920 * 0.75, height: 1080 * 0.75}}>
          {part === 2 && frame < lead && (
            <Sequence durationInFrames={lead}><Clip from={133} /></Sequence>
          )}
          {seqs}
          {inOutro && (
            <Sequence from={clipEnd}>
              <AbsoluteFill style={{filter: 'saturate(0.4) brightness(0.6)'}}><OffthreadVideo src={staticFile('gta/main.mp4')} trimBefore={Math.round(lastSeg[1] * FPS) - 1} muted style={{width: '100%', height: '100%'}} /></AbsoluteFill>
            </Sequence>
          )}
        </div>
      </div>
      {/* Part 2 intro card */}
      {part === 2 && frame < lead && (
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', top: VY + 250, fontFamily: F, fontWeight: 800, fontSize: 110, color: N.lime, transform: `skewX(-8deg) scale(${pop(t, 0.1, 0.5)})`, textShadow: Outline(N.line, 6)}}>PART 2</div>
          <div style={{position: 'absolute', top: VY + 400, fontFamily: F, fontWeight: 700, fontSize: 44, color: N.white, opacity: iv(t, [0.6, 1], [0, 1]), textShadow: Outline(N.line, 3)}}>Watch Part 1 first 👉 my profile</div>
        </AbsoluteFill>
      )}
      {/* Part 1 outro card */}
      {inOutro && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: VY + 180, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 96, color: N.yellow, transform: `skewX(-6deg) scale(${pop(t, clipEnd / FPS, 0.5)})`, textShadow: Outline(N.line, 6)}}>TO BE CONTINUED...</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: VY + 360, display: 'flex', justifyContent: 'center'}}>
            <div style={{background: N.lime, color: N.line, fontFamily: F, fontWeight: 800, fontSize: 56, padding: '10px 36px', border: `6px solid ${N.line}`, transform: `rotate(-2deg) scale(${pop(t, clipEnd / FPS + 0.5, 0.5)})`}}>PART 2 👉 CHECK MY PROFILE</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: VY + 520, textAlign: 'center', fontSize: 90, transform: `translateY(${Math.sin(t * 8) * 12}px)`}}>👆</div>
        </>
      )}
      {/* bottom: part text + progress bar */}
      <div style={{position: 'absolute', left: 0, right: 0, top: VY + VH + 40, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 46, color: N.white, textShadow: Outline(N.line, 3)}}>
        {part === 1 ? 'Part 2 on my profile 👀' : 'Full movie on my channel 🐢'}
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: VY + VH + 120, height: 16, background: 'rgba(255,255,255,0.18)', borderRadius: 8}}>
        <div style={{width: `${prog * 100}%`, height: '100%', background: `linear-gradient(90deg, ${N.cyan}, ${N.magenta})`, borderRadius: 8}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1560, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 22, color: 'rgba(255,255,255,0.55)'}}>Fan parody · not affiliated with Rockstar Games</div>
      {/* extra voice lines */}
      {part === 1 && <Sequence from={clipEnd + 6}><Audio src={staticFile((vo as any).p1end.src)} /></Sequence>}
      {part === 2 && <Sequence from={6}><Audio src={staticFile((vo as any).p2start.src)} /></Sequence>}
    </AbsoluteFill>
  );
};
