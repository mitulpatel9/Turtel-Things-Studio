import React from 'react';
import {C, useBoil} from '../paper';
import {F} from '../ui';

/**
 * Cozy Warm Dining Background for 9:16 Vertical
 */
export const DiningRoomBackground: React.FC<{t: number}> = ({t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', width: 1080, height: 1920, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D97746" />
            <stop offset="45%" stopColor="#E99A60" />
            <stop offset="75%" stopColor="#F4BE84" />
            <stop offset="100%" stopColor="#F9DFB0" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A4B2A" />
            <stop offset="100%" stopColor="#553018" />
          </linearGradient>
        </defs>

        {/* Warm Dining Wall */}
        <rect width={1080} height={1380} fill="url(#wallGrad)" />

        {/* Wooden Floor Planks */}
        <rect y={1380} width={1080} height={540} fill="url(#floorGrad)" />
        <g filter={f} opacity={0.35} stroke="#3D2110" strokeWidth={3}>
          <line x1={0} y1={1470} x2={1080} y2={1470} />
          <line x1={0} y1={1560} x2={1080} y2={1560} />
          <line x1={0} y1={1680} x2={1080} y2={1680} />
          <line x1={0} y1={1800} x2={1080} y2={1800} />
          {/* Vertical plank seams */}
          <line x1={220} y1={1380} x2={220} y2={1470} />
          <line x1={680} y1={1380} x2={680} y2={1470} />
          <line x1={450} y1={1470} x2={450} y2={1560} />
          <line x1={880} y1={1470} x2={880} y2={1560} />
          <line x1={310} y1={1560} x2={310} y2={1680} />
          <line x1={720} y1={1560} x2={720} y2={1680} />
        </g>

        {/* Autumn Leaf Garland & Hanging Lanterns at Ceiling */}
        <g filter={f}>
          {/* Swag Vine */}
          <path d="M -20 120 Q 270 200 540 130 Q 810 200 1100 120" stroke="#5E8348" strokeWidth={10} fill="none" />
          {/* Garland leaves */}
          {[120, 240, 360, 480, 600, 720, 840, 960].map((lx, i) => (
            <ellipse
              key={i}
              cx={lx}
              cy={145 + Math.sin(i * 1.5) * 20}
              rx={22}
              ry={12}
              transform={`rotate(${i % 2 === 0 ? 25 : -25} ${lx} ${145 + Math.sin(i * 1.5) * 20})`}
              fill={i % 3 === 0 ? '#C85A32' : i % 3 === 1 ? '#E9C46A' : '#E07A5F'}
            />
          ))}

          {/* Hanging Paper Lanterns */}
          {[220, 540, 860].map((hx, idx) => {
            const swing = Math.sin(t * 2.2 + idx * 1.3) * 3;
            return (
              <g key={idx} transform={`translate(${hx} 130) rotate(${swing})`}>
                <line x1={0} y1={0} x2={0} y2={90} stroke="#3D2110" strokeWidth={3} />
                {/* Glow ring */}
                <circle cx={0} cy={135} r={55} fill="#FFF3B0" opacity={0.35} />
                {/* Lantern Body */}
                <ellipse cx={0} cy={135} rx={36} ry={48} fill="#E26D5C" />
                <ellipse cx={0} cy={135} rx={22} ry={44} fill="#FFE6A7" opacity={0.85} />
                <rect x={-14} y={88} width={28} height={8} fill="#3D2110" rx={2} />
                <rect x={-14} y={174} width={28} height={8} fill="#3D2110" rx={2} />
                {/* Tassel */}
                <line x1={0} y1={182} x2={0} y2={210} stroke="#C85A32" strokeWidth={4} />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

/**
 * Decorated Banquet / Dining Table for Vertical View
 */
export const FeastDiningTable: React.FC<{
  y?: number;
  hasPie?: boolean;
  pieEaten?: boolean;
  t: number;
}> = ({y = 1260, hasPie = true, pieEaten = false, t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 660, pointerEvents: 'none'}}>
      <svg width={1080} height={660} style={{overflow: 'visible'}}>
        <g filter={f}>
          {/* Table Shadow on Floor */}
          <ellipse cx={540} cy={220} rx={500} ry={45} fill="rgba(35,18,8,0.35)" />

          {/* Table Legs */}
          <rect x={120} y={110} width={42} height={340} fill="#633918" rx={6} />
          <rect x={918} y={110} width={42} height={340} fill="#633918" rx={6} />
          <line x1={140} y1={360} x2={940} y2={360} stroke="#4A260D" strokeWidth={16} />

          {/* Table Top Surface */}
          <rect x={-20} y={30} width={1120} height={100} fill="#8A5126" rx={12} />
          <rect x={-20} y={30} width={1120} height={35} fill="#A66838" rx={8} />

          {/* Festive Autumn Table Runner */}
          <path d="M 180 30 L 900 30 L 920 130 L 160 130 Z" fill="#D94E34" />
          <path d="M 220 30 L 860 30 L 875 130 L 205 130 Z" fill="#E8B042" opacity={0.6} />

          {/* Steaming Bowl of Sweet Potato Mash (Left side) */}
          <g transform="translate(260 20)">
            {/* Steam Wafts */}
            {[0, 1, 2].map((si) => {
              const sy = (t * 40 + si * 25) % 60;
              const sx = Math.sin(t * 3 + si * 2) * 8;
              return (
                <path
                  key={si}
                  d={`M ${sx - 10} ${-sy - 15} Q ${sx + 5} ${-sy - 30} ${sx - 5} ${-sy - 45}`}
                  stroke="#FFFFFF"
                  strokeWidth={4}
                  fill="none"
                  opacity={Math.max(0, 0.7 - sy / 60)}
                  strokeLinecap="round"
                />
              );
            })}
            {/* Bowl */}
            <ellipse cx={0} cy={20} rx={75} ry={30} fill="#4F8A38" />
            <ellipse cx={0} cy={12} rx={68} ry={24} fill="#E07A5F" />
            <ellipse cx={0} cy={8} rx={50} ry={16} fill="#F4A261" />
            {/* Butter Pat */}
            <rect x={-10} y={2} width={20} height={12} fill="#FFE6A7" rx={3} />
          </g>

          {/* Golden Bread Roll Basket (Center-Right) */}
          <g transform="translate(760 30)">
            {/* Woven Basket */}
            <ellipse cx={0} cy={15} rx={80} ry={32} fill="#A67C52" />
            <path d="M -75 10 Q 0 45 75 10 Q 0 35 -75 10 Z" fill="#8B633D" />
            {/* Bread Rolls */}
            <ellipse cx={-40} cy={-5} rx={26} ry={20} fill="#D48C3A" />
            <ellipse cx={40} cy={-5} rx={26} ry={20} fill="#D48C3A" />
            <ellipse cx={0} cy={-14} rx={30} ry={22} fill="#E9C46A" />
            {/* Shiny Crust Highlights */}
            <path d="M -12 -22 Q 0 -26 12 -22" stroke="#FFF3B0" strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>

          {/* Four-Tier Berry Pie (Center) */}
          {hasPie && (
            <g transform="translate(520 15)">
              {/* Silver Pie Tin */}
              <ellipse cx={0} cy={25} rx={95} ry={35} fill="#D0D5DD" stroke="#98A2B3" strokeWidth={4} />

              {!pieEaten ? (
                /* Beautiful 4-Tier Berry Pie with Steam & Crust */
                <g>
                  {/* Crust Base */}
                  <ellipse cx={0} cy={15} rx={88} ry={28} fill="#D48C3A" />
                  {/* Rich Berry Filling */}
                  <ellipse cx={0} cy={5} rx={78} ry={24} fill="#6A0D45" />
                  {/* Lattice Dough Strips */}
                  <path d="M -60 5 Q 0 -12 60 5" stroke="#E9C46A" strokeWidth={7} fill="none" />
                  <path d="M -40 -8 Q 0 -24 40 -8" stroke="#E9C46A" strokeWidth={7} fill="none" />
                  {/* Fluffy Whipped Cream Mountain on Top */}
                  <ellipse cx={0} cy={-22} rx={38} ry={22} fill="#FFFFFF" />
                  <ellipse cx={-12} cy={-30} rx={20} ry={14} fill="#FFFFFF" />
                  <ellipse cx={12} cy={-30} rx={20} ry={14} fill="#FFFFFF" />
                  <circle cx={0} cy={-42} r={12} fill="#E63946" /> {/* Cherry on top */}
                </g>
              ) : (
                /* Pie is 100% EATEN! Clean silver tin with tiny crumbs */
                <g>
                  <ellipse cx={0} cy={18} rx={85} ry={26} fill="#E4E7EC" />
                  {/* Crumbs */}
                  <circle cx={-35} cy={16} r={4} fill="#D48C3A" />
                  <circle cx={-15} cy={22} r={3} fill="#6A0D45" />
                  <circle cx={25} cy={14} r={5} fill="#D48C3A" />
                  <circle cx={48} cy={20} r={3} fill="#6A0D45" />
                  <circle cx={0} cy={24} r={4} fill="#FFFFFF" />
                </g>
              )}
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

/**
 * Puffy Mango: Mango with gigantic cheeks stuffed with food
 */
export const PuffyMango: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  t: number;
  whippedCream?: boolean;
  sweating?: boolean;
}> = ({x, y, scale = 1, flip = false, t, whippedCream = false, sweating = false}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  const cheekPulse = Math.sin(t * 12) * 4;

  return (
    <svg
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transform: `scale(${scale}) ${flip ? 'scaleX(-1)' : ''}`,
        transformOrigin: '0 0',
      }}
      width={1}
      height={1}
    >
      <g filter={f}>
        {/* Shadow */}
        <ellipse cx={0} cy={120} rx={85} ry={22} fill="rgba(35,18,8,0.25)" />

        {/* Monkey Body */}
        <ellipse cx={0} cy={40} rx={65} ry={75} fill="#8B5A3C" />
        <ellipse cx={0} cy={45} rx={45} ry={55} fill="#E8C8A0" />

        {/* Crossed Arms over Chest defensively */}
        <path d="M -55 30 Q -10 65 30 35" stroke="#8B5A3C" strokeWidth={24} fill="none" strokeLinecap="round" />
        <path d="M 55 30 Q 10 65 -30 35" stroke="#8B5A3C" strokeWidth={24} fill="none" strokeLinecap="round" />

        {/* Head */}
        <circle cx={0} cy={-65} r={55} fill="#8B5A3C" />

        {/* Giant Puffed Cheeks (Inflated Basketball) */}
        <ellipse cx={-48 - cheekPulse} cy={-48} rx={36} ry={30} fill="#E8C8A0" />
        <ellipse cx={48 + cheekPulse} cy={-48} rx={36} ry={30} fill="#E8C8A0" />
        <ellipse cx={0} cy={-45} rx={50} ry={34} fill="#E8C8A0" />

        {/* Monkey Ears */}
        <circle cx={-56} cy={-75} r={18} fill="#8B5A3C" />
        <circle cx={-56} cy={-75} r={10} fill="#E8C8A0" />
        <circle cx={56} cy={-75} r={18} fill="#8B5A3C" />
        <circle cx={56} cy={-75} r={10} fill="#E8C8A0" />

        {/* Eyes darting side-to-side in guilt */}
        <ellipse cx={-18} cy={-80} rx={12} ry={16} fill="#FFFFFF" />
        <circle cx={-14 + Math.sin(t * 8) * 4} cy={-80} r={6} fill={C.charcoal} />

        <ellipse cx={18} cy={-80} rx={12} ry={16} fill="#FFFFFF" />
        <circle cx={22 + Math.sin(t * 8) * 4} cy={-80} r={6} fill={C.charcoal} />

        {/* Sweating cartoon drops */}
        {sweating && (
          <g>
            <path
              d={`M -50 ${-110 + Math.sin(t * 15) * 5} Q -45 ${-95 + Math.sin(t * 15) * 5} -55 ${-95 + Math.sin(t * 15) * 5} Z`}
              fill="#4CC9F0"
            />
            <path
              d={`M 55 ${-115 + Math.cos(t * 15) * 5} Q 60 ${-100 + Math.cos(t * 15) * 5} 50 ${-100 + Math.cos(t * 15) * 5} Z`}
              fill="#4CC9F0"
            />
          </g>
        )}

        {/* Nose */}
        <ellipse cx={0} cy={-60} rx={6} ry={4} fill="#5C3D24" />

        {/* Stuffed Mouth holding bananas */}
        <path d="M -20 -40 Q 0 -34 20 -40" stroke={C.charcoal} strokeWidth={4} fill="none" />
        {/* Banana peel tip sticking out of mouth */}
        <path d="M 12 -38 Q 28 -28 38 -45" stroke="#E9C46A" strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M -14 -38 Q -30 -30 -36 -46" stroke="#E9C46A" strokeWidth={9} fill="none" strokeLinecap="round" />

        {/* Whipped Cream Moustache & Eyebrows */}
        {whippedCream && (
          <g>
            {/* Eyebrow Cream */}
            <ellipse cx={-18} cy={-100} rx={18} ry={7} fill="#FFFFFF" />
            <ellipse cx={18} cy={-100} rx={18} ry={7} fill="#FFFFFF" />
            <circle cx={-25} cy={-98} r={6} fill="#FFFFFF" />
            <circle cx={25} cy={-98} r={6} fill="#FFFFFF" />
            {/* Moustache Cream */}
            <ellipse cx={0} cy={-50} rx={32} ry={14} fill="#FFFFFF" />
            <circle cx={-20} cy={-48} r={9} fill="#FFFFFF" />
            <circle cx={20} cy={-48} r={9} fill="#FFFFFF" />
            {/* Berry Stains */}
            <circle cx={-6} cy={-46} r={4} fill="#9B2226" />
            <circle cx={10} cy={-52} r={3} fill="#9B2226" />
          </g>
        )}
      </g>
    </svg>
  );
};
