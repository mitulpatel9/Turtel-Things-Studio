import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, useBoil} from './paper';

// Static layers are drawn once ("baked") to PNG, then only moved each frame. Much faster to render.
export const BAKED = ['sun', 'hills', 'trees', 'ferns', 'ground', 'vines', 'fg'];
export const BakeCtx = React.createContext<string | null>(null);
const Layer: React.FC<{camX: number; depth: number; blur?: number; name?: string; extra?: string; children: React.ReactNode}> = ({camX, depth, blur = 0, name, extra = '', children}) => {
  const bake = React.useContext(BakeCtx);
  if (bake) {
    if (bake !== name) return null;
    return (
      <AbsoluteFill style={{filter: blur ? `blur(${blur}px)` : undefined}}>
        <svg width={2400} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
      </AbsoluteFill>
    );
  }
  if (name && BAKED.includes(name)) {
    return (
      <AbsoluteFill style={{transform: `translateX(${camX * depth}px)`}}>
        <Img src={staticFile(`layers/${name}.png`)} style={{position: 'absolute', left: -240, top: 0, width: 2400, height: 1080, transform: extra, transformOrigin: '50% 0%'}} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{transform: `translateX(${camX * depth}px)`, filter: blur ? `blur(${blur}px)` : undefined}}>
      <svg width={2400} height={1080} style={{position: 'absolute', left: -240, top: 0, overflow: 'visible'}}>{children}</svg>
    </AbsoluteFill>
  );
};

const Tree: React.FC<{x: number; base: number; h: number; c1: string; c2: string; f: string; sway: number}> = ({x, base, h, c1, c2, f, sway}) => (
  <g transform={`translate(${x} ${base})`}>
    <g filter={f}>
      <path d={`M -16 0 L -10 ${-h} L 12 ${-h} L 18 0 Z`} fill="#7a5a3a" />
    </g>
    <g filter={f} transform={`rotate(${sway} 0 ${-h})`}>
      <ellipse cx={0} cy={-h - 40} rx={120} ry={80} fill={c1} />
      <ellipse cx={-90} cy={-h + 10} rx={90} ry={55} fill={c2} />
      <ellipse cx={95} cy={-h + 5} rx={95} ry={58} fill={c2} />
      <ellipse cx={20} cy={-h - 100} rx={80} ry={55} fill={c2} />
    </g>
  </g>
);

const Leaf: React.FC<{x: number; y: number; r: number; s: number; c: string; f: string}> = ({x, y, r, s, c, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter={f}>
    <path d="M 0 0 C 60 -90, 220 -110, 320 -20 C 220 30, 80 40, 0 0 Z" fill={c} />
    <path d="M 10 -2 C 120 -40, 220 -40, 310 -20" stroke="rgba(255,255,255,0.18)" strokeWidth={6} fill="none" />
  </g>
);

export const JungleMorning: React.FC<{camX: number; t: number}> = ({camX, t}) => {
  const boil = useBoil();
  const fb = `url(#paperBig${boil})`, f = `url(#paper${boil})`;
  const sway = (k: number) => Math.sin(t * 1.2 + k) * 1.5;
  return (
    <AbsoluteFill>
      {/* sky */}
      {!React.useContext(BakeCtx) && <AbsoluteFill style={{background: 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 55%, #EADFC4 100%)'}} />}
      <Layer camX={camX} depth={0.05} name="sun">
        <g filter={fb}><circle cx={1520} cy={250} r={110} fill={C.mustard} /></g>
      </Layer>
      <Layer camX={camX} depth={0.05}>
        <g filter={fb} transform={`translate(${(t * 12) % 2600 - 200} 0)`}>
          <ellipse cx={400} cy={190} rx={150} ry={42} fill="#FBF4E4" />
          <ellipse cx={470} cy={165} rx={90} ry={40} fill="#FBF4E4" />
        </g>
        <g filter={fb} transform={`translate(${(t * 7) % 2600} 0)`}>
          <ellipse cx={1100} cy={130} rx={120} ry={34} fill="#FBF4E4" />
        </g>
        {[0, 1].map((i) => {
          const bx = ((t * 90 + i * 140) % 2800) - 200, by = 300 + i * 40 + Math.sin(t * 2 + i) * 10;
          const w = Math.sin(t * 10 + i) * 10;
          return <path key={i} d={`M ${bx - 22} ${by - w} Q ${bx - 10} ${by - 12} ${bx} ${by} Q ${bx + 10} ${by - 12} ${bx + 22} ${by - w}`} stroke={C.charcoal} strokeWidth={5} fill="none" strokeLinecap="round" />;
        })}
      </Layer>
      {/* far hills */}
      <Layer camX={camX} depth={0.2} blur={1.5} name="hills">
        <g filter={fb}>
          <ellipse cx={500} cy={760} rx={700} ry={260} fill="#B9D3A4" />
          <ellipse cx={1700} cy={780} rx={820} ry={300} fill="#A9C79A" />
        </g>
      </Layer>
      {/* mid trees */}
      <Layer camX={camX} depth={0.45} blur={0.6} name="trees">
        <Tree x={260} base={800} h={330} c1="#4E8A60" c2="#6FA272" f={fb} sway={sway(0)} />
        <Tree x={980} base={790} h={260} c1="#5C9467" c2="#7FAF79" f={fb} sway={sway(1)} />
        <Tree x={1820} base={800} h={360} c1="#4E8A60" c2="#6FA272" f={fb} sway={sway(2)} />
        <Tree x={2250} base={800} h={300} c1="#5C9467" c2="#7FAF79" f={fb} sway={sway(3)} />
      </Layer>
      {/* fern bushes */}
      <Layer camX={camX} depth={0.75} name="ferns">
        {[[120, 815, 1.1], [1150, 805, 0.9], [2000, 815, 1.2]].map(([bx, by, bs], i) => (
          <g key={i} filter={fb} transform={`translate(${bx} ${by}) scale(${bs})`}>
            {[-70, -40, -12, 15, 42, 70].map((a, j) => (
              <ellipse key={j} cx={0} cy={-70} rx={22} ry={80} fill={j % 2 ? '#3F7D5A' : '#4E8A60'} transform={`rotate(${a + Math.sin(t * 1.5 + i + j) * 3} 0 0)`} />
            ))}
          </g>
        ))}
      </Layer>
      {/* ground */}
      <Layer camX={camX} depth={1} name="ground">
        <g filter={fb}>
          <path d="M -100 800 Q 600 770 1200 795 T 2600 790 L 2600 1200 L -100 1200 Z" fill="#7FB069" />
          <path d="M -100 880 Q 700 860 1300 885 T 2600 875 L 2600 1200 L -100 1200 Z" fill="#6A9D5A" />
        </g>
        {[[420, 820, C.brick], [760, 840, C.mustard], [1350, 815, '#E58FA0'], [1980, 835, C.mustard]].map(([fx, fy, fc], i) => (
          <g key={i} filter={f} transform={`translate(${fx} ${fy})`}>
            <rect x={-3} y={0} width={6} height={30} fill="#3F7D5A" />
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-14} rx={9} ry={16} fill={fc as string} transform={`rotate(${a + Math.sin(t * 2 + i) * 6} 0 0)`} />)}
            <circle cx={0} cy={0} r={8} fill="#FBF4E4" />
          </g>
        ))}
      </Layer>
    </AbsoluteFill>
  );
};

// Foreground leaves: closest layer, moves fastest and is blurred (depth of field).
export const Foreground: React.FC<{camX: number; t: number}> = ({camX, t}) => {
  const boil = useBoil();
  const f = `url(#paperBig${boil})`;
  const fs = `url(#paper${boil})`;
  return (
    <>
    <Layer camX={camX} depth={1.25} blur={1.2} name="vines" extra={`rotate(${Math.sin(t * 0.9) * 0.35}deg)`}>
      {[[180, 260, 0], [520, 170, 1], [1500, 230, 2], [2150, 300, 3]].map(([vx, len, i]) => (
        <g key={i} transform={`rotate(${Math.sin(t * 0.9 + i) * 2} ${vx} 0)`}>
          <path d={`M ${vx} -10 Q ${vx + 18} ${len / 2} ${vx} ${len}`} stroke="#3B6E50" strokeWidth={9} fill="none" filter={fs} />
          {Array.from({length: Math.floor(len / 55)}).map((_, k) => (
            <ellipse key={k} cx={vx + (k % 2 ? 22 : -18)} cy={40 + k * 55} rx={24} ry={12} fill={k % 2 ? '#4E8A60' : '#5E9E6E'} transform={`rotate(${k % 2 ? 30 : -30} ${vx} ${40 + k * 55})`} filter={fs} />
          ))}
        </g>
      ))}
    </Layer>
    <Layer camX={camX} depth={1.7} blur={3.5} name="fg" extra={`translateY(${Math.sin(t * 1.2) * 5}px)`}>
      <Leaf x={120} y={1120} r={-58 + Math.sin(t * 1.4) * 3} s={1.5} c="#2F5E45" f={f} />
      <Leaf x={260} y={1140} r={-28 + Math.sin(t * 1.1) * 3} s={1.2} c="#3B6E50" f={f} />
      <Leaf x={2350} y={1130} r={-150 + Math.sin(t * 1.3) * 3} s={1.6} c="#2F5E45" f={f} />
      <Leaf x={2230} y={1160} r={-118 + Math.sin(t * 1.0) * 3} s={1.1} c="#3B6E50" f={f} />
    </Layer>
    </>
  );
};

// One still per layer: rendered with "npx remotion still ... Bake-<name>"
export const BakeLayer: React.FC<{name: string}> = ({name}) => (
  <BakeCtx.Provider value={name}>
    <JungleMorning camX={0} t={0} />
    <Foreground camX={0} t={0} />
  </BakeCtx.Provider>
);
