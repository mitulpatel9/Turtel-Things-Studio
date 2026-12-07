// Visual test & verification suite for upgrades C4, C5, C6, C7, P1, P2, P3, P5.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {F} from '../ui';
import {Captions} from '../Captions';
import {TurtelFront, Viseme, handheld} from '../upgrade';
import {ZipFront, MangoFront, PipFront, EllieFront, SnoozeFront, LeoFront} from '../cast/FrontCast';
import {CocoFront} from '../cast/Coco';
import {JayaFront} from '../cast/Jaya';
import {HugoFront} from '../cast/Hugo';
import {Fifi} from '../cast/Fifi';
import {PlaceId, PlaceStage, PLACE_GG} from '../places';
import {PaperTearWipe, PaperIris, PageFlip} from '../kit/Transitions';

const VISEMES: Viseme[] = ['rest', 'mbp', 'fv', 'mid', 'round', 'wide', 'open'];

export const FrontCastSheet: React.FC = () => (
  <AbsoluteFill style={{background: C.cream}}>
    <PaperDefs />
    <div style={{position: 'absolute', left: 40, top: 20, fontFamily: F, fontWeight: 800, fontSize: 42, color: C.charcoal}}>
      FRONT CAST + VISEMES + GESTURES (UPGRADE C4)
    </div>
    {[
      {name: 'ZipFront', el: <ZipFront x={180} y={470} scale={0.95} t={0.3} viseme="open" gesture="wave" brow="happy" />},
      {name: 'MangoFront', el: <MangoFront x={460} y={470} scale={0.95} t={0.3} viseme="wide" gesture="point" brow="up" />},
      {name: 'PipFront', el: <PipFront x={740} y={470} scale={1.05} t={0.3} viseme="open" gesture="thumbsUp" brow="happy" />},
      {name: 'EllieFront', el: <EllieFront x={1070} y={470} scale={0.72} t={0.3} viseme="round" gesture="facepalm" brow="worried" />},
      {name: 'SnoozeFront', el: <SnoozeFront x={1390} y={470} scale={1.05} t={0.3} awake={1} viseme="mid" gesture="shrug" brow="up" />},
      {name: 'LeoFront', el: <LeoFront x={1720} y={470} scale={0.82} t={0.3} viseme="open" gesture="wave" brow="happy" />},
    ].map((c, i) => (
      <React.Fragment key={c.name}>
        {c.el}
        <div style={{position: 'absolute', left: 70 + i * 305, top: 495, width: 220, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 28, color: C.charcoal}}>
          {c.name}
        </div>
      </React.Fragment>
    ))}
    {/* Second row: Existing front poses + Coco/Jaya/Hugo/Fifi */}
    {[
      {name: 'TurtelFront', el: <TurtelFront x={220} y={960} scale={0.75} t={0.3} viseme="wide" gesture="thumbsUp" brow="happy" />},
      {name: 'CocoFront', el: <CocoFront x={580} y={960} scale={0.72} t={0.3} viseme="open" gesture="wave" mood="happy" />},
      {name: 'JayaFront', el: <JayaFront x={960} y={960} scale={0.75} t={0.3} viseme="round" gesture="point" mood="cool" />},
      {name: 'HugoFront', el: <HugoFront x={1350} y={960} scale={0.82} t={0.3} viseme="open" gesture="wave" mood="happy" />},
      {name: 'Fifi (Front)', el: <Fifi x={1710} y={960} scale={0.82} t={0.3} front viseme="wide" gesture="wave" mood="proud" />},
    ].map((c, i) => (
      <React.Fragment key={c.name}>
        {c.el}
        <div style={{position: 'absolute', left: 100 + i * 375, top: 985, width: 240, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 28, color: C.charcoal}}>
          {c.name}
        </div>
      </React.Fragment>
    ))}
    {VISEMES.map((v, i) => (
      <div key={v} style={{position: 'absolute', left: 320 + i * 185, top: 1030, fontFamily: F, fontWeight: 700, fontSize: 20, color: C.brick}}>
        {v}
      </div>
    ))}
    <PaperTexture opacity={0.28} />
    <Finish />
  </AbsoluteFill>
);

const PLACES: {id: PlaceId; weather?: 'none' | 'rain' | 'snow' | 'wind' | 'fireflies'; label: string}[] = [
  {id: 'jungle', weather: 'wind', label: 'jungle (morning + wind)'},
  {id: 'night', weather: 'fireflies', label: 'night (moon + fireflies)'},
  {id: 'river', weather: 'none', label: 'river (mountains + rapids)'},
  {id: 'cave', weather: 'none', label: 'cave (crystals + dark grade)'},
  {id: 'treehouse', weather: 'none', label: 'treehouse (warm window rim)'},
  {id: 'christmas', weather: 'snow', label: 'christmas (lights + snow)'},
  {id: 'snowy', weather: 'snow', label: 'snowy (winter + peaks)'},
  {id: 'beach', weather: 'none', label: 'beach (palm + ocean waves)'},
];

const DEMO_WORDS = [
  {w: 'Hey!', s: 0.1, e: 1.4, who: 'fifi'},
  {w: 'Welcome', s: 1.6, e: 2.9, who: 'hugo'},
  {w: 'to', s: 3.1, e: 4.4, who: 'coco'},
  {w: 'the', s: 4.6, e: 5.9, who: 'jaya'},
  {w: 'new', s: 6.1, e: 7.4, who: 'zip'},
  {w: 'engine!', s: 7.6, e: 8.9, who: 'mango'},
];

export const UpgradeShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const idx = Math.min(PLACES.length - 1, Math.floor(t / 1.5));
  const lt = t % 1.5;
  const p = PLACES[idx];
  const drift = handheld(t, 0.7);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <PlaceStage
        place={p.id}
        t={t}
        weather={p.weather}
        cam={{cx: 960 + drift.dx + lt * 35, cy: 620 + drift.dy, z: 1.05}}
        rot={drift.rot}
      >
        <TurtelFront x={460} y={PLACE_GG} scale={0.58} t={t} viseme="wide" gesture="wave" autoBlink brow="happy" />
        <ZipFront x={780} y={PLACE_GG} scale={0.62} t={t} viseme="open" gesture="thumbsUp" autoBlink brow="up" />
        <HugoFront x={1150} y={PLACE_GG} scale={0.75} t={t} viseme="round" gesture="point" autoBlink mood="happy" />
        <MangoFront x={1490} y={PLACE_GG} scale={0.64} t={t} viseme="mid" gesture="shrug" autoBlink />
      </PlaceStage>
      <div style={{position: 'absolute', left: 50, top: 40, background: C.mustard, color: C.charcoal, padding: '8px 26px', fontFamily: F, fontWeight: 800, fontSize: 42, transform: 'rotate(-2deg)'}}>
        {p.label.toUpperCase()}
      </div>
      <Captions t={t % 9} font={F} words={DEMO_WORDS} />
      {lt > 1.05 && lt < 1.45 && idx % 3 === 0 && <PaperTearWipe progress={(lt - 1.05) / 0.4} />}
      {lt > 1.05 && lt < 1.45 && idx % 3 === 1 && <PageFlip k={(lt - 1.05) / 0.4} />}
      {idx === 7 && lt > 1.05 && <PaperIris open={Math.max(0, 1 - (lt - 1.05) / 0.45)} />}
      <PaperTexture opacity={0.28} />
      <Finish />
    </AbsoluteFill>
  );
};
