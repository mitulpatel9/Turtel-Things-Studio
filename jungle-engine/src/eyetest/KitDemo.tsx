// Demo for upgrade C8: channel intro (0–2.1 s) then the end screen (2.1–9 s). 1920x1080.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, PaperDefs, PaperTexture} from '../paper';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';

export const KitDemo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      {t >= 2.1 && <EndScreen t={t - 2.1} next="The Jungle Swimming Race 🌊" />}
      {t < 2.1 && <Intro t={t} />}
      <PaperTexture opacity={0.28} />
    </AbsoluteFill>
  );
};
