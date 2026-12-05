// Arms and gestures (upgrade C1). OPTIONAL prop on characters: when `gesture` is not set they look exactly like before.
//   gesture = 'point' | 'wave' | 'facepalm' | 'thumbsUp' | 'shrug' | 'coverEyes'
// Works on TurtelFront, Zip, Mango, Pip (wing), Ellie (trunk) and Leo. Turtel (side view) keeps its own `wave` prop.
// Example: <Zip … gesture="point" />   <TurtelFront … gesture="facepalm" />   <Ellie … gesture="wave" t={tc} />
// `wave` moves by itself with `t`, so always pass t={tc}.
import React from 'react';

export type Gesture = 'point' | 'wave' | 'facepalm' | 'thumbsUp' | 'shrug' | 'coverEyes';
type P = [number, number];
export type ArmRig = {
  sh: P;              // near shoulder (local coords, character facing +x)
  sh2: P;             // far shoulder
  face: P;            // middle of the face (facepalm target)
  eye: P;             // near eye (or the only eye in side view)
  eye2?: P;           // second eye (front-facing characters)
  L: number;          // arm length
  w: number;          // arm thickness
  hand: number;       // hand radius
  color: string;      // arm colour
  handColor?: string; // hand colour (defaults to arm colour)
  dark?: string;      // far arm colour in side view
  front?: boolean;    // true = both arms in front (front-facing / 3/4 characters)
};
type Arm = {from: P; to: P; thumb?: boolean; finger?: boolean; palmUp?: boolean; far?: boolean};

export function gestureArms(kind: Gesture, t: number, r: ArmRig): Arm[] {
  const [sx, sy] = r.sh, [fx, fy] = r.sh2, L = r.L;
  const waveX = Math.sin(t * 12) * 0.16 * L;
  switch (kind) {
    case 'point': return [{from: r.sh, to: [sx + L, sy - 0.18 * L], finger: true}];
    case 'wave': return [{from: r.sh, to: [sx + 0.28 * L + waveX, sy - 0.95 * L]}];
    case 'thumbsUp': return [{from: r.sh, to: [sx + 0.62 * L, sy - 0.5 * L], thumb: true}];
    case 'facepalm': return [{from: r.sh, to: [r.face[0] + 0.05 * L, r.face[1] - 0.05 * L]}];
    case 'coverEyes': return r.front && r.eye2
      ? [{from: r.sh, to: r.eye2}, {from: r.sh2, to: r.eye}]
      : [{from: r.sh, to: r.eye}];
    case 'shrug': return [
      {from: r.sh, to: [sx + 0.7 * L, sy - 0.32 * L], palmUp: true},
      {from: r.sh2, to: r.front ? [fx - 0.7 * L, fy - 0.32 * L] : [fx - 0.55 * L, fy - 0.3 * L], palmUp: true, far: !r.front},
    ];
  }
}

// Draws the arms. part='back' = only the far arm of a side-view character (draw it BEFORE the body), 'front' = the rest.
export const GestureArms: React.FC<{kind?: Gesture; t: number; rig: ArmRig; part?: 'front' | 'back'; filter?: string}> = ({kind, t, rig, part = 'front', filter}) => {
  if (!kind) return null;
  const arms = gestureArms(kind, t, rig).filter((a) => (part === 'back' ? a.far : !a.far));
  return (
    <g filter={filter}>
      {arms.map((a, i) => {
        const [x1, y1] = a.from, [x2, y2] = a.to;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
        const cx = mx + (-dy / len) * 0.22 * rig.L * (x2 >= x1 ? 1 : -1), cy = my + Math.abs(dx / len) * 0.22 * rig.L; // elbow bends down
        const col = a.far ? rig.dark || rig.color : rig.color, hc = a.far ? rig.dark || rig.color : rig.handColor || rig.color;
        const dir = x2 >= x1 ? 1 : -1;
        return (
          <g key={i}>
            <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} stroke={col} strokeWidth={rig.w} fill="none" strokeLinecap="round" />
            {a.palmUp ? <ellipse cx={x2} cy={y2} rx={rig.hand * 1.25} ry={rig.hand * 0.6} fill={hc} />
              : <circle cx={x2} cy={y2} r={rig.hand} fill={hc} />}
            {a.finger && <ellipse cx={x2 + dir * rig.hand * 1.2} cy={y2} rx={rig.hand * 0.75} ry={rig.hand * 0.32} fill={hc} />}
            {a.thumb && <ellipse cx={x2} cy={y2 - rig.hand * 1.05} rx={rig.hand * 0.34} ry={rig.hand * 0.75} fill={hc} />}
          </g>
        );
      })}
    </g>
  );
};

// Ellie: the trunk does the gesture. Returns the trunk path (base at about (218,-220) in Ellie's local coords).
export function ellieTrunk(kind: Gesture, t: number): {d: string; tip: P} {
  const w = Math.sin(t * 10) * 25;
  const map: Record<Gesture, [P, P, P]> = {
    point: [[285, -238], [330, -226], [372, -222]],
    wave: [[262, -280], [298, -340], [300 + w, -405]],
    thumbsUp: [[300, -150], [338, -236], [300, -292]],
    facepalm: [[275, -170], [262, -292], [196, -276]],
    coverEyes: [[275, -170], [262, -292], [196, -270]],
    shrug: [[250, -120], [298, -58], [334, -92]],
  };
  const [c1, c2, tip] = map[kind];
  return {d: `M 215 -218 C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${tip[0]} ${tip[1]}`, tip};
}
