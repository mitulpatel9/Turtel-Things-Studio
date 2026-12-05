import React from 'react';
import {AbsoluteFill, Img, Solid, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {paper} from '@remotion/effects/paper';

export const C = {
  cream: '#F3E9D2', ink: '#1E2A3A', leaf: '#5E9E6E', mustard: '#E9B44C', brick: '#C8553D', charcoal: '#2B2B2B',
  skin: '#9ACD8E', skinDark: '#7DB474', shell: '#4F8F5F', plate: '#6DAA74', rim: '#E2B45A',
};

// "Line boil": the torn-paper edge changes every 4 frames, like hand-cut paper animated on a stand.
export const useBoil = () => Math.floor(useCurrentFrame() / 4) % 3;

export const PaperDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <filter id={`paper${i}`} x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={i * 7 + 1} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={5} xChannelSelector="R" yChannelSelector="G" result="d" />
            <feDropShadow in="d" dx={3} dy={5} stdDeviation={2.5} floodColor="#2b1d0e" floodOpacity={0.3} />
          </filter>
          <filter id={`paperBig${i}`} x="-10%" y="-20%" width="120%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={i * 5 + 3} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={14} xChannelSelector="R" yChannelSelector="G" result="d" />
            <feDropShadow in="d" dx={0} dy={6} stdDeviation={5} floodColor="#2b1d0e" floodOpacity={0.22} />
          </filter>
        </React.Fragment>
      ))}
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={0} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </defs>
  </svg>
);

// Bake: real paper texture from Remotion's paper() effect, rendered once to public/paper.png
export const PaperBake: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <Solid width={width} height={height} color="#ffffff"
      effects={[paper({colorFront: '#d9c9a8', colorBack: '#ffffff', roughness: 0.45, fiber: 0.35, crumples: 0.35, folds: 0, foldCount: 0, drops: 0.15, scale: 0.7, seed: 23})]} />
  );
};
export const GrainBake: React.FC = () => (
  <svg width={2200} height={1300}>
    <filter id="gb"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={3} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width="100%" height="100%" filter="url(#gb)" />
  </svg>
);

// Paper texture over the whole frame (baked image), multiplied on top.
export const PaperTexture: React.FC<{opacity?: number}> = ({opacity = 0.55}) => (
  <AbsoluteFill style={{mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}}>
    <Img src={staticFile('paper.png')} style={{width: '100%', height: '100%'}} />
  </AbsoluteFill>
);

export const PaperTextureLive: React.FC<{opacity?: number}> = ({opacity = 0.55}) => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}}>
      <Solid
        width={width}
        height={height}
        color="#ffffff"
        effects={[paper({colorFront: '#d9c9a8', colorBack: '#ffffff', roughness: 0.45, fiber: 0.35, crumples: 0.35, folds: 0, foldCount: 0, drops: 0.15, scale: 0.7, seed: 23})]}
      />
    </AbsoluteFill>
  );
};

// Animated film grain + vignette for a filmic, non-digital finish.
export const Finish: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{opacity: 0.08, mixBlendMode: 'overlay', pointerEvents: 'none', overflow: 'hidden'}}>
        <Img src={staticFile('grain.png')} style={{position: 'absolute', left: -((frame * 137) % 200), top: -((frame * 71) % 160), width: 2200, height: 1300}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(40,20,5,0.38) 100%)', pointerEvents: 'none'}} />
    </>
  );
};
