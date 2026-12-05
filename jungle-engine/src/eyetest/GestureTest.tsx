// Test sheet for upgrade C1 (arms and gestures).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, PaperDefs} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Leo} from '../cast/Leo';
import {TurtelFront} from '../upgrade';
import {F} from '../ui';
import type {Gesture} from '../kit/gestures';

const G: (Gesture | undefined)[] = [undefined, 'point', 'wave', 'thumbsUp', 'facepalm', 'coverEyes', 'shrug'];
const ROWS: {name: string; h: number; draw: (x: number, y: number, g?: Gesture) => React.ReactNode}[] = [
  {name: 'TurtelFront', h: 270, draw: (x, y, g) => <TurtelFront x={x} y={y} scale={0.55} t={0.3} gesture={g} />},
  {name: 'Zip', h: 170, draw: (x, y, g) => <Zip x={x - 30} y={y} scale={0.75} t={0.3} gesture={g} />},
  {name: 'Mango', h: 170, draw: (x, y, g) => <Mango x={x} y={y} scale={0.8} t={0.3} gesture={g} />},
  {name: 'Pip', h: 160, draw: (x, y, g) => <Pip x={x} y={y} scale={0.75} t={0.3} gesture={g} />},
  {name: 'Ellie', h: 220, draw: (x, y, g) => <Ellie x={x - 60} y={y} scale={0.45} t={0.3} gesture={g} />},
  {name: 'Leo', h: 230, draw: (x, y, g) => <Leo x={x - 20} y={y} scale={0.6} t={0.3} gesture={g} />},
];
export const GestureTest: React.FC = () => {
  let y = 50;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      {G.map((g, i) => <div key={i} style={{position: 'absolute', left: 190 + i * 250, top: 10, width: 250, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 30}}>{g || 'plain'}</div>)}
      {ROWS.map((r) => { y += r.h + 20; const yy = y; return (
        <React.Fragment key={r.name}>
          <div style={{position: 'absolute', left: 10, top: yy - 60, fontFamily: F, fontWeight: 800, fontSize: 30}}>{r.name}</div>
          {G.map((g, i) => <React.Fragment key={i}>{r.draw(315 + i * 250, yy, g)}</React.Fragment>)}
        </React.Fragment>
      ); })}
    </AbsoluteFill>
  );
};
