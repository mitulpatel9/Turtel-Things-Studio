// Shared Places Library (upgrades C7 & P1): parallax foreground/midground/background locations
// with built-in Colour Mood (`Grade`) and Weather overlays.
// Works seamlessly for both 1920x1080 (Main) and 1080x1920 (Short) via vw/vh props.
import React from 'react';
import {C, useBoil} from '../paper';
import {Camera} from '../upgrade';
import {Grade, Mood, RimGlow} from '../kit/Grade';
import {Weather} from '../kit/Weather';

export const PLACE_GG = 985;
type Cam = {cx: number; cy: number; z: number};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
    {children}
  </svg>
);

const BigFill: React.FC<{bg: string}> = ({bg}) => (
  <div style={{position: 'absolute', left: -2600, top: -2200, width: 8200, height: 5400, background: bg}} />
);

const SoftParallax: React.FC<{camX: number; depth: number; children: React.ReactNode}> = ({camX, depth, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${(960 - camX) * depth}px)`}}>
    {children}
  </div>
);

const PaperGround: React.FC<{y?: number; c?: string; top?: string; tuft?: string}> = ({
  y = PLACE_GG,
  c = '#6A9D5A',
  top = '#7EB374',
  tuft = '#4E8A60',
}) => (
  <>
    <div style={{position: 'absolute', left: -2600, top: y - 10, width: 8200, height: 2400, background: c}} />
    <Svg>
      <rect x={-2600} y={y - 10} width={8200} height={18} fill={top} />
      {Array.from({length: 44}).map((_, i) => {
        const gx = -1500 + i * 105;
        return (
          <path
            key={i}
            d={`M ${gx} ${y + 38 + (i % 3) * 32} l 8 -26 l 7 22 l 8 -30 l 6 30`}
            stroke={tuft}
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
    </Svg>
  </>
);

const ForegroundFraming: React.FC<{camX: number; t: number; leaf?: string; vine?: string}> = ({
  camX,
  t,
  leaf = '#2D5940',
  vine = '#3C6E4F',
}) => {
  const sway = Math.sin(t * 1.1) * 3;
  return (
    <SoftParallax camX={camX} depth={0.28}>
      <Svg>
        <g opacity={0.85} transform={`rotate(${sway * 0.4} 0 0)`}>
          <path d="M -260 1180 C -110 990, 40 960, 140 1050 C 40 1120, -100 1170, -260 1180 Z" fill={leaf} />
          <path d="M 2180 1180 C 2020 990, 1870 960, 1770 1050 C 1870 1120, 2020 1170, 2180 1180 Z" fill={leaf} />
          {[-140, 2040].map((vx, i) => (
            <g key={i} transform={`rotate(${Math.sin(t * 0.9 + i) * 2} ${vx} 0)`}>
              <path d={`M ${vx} -20 Q ${vx + 16} 110 ${vx} 240`} stroke={vine} strokeWidth={10} fill="none" />
              <ellipse cx={vx + 22} cy={80} rx={28} ry={13} fill={leaf} transform={`rotate(24 ${vx + 22} 80)`} />
              <ellipse cx={vx - 20} cy={150} rx={26} ry={12} fill={leaf} transform={`rotate(-26 ${vx - 20} 150)`} />
            </g>
          ))}
        </g>
      </Svg>
    </SoftParallax>
  );
};

export type PlaceId = 'jungle' | 'night' | 'river' | 'cave' | 'treehouse' | 'christmas' | 'snowy' | 'beach';

export type PlaceStageProps = {
  place?: PlaceId;
  t: number;
  cam: Cam;
  vw?: number;
  vh?: number;
  shake?: number;
  rot?: number;
  mood?: Mood;
  weather?: 'none' | 'rain' | 'snow' | 'wind' | 'fireflies';
  children: React.ReactNode;
  front?: React.ReactNode;
};

const DEFAULT_MOOD: Record<PlaceId, Mood> = {
  jungle: 'morning',
  night: 'night',
  river: 'noon',
  cave: 'cave',
  treehouse: 'morning',
  christmas: 'party',
  snowy: 'winter',
  beach: 'noon',
};

const JungleBackdrop: React.FC<{camX: number; t: number; f: string; fb: string; night?: boolean}> = ({camX, t, f, fb, night}) => {
  const hill1 = night ? '#2A4240' : '#B6D0A0';
  const hill2 = night ? '#1E3333' : '#96BA87';
  const tree1 = night ? '#1D3B32' : '#4E8A60';
  const tree2 = night ? '#274C40' : '#6FA272';
  const trunk = night ? '#42352C' : '#7A5A40';
  return (
    <>
      <BigFill bg={night ? 'linear-gradient(180deg,#121D3D 0%,#1E2F54 60%,#263B59 100%)' : 'linear-gradient(180deg,#F7E3BE 0%,#F3E9D2 50%,#E7DAC0 100%)'} />
      <SoftParallax camX={camX} depth={-0.35}>
        <Svg>
          {night ? (
            <g>
              <circle cx={1540} cy={190} r={82} fill="#F4ECCD" />
              {Array.from({length: 14}).map((_, i) => (
                <circle key={i} cx={((i * 257) % 2400) - 200} cy={60 + ((i * 89) % 290)} r={3.5} fill="#F4ECCD" opacity={0.4 + 0.5 * Math.abs(Math.sin(t + i))} />
              ))}
            </g>
          ) : (
            <circle cx={1480} cy={180} r={96} fill="#F2B93B" />
          )}
          <g filter={fb} opacity={0.78}>
            <path d="M -1800 800 Q -600 540 300 720 Q 1100 520 2100 710 Q 2900 560 3900 800 L 3900 1120 L -1800 1120 Z" fill={hill1} />
          </g>
        </Svg>
      </SoftParallax>
      <SoftParallax camX={camX} depth={-0.16}>
        <Svg>
          <g filter={fb}>
            <path d="M -1800 890 Q -500 770 600 860 Q 1600 740 2800 860 L 3900 920 L 3900 1140 L -1800 1140 Z" fill={hill2} />
            {[-820, -240, 320, 1180, 1860, 2560].map((tx, i) => (
              <g key={i} transform={`translate(${tx} 850)`}>
                <rect x={-18} y={-280 - (i % 2) * 50} width={36} height={310 + (i % 2) * 50} fill={trunk} />
                <ellipse cx={0} cy={-310 - (i % 2) * 50} rx={125} ry={85} fill={tree1} />
                <ellipse cx={-75} cy={-265 - (i % 2) * 50} rx={86} ry={58} fill={tree2} />
                <ellipse cx={82} cy={-270 - (i % 2) * 50} rx={88} ry={60} fill={tree2} />
              </g>
            ))}
          </g>
          {!night && [440, 960, 1620].map((fx, i) => (
            <g key={i} filter={f} transform={`translate(${fx} ${PLACE_GG - 14 + (i % 2) * 18})`}>
              <rect x={-3} y={0} width={6} height={24} fill="#3F7D5A" />
              <circle cx={0} cy={0} r={10} fill={[C.brick, C.mustard, '#E58FA0'][i]} />
            </g>
          ))}
        </Svg>
      </SoftParallax>
      <PaperGround c={night ? '#2E4C3B' : '#6A9D5A'} top={night ? '#3C624A' : '#7EB374'} tuft={night ? '#223B2D' : '#4E8A60'} />
    </>
  );
};

const RiverBackdrop: React.FC<{camX: number; t: number; fb: string}> = ({camX, t, fb}) => (
  <>
    <BigFill bg="linear-gradient(180deg,#BCE0F0 0%,#E4F1F2 55%,#F3E9D2 100%)" />
    <SoftParallax camX={camX} depth={-0.32}>
      <Svg>
        <g filter={fb} opacity={0.85}>
          <path d="M -1800 660 L -900 320 L -200 590 L 560 270 L 1240 580 L 1950 300 L 2900 640 L 3800 660 L 3800 1120 L -1800 1120 Z" fill="#9BBDC4" />
        </g>
      </Svg>
    </SoftParallax>
    <PaperGround y={PLACE_GG} c="#6A9D5A" top="#7EB374" />
    <Svg>
      <rect x={640} y={910} width={960} height={1900} fill="#3F7BA8" />
      <path d="M 640 910 C 660 990, 610 1180, 560 1550 L -2400 1550 L -2400 910 Z" fill="#6A9D5A" />
      <path d="M 1600 910 C 1580 990, 1630 1180, 1680 1550 L 4200 1550 L 4200 910 Z" fill="#6A9D5A" />
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M ${680 + ((i * 92 + t * 140) % 860)} ${945 + (i % 4) * 28} q 22 -10 46 0`} stroke="#CBE7F4" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ))}
    </Svg>
  </>
);

const CaveBackdrop: React.FC<{camX: number; t: number; fb: string}> = ({camX, t, fb}) => (
  <>
    <BigFill bg="linear-gradient(180deg,#1D2829 0%,#2B3A3B 60%,#364645 100%)" />
    <SoftParallax camX={camX} depth={-0.25}>
      <Svg>
        <g filter={fb}>
          <path d="M -1600 0 L 3600 0 L 3600 320 L 2600 170 L 2100 340 L 1600 150 L 1120 350 L 600 140 L 100 320 L -600 180 L -1600 340 Z" fill="#233031" />
          {[360, 1080, 1740].map((cx, i) => (
            <g key={i} opacity={0.6 + 0.3 * Math.sin(t * 2 + i)}>
              <polygon points={`${cx},980 ${cx - 26},890 ${cx},835 ${cx + 26},890`} fill="#6ED4C6" />
              <circle cx={cx} cy={880} r={75} fill="rgba(110,212,198,0.16)" />
            </g>
          ))}
        </g>
      </Svg>
    </SoftParallax>
    <PaperGround y={PLACE_GG} c="#445250" top="#556663" tuft="#364441" />
  </>
);

const TreehouseBackdrop: React.FC<{t: number; fb: string}> = ({fb}) => (
  <>
    <BigFill bg="linear-gradient(180deg,#C99866 0%,#B4814E 100%)" />
    <Svg>
      <g filter={fb}>
        {[-600, -300, 0, 300, 600, 900, 1200, 1500, 1800, 2100].map((px) => (
          <line key={px} x1={px} y1={-400} x2={px} y2={PLACE_GG} stroke="#9A6B3E" strokeWidth={6} opacity={0.45} />
        ))}
        <rect x={680} y={240} width={560} height={360} rx={24} fill="#D9EFF8" stroke="#6A4528" strokeWidth={24} />
        <line x1={960} y1={240} x2={960} y2={600} stroke="#6A4528" strokeWidth={16} />
        <line x1={680} y1={420} x2={1240} y2={420} stroke="#6A4528" strokeWidth={16} />
        <rect x={-1800} y={PLACE_GG - 10} width={6000} height={1500} fill="#8C5A34" />
        <ellipse cx={960} cy={PLACE_GG + 40} rx={420} ry={58} fill={C.brick} />
        <ellipse cx={960} cy={PLACE_GG + 40} rx={320} ry={40} fill={C.mustard} />
      </g>
    </Svg>
  </>
);

const ChristmasBackdrop: React.FC<{camX: number; t: number; fb: string}> = ({camX, t, fb}) => (
  <>
    <BigFill bg="linear-gradient(180deg,#1A2E47 0%,#264564 55%,#D8E9F4 100%)" />
    <SoftParallax camX={camX} depth={-0.25}>
      <Svg>
        <g filter={fb}>
          <path d="M -1800 820 Q -400 580 500 760 Q 1300 560 2200 760 Q 3000 620 3900 820 L 3900 1140 L -1800 1140 Z" fill="#C4DCEB" />
          {[-420, 120, 1520, 2120].map((px, i) => (
            <g key={i} transform={`translate(${px} 880)`}>
              <rect x={-16} y={-80} width={32} height={100} fill="#6E4A30" />
              <polygon points="0,-390 -120,-180 120,-180" fill="#2D6A4F" />
              <polygon points="0,-290 -145,-70 145,-70" fill="#3B7D5E" />
            </g>
          ))}
        </g>
        {/* Twinkling overhead string lights */}
        <path d="M -200 150 Q 480 260 1120 140 Q 1700 250 2300 150" stroke={C.charcoal} strokeWidth={5} fill="none" />
        {Array.from({length: 14}).map((_, i) => {
          const lx = -100 + i * 170;
          const ly = 155 + Math.sin(i * 0.85) * 65;
          const on = Math.sin(t * 5 + i * 1.4) > -0.2;
          return <circle key={i} cx={lx} cy={ly} r={on ? 12 : 9} fill={[C.brick, C.mustard, '#7BC96F', '#72C3F0'][i % 4]} opacity={on ? 1 : 0.45} />;
        })}
      </Svg>
    </SoftParallax>
    <PaperGround y={PLACE_GG} c="#E8F3FA" top="#FFFFFF" tuft="#BBD5E8" />
  </>
);

const SnowyBackdrop: React.FC<{camX: number; fb: string}> = ({camX, fb}) => (
  <>
    <BigFill bg="linear-gradient(180deg,#B7DDF5 0%,#DCF0FB 60%,#F2F8FC 100%)" />
    <SoftParallax camX={camX} depth={-0.3}>
      <Svg>
        <g filter={fb}>
          <path d="M -1800 760 L -700 320 L 200 660 L 920 260 L 1660 660 L 2500 330 L 3800 760 L 3800 1120 L -1800 1120 Z" fill="#C4DDEB" />
          <path d="M 740 375 L 920 260 L 1095 375 L 980 355 L 920 390 L 855 352 Z" fill="#FFFFFF" />
        </g>
      </Svg>
    </SoftParallax>
    <PaperGround y={PLACE_GG} c="#ECF5FB" top="#FFFFFF" tuft="#C2DAE9" />
  </>
);

const BeachBackdrop: React.FC<{camX: number; t: number; fb: string}> = ({camX, t, fb}) => (
  <>
    <BigFill bg="linear-gradient(180deg,#8ED1EC 0%,#CBEAF6 55%,#F6E7C8 100%)" />
    <SoftParallax camX={camX} depth={-0.25}>
      <Svg>
        <circle cx={1580} cy={180} r={96} fill={C.mustard} />
        <rect x={-2600} y={760} width={8200} height={260} fill="#4696C4" />
        <path d={`M -2200 935 Q 200 ${910 + Math.sin(t * 2) * 10} 1200 940 T 4200 935 L 4200 1050 L -2200 1050 Z`} fill="#CBEBF7" opacity={0.8} />
        <g filter={fb} transform="translate(260 980)">
          <path d="M 0 0 Q -40 -260 30 -520 L 60 -520 Q -6 -260 36 0 Z" fill="#8C5A34" />
          {[-70, -25, 25, 75].map((a, i) => (
            <ellipse key={i} cx={46} cy={-535} rx={120} ry={28} fill="#4E8A60" transform={`rotate(${a + Math.sin(t * 1.4 + i) * 3} 46 -535)`} />
          ))}
        </g>
      </Svg>
    </SoftParallax>
    <PaperGround y={PLACE_GG} c="#EED6A4" top="#F7E4BA" tuft="#D8BA7C" />
  </>
);

export const PlaceStage: React.FC<PlaceStageProps> = ({
  place = 'jungle',
  t,
  cam,
  vw = 1920,
  vh = 1080,
  shake = 0,
  rot = 0,
  mood,
  weather = 'none',
  children,
  front,
}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const fb = `url(#paperBig${boil})`;
  const activeMood = mood ?? DEFAULT_MOOD[place];
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <Camera W={vw} H={vh} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake} rot={rot}>
        {place === 'jungle' && <JungleBackdrop camX={cam.cx} t={t} f={f} fb={fb} />}
        {place === 'night' && <JungleBackdrop camX={cam.cx} t={t} f={f} fb={fb} night />}
        {place === 'river' && <RiverBackdrop camX={cam.cx} t={t} fb={fb} />}
        {place === 'cave' && <CaveBackdrop camX={cam.cx} t={t} fb={fb} />}
        {place === 'treehouse' && <TreehouseBackdrop t={t} fb={fb} />}
        {place === 'christmas' && <ChristmasBackdrop camX={cam.cx} t={t} fb={fb} />}
        {place === 'snowy' && <SnowyBackdrop camX={cam.cx} fb={fb} />}
        {place === 'beach' && <BeachBackdrop camX={cam.cx} t={t} fb={fb} />}
        {place === 'treehouse' && <RimGlow x={960} y={420} r={420} color="rgba(255,220,140,0.28)" />}
        {children}
        {front}
        {(place === 'jungle' || place === 'night' || place === 'river') && (
          <ForegroundFraming camX={cam.cx} t={t} leaf={place === 'night' ? '#172E25' : '#2D5940'} />
        )}
      </Camera>
      <Weather kind={weather} t={t} w={vw} h={vh} />
      <Grade mood={activeMood} />
    </div>
  );
};
