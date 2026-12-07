import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaperDefs} from '../paper';
import {Hugo, HugoFront} from './Hugo';
import {F} from '../ui';

const Card: React.FC<{title: string; x: number; y: number; w?: number; h?: number; children: React.ReactNode}> = ({title, x, y, w = 380, h = 420, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#FFFDF9', borderRadius: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '2px solid #C5C7D4', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 20, top: 16, fontFamily: F, fontWeight: 800, fontSize: 20, color: '#4A4E60'}}>{title}</div>
    {children}
  </div>
);

export const HugoPreview: React.FC = () => (
  <AbsoluteFill style={{background: '#FAF6ED'}}>
    <PaperDefs />
    <div style={{position: 'absolute', left: 50, top: 32, fontFamily: F}}>
      <div style={{fontSize: 44, fontWeight: 900, color: '#4A4E60', letterSpacing: 1}}>
        HUGO THE HIPPO — CHARACTER BIBLE & PREVIEW
      </div>
      <div style={{fontSize: 22, fontWeight: 600, color: '#75788A', marginTop: 4}}>
        Gentle giant · "Everyone thinks he is a rock" · Side + Rock + Front poses · 6 Expressions · Lip-sync & gestures
      </div>
    </div>

    {/* Row 1: Core poses */}
    <Card title="1. Side Pose (Happy)" x={50} y={150}>
      <Hugo x={175} y={385} scale={0.76} mood="happy" moss />
    </Card>
    <Card title="2. Walk Cycle" x={455} y={150}>
      <Hugo x={175} y={385} scale={0.76} walking t={0.4} mood="happy" />
    </Card>
    <Card title="3. Mossy Rock Disguise" x={860} y={150}>
      <Hugo x={180} y={380} scale={0.76} rock blink mood="happy" />
    </Card>
    <Card title="4. Front Pose (Talking + Wave)" x={1265} y={150} w={600}>
      <HugoFront x={220} y={390} scale={0.8} viseme="open" moss gesture="wave" t={0.2} mood="happy" />
      <HugoFront x={460} y={390} scale={0.8} viseme="rest" mood="shy" look={-1} gesture="shrug" />
    </Card>

    {/* Row 2: Expressions */}
    <Card title="Happy / Gentle" x={50} y={605} w={340} h={425}>
      <Hugo x={138} y={385} scale={0.68} mood="happy" />
    </Card>
    <Card title="Shocked (Rock Eyes!)" x={415} y={605} w={340} h={425}>
      <Hugo x={150} y={385} scale={0.68} rock mood="shock" mouth={0.7} />
    </Card>
    <Card title="Shy / Blushing" x={780} y={605} w={340} h={425}>
      <Hugo x={138} y={385} scale={0.68} mood="shy" look={-1} lookY={0.7} />
    </Card>
    <Card title="Sad" x={1145} y={605} w={340} h={425}>
      <Hugo x={138} y={385} scale={0.68} mood="sad" />
    </Card>
    <Card title="Smug / Confident" x={1510} y={605} w={355} h={425}>
      <HugoFront x={175} y={390} scale={0.76} mood="smug" mouth={0.15} gesture="thumbsUp" />
    </Card>
  </AbsoluteFill>
);
