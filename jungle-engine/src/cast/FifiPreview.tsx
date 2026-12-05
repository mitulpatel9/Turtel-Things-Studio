import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, PaperDefs} from '../paper';
import {Fifi} from './Fifi';
import {F} from '../ui';

export const FifiPreview: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#FAF6ED', padding: 40}}>
      <PaperDefs />
      {/* Title Header */}
      <div style={{position: 'absolute', left: 60, top: 40, fontFamily: F, color: '#2C3E50'}}>
        <div style={{fontSize: 48, fontWeight: 900, color: '#D81B60', letterSpacing: 1}}>
          FIFI THE FLAMINGO — CHARACTER BIBLE & PREVIEW
        </div>
        <div style={{fontSize: 22, fontWeight: 600, color: '#7F8C8D', marginTop: 6}}>
          Paper cutout style · Palette C tones · Side & Front poses · 5 Expressions · Lip-sync ready
        </div>
      </div>

      {/* Row 1: Poses & Actions (Side One-Leg, Side Walk, Front Pose, Front Speaking) */}
      <div style={{position: 'absolute', left: 60, top: 160, display: 'flex', gap: 40}}>
        {/* Card 1: Side Pose (One Leg) */}
        <div style={{width: 320, height: 420, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 20, top: 18, fontFamily: F, fontWeight: 800, fontSize: 20, color: '#C2185B'}}>1. Side Pose (Classic One-Leg)</div>
          <Fifi x={140} y={390} scale={0.78} oneLeg mood="proud" />
        </div>

        {/* Card 2: Side Walk / Hop */}
        <div style={{width: 320, height: 420, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 20, top: 18, fontFamily: F, fontWeight: 800, fontSize: 20, color: '#C2185B'}}>2. Walk / Hop Cycle</div>
          <Fifi x={140} y={390} scale={0.78} walking stepFrame={8} oneLeg={false} mood="proud" />
        </div>

        {/* Card 3: Front Pose (Standing) */}
        <div style={{width: 320, height: 420, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 20, top: 18, fontFamily: F, fontWeight: 800, fontSize: 20, color: '#C2185B'}}>3. Front Pose (Camera-Facing)</div>
          <Fifi x={160} y={390} scale={0.78} front oneLeg mood="proud" />
        </div>

        {/* Card 4: Front Pose (Speaking / Lip-sync) */}
        <div style={{width: 320, height: 420, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 20, top: 18, fontFamily: F, fontWeight: 800, fontSize: 20, color: '#C2185B'}}>4. Front Lip-sync / Gestures</div>
          <Fifi x={160} y={390} scale={0.78} front oneLeg mood="proud" viseme="open" mouth={0.8} wingUp={0.5} />
        </div>
      </div>

      {/* Row 2: 5 Expressions (Proud, Surprised, Shy, Laugh, Drama) */}
      <div style={{position: 'absolute', left: 60, top: 610, display: 'flex', gap: 28}}>
        {/* Exp 1: Proud */}
        <div style={{width: 250, height: 410, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 16, top: 16, fontFamily: F, fontWeight: 800, fontSize: 18, color: '#C2185B'}}>Proud / Posh</div>
          <Fifi x={115} y={385} scale={0.74} mood="proud" brow="up" />
        </div>

        {/* Exp 2: Surprised */}
        <div style={{width: 250, height: 410, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 16, top: 16, fontFamily: F, fontWeight: 800, fontSize: 18, color: '#C2185B'}}>Surprised / Shock</div>
          <Fifi x={115} y={385} scale={0.74} mood="surprised" mouth={0.7} brow="up" />
        </div>

        {/* Exp 3: Shy */}
        <div style={{width: 250, height: 410, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 16, top: 16, fontFamily: F, fontWeight: 800, fontSize: 18, color: '#C2185B'}}>Shy / Blushing</div>
          <Fifi x={115} y={385} scale={0.74} mood="shy" blush look={-1} lookY={1} brow="sad" />
        </div>

        {/* Exp 4: Laugh */}
        <div style={{width: 250, height: 410, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 16, top: 16, fontFamily: F, fontWeight: 800, fontSize: 18, color: '#C2185B'}}>Laughing / Cheerful</div>
          <Fifi x={115} y={385} scale={0.74} mood="laugh" mouth={0.8} blink />
        </div>

        {/* Exp 5: Drama */}
        <div style={{width: 250, height: 410, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #F8BBD0', position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 16, top: 16, fontFamily: F, fontWeight: 800, fontSize: 18, color: '#C2185B'}}>Drama / Swoon</div>
          <Fifi x={115} y={385} scale={0.74} mood="drama" wingUp={0.7} blink />
        </div>
      </div>
    </AbsoluteFill>
  );
};
