// Test sheet for upgrade C2 (eyes that act). Rows = characters, columns = plain, look back, look forward, blink, up, angry, sad, worried.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, PaperDefs} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Leo} from '../cast/Leo';
import {TurtelFront} from '../upgrade';
import {F} from '../ui';
import type {Brow, EyeActing} from '../kit/eyes';

const COLS: {label: string; p: EyeActing}[] = [
  {label: 'plain', p: {}}, {label: 'look back', p: {look: -1}}, {label: 'look fwd', p: {look: 1}}, {label: 'look up', p: {lookY: -1}}, {label: 'blink', p: {blink: true}},
  ...(['up', 'happy', 'angry', 'sad', 'worried'] as Brow[]).map((b) => ({label: b, p: {brow: b}})),
];
const ROWS: {name: string; h: number; draw: (x: number, y: number, p: EyeActing) => React.ReactNode}[] = [
  {name: 'TurtelFront', h: 260, draw: (x, y, p) => <TurtelFront x={x} y={y} scale={0.55} {...p} />},
  {name: 'Turtel', h: 150, draw: (x, y, p) => <Turtel x={x - 40} y={y} scale={0.62} {...p} />},
  {name: 'Zip', h: 150, draw: (x, y, p) => <Zip x={x - 20} y={y} scale={0.7} {...p} />},
  {name: 'Mango', h: 160, draw: (x, y, p) => <Mango x={x} y={y} scale={0.75} {...p} />},
  {name: 'Pip', h: 140, draw: (x, y, p) => <Pip x={x} y={y} scale={0.7} {...p} />},
  {name: 'Ellie', h: 210, draw: (x, y, p) => <Ellie x={x - 40} y={y} scale={0.45} {...p} />},
  {name: 'Snooze', h: 110, draw: (x, y, p) => <Snooze x={x - 30} y={y} scale={0.7} awake={p.blink ? 0 : 1} {...p} />},
  {name: 'Leo', h: 230, draw: (x, y, p) => <Leo x={x} y={y} scale={0.6} {...p} />},
];
export const EyeTest: React.FC = () => {
  let y = 60;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      {COLS.map((c, i) => <div key={c.label} style={{position: 'absolute', left: 200 + i * 220, top: 10, width: 220, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 28}}>{c.label}</div>)}
      {ROWS.map((r) => { y += r.h + 20; const yy = y; return (
        <React.Fragment key={r.name}>
          <div style={{position: 'absolute', left: 10, top: yy - 60, fontFamily: F, fontWeight: 800, fontSize: 30}}>{r.name}</div>
          {COLS.map((c, i) => <React.Fragment key={c.label}>{r.draw(310 + i * 220, yy, c.p)}</React.Fragment>)}
        </React.Fragment>
      ); })}
    </AbsoluteFill>
  );
};
